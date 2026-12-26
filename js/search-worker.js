/**
 * FlexSearch Web Worker
 * - 首包 light（标题/路径/摘要/headers/toc）
 * - 首次搜索再按需拉正文分片并回填
 */
/* global FlexSearch, pako, importScripts */

importScripts('/js/flexsearch.bundle.min.js');

var index = null;
var indexData = [];
var docById = Object.create(null);
var initialized = false;
var building = false;
var shardsMeta = [];
var shardsBase = '/data/search/';
var shardsLoaded = false;
var shardsLoading = null;
var currentVersion = '';

self.addEventListener('message', function (e) {
  var type = e.data && e.data.type;
  var payload = (e.data && e.data.payload) || {};

  switch (type) {
    case 'LOAD_AND_BUILD':
      loadAndBuild(payload);
      break;
    case 'SEARCH':
      performSearch(payload);
      break;
    case 'STATUS':
      self.postMessage({
        type: 'STATUS_RESPONSE',
        payload: {
          initialized: initialized,
          building: building,
          shardsLoaded: shardsLoaded
        }
      });
      break;
    default:
      break;
  }
});

function postProgress(phase, done, total) {
  self.postMessage({
    type: 'BUILD_PROGRESS',
    payload: {
      phase: phase || '',
      done: done || 0,
      total: total || 0
    }
  });
}

async function gunzipToText(arrayBuffer) {
  if (typeof DecompressionStream !== 'undefined') {
    var stream = new Response(arrayBuffer).body.pipeThrough(new DecompressionStream('gzip'));
    return await new Response(stream).text();
  }

  try {
    importScripts('/js/pako.min.js');
  } catch (err) {
    throw new Error('当前浏览器无法解压搜索索引');
  }
  return pako.inflate(new Uint8Array(arrayBuffer), { to: 'string' });
}

async function fetchJsonMaybeGz(url) {
  var response = await fetch(url, { credentials: 'same-origin' });
  if (!response.ok) {
    throw new Error('HTTP ' + response.status + ': ' + response.statusText + ' @ ' + url);
  }

  var contentType = (response.headers.get('Content-Type') || '').toLowerCase();
  var contentEncoding = (response.headers.get('Content-Encoding') || '').toLowerCase();
  var looksJson =
    contentType.indexOf('application/json') !== -1 && contentEncoding.indexOf('gzip') === -1;

  if (looksJson) {
    return await response.json();
  }

  var buffer = await response.arrayBuffer();
  var head = new Uint8Array(buffer.slice(0, 1));
  if (head[0] === 0x1f) {
    var text = await gunzipToText(buffer);
    return JSON.parse(text);
  }
  return JSON.parse(new TextDecoder('utf-8').decode(buffer));
}

function createIndexes() {
  index = new FlexSearch.Document({
    tokenize: 'forward',
    cache: 100,
    document: {
      id: 'id',
      store: true,
      index: ['normalizedTitle', 'headers', 'normalizedContent']
    }
  });

  var cjkRegex = /[\u4E00-\u9FFF\u3400-\u4DBF\uF900-\uFAFF]|[\u3040-\u309F]|[\u30A0-\u30FF]/g;
  var cjkIndex = new FlexSearch.Document({
    tokenize: 'forward',
    cache: 100,
    encode: function (str) {
      str = String(str || '');
      var chars = [];
      var matches = str.match(cjkRegex);
      if (matches) chars.push.apply(chars, matches);
      var words = str.replace(cjkRegex, ' ').split(/\s+/).filter(function (w) {
        return w.length > 0;
      });
      chars.push.apply(chars, words);
      return chars;
    },
    document: {
      id: 'id',
      store: true,
      index: ['normalizedTitle', 'headers', 'normalizedContent']
    }
  });

  self.__cjkIndex = cjkIndex;
}

async function addDocsBatched(docs, progressPhase) {
  var cjkIndex = self.__cjkIndex;
  var total = docs.length;
  var batchSize = 100;
  for (var i = 0; i < total; i++) {
    var item = docs[i];
    index.add(item);
    if (cjkIndex) cjkIndex.add(item);
    if (i > 0 && i % batchSize === 0) {
      postProgress(progressPhase || 'build', i, total);
      await new Promise(function (resolve) {
        setTimeout(resolve, 0);
      });
    }
  }
  postProgress(progressPhase || 'build', total, total);
}

function updateDocsInIndex(docs) {
  var cjkIndex = self.__cjkIndex;
  for (var i = 0; i < docs.length; i++) {
    var item = docs[i];
    try {
      index.update(item);
    } catch (err) {
      index.add(item);
    }
    if (cjkIndex) {
      try {
        cjkIndex.update(item);
      } catch (err2) {
        cjkIndex.add(item);
      }
    }
  }
}

async function resolveIndexUrl(payload) {
  var fallback = (payload && payload.indexUrl) || '/data/search/index.json.gz';
  var manifestUrl = (payload && payload.manifestUrl) || '/data/search/manifest.json';

  try {
    var manifest = await fetchJsonMaybeGz(manifestUrl);
    if (manifest && typeof manifest === 'object') {
      currentVersion = manifest.version || '';
      shardsMeta = Array.isArray(manifest.shards) ? manifest.shards : [];
      shardsBase = '/data/search/';
      if (manifest.mode === 'light+shards' && manifest.lightFile) {
        return shardsBase + String(manifest.lightFile).replace(/^\//, '');
      }
      if (manifest.indexFile) {
        return shardsBase + String(manifest.indexFile).replace(/^\//, '');
      }
    }
  } catch (err) {
    // 旧站无 manifest / 模式字段时回退固定路径
    shardsMeta = [];
  }

  return fallback;
}

async function loadAllShards() {
  if (shardsLoaded) return;
  if (shardsLoading) return shardsLoading;
  if (!shardsMeta || !shardsMeta.length) {
    shardsLoaded = true;
    return;
  }

  shardsLoading = (async function () {
    postProgress('shards', 0, shardsMeta.length);
    var loaded = 0;
    var concurrency = 6;
    var queue = shardsMeta.slice();

    async function worker() {
      while (queue.length) {
        var meta = queue.shift();
        if (!meta || !meta.file) continue;
        var url = shardsBase + String(meta.file).replace(/^\//, '');
        var rows = await fetchJsonMaybeGz(url);
        if (!Array.isArray(rows)) continue;

        var touched = [];
        for (var i = 0; i < rows.length; i++) {
          var row = rows[i];
          var id = row && row.id;
          if (id == null) continue;
          var doc = docById[id];
          if (!doc) continue;
          doc.content = row.content || '';
          doc.normalizedContent = row.normalizedContent || row.content || '';
          touched.push(doc);
        }
        if (touched.length) updateDocsInIndex(touched);

        loaded += 1;
        postProgress('shards', loaded, shardsMeta.length);
      }
    }

    var runners = [];
    for (var c = 0; c < concurrency; c++) runners.push(worker());
    await Promise.all(runners);
    shardsLoaded = true;
    shardsLoading = null;
  })();

  return shardsLoading;
}

async function loadAndBuild(payload) {
  if (initialized) {
    self.postMessage({
      type: 'INIT_SUCCESS',
      payload: {
        version: currentVersion || (payload && payload.version) || '',
        documentCount: indexData.length,
        cached: true,
        shardsLoaded: shardsLoaded
      }
    });
    return;
  }

  if (building) {
    self.__pendingSuccess = true;
    return;
  }

  building = true;
  var version = (payload && payload.version) || '';

  try {
    postProgress('download', 0, 1);
    var indexUrl = await resolveIndexUrl(payload);
    if (!version && currentVersion) version = currentVersion;

    postProgress('parse', 0, 1);
    var data = await fetchJsonMaybeGz(indexUrl);

    if (!Array.isArray(data)) {
      throw new Error('索引格式无效');
    }

    indexData = data;
    docById = Object.create(null);
    for (var i = 0; i < indexData.length; i++) {
      var item = indexData[i];
      if (item && item.id != null) docById[item.id] = item;
    }

    // 无分片元数据时视为全文已在首包
    shardsLoaded = !shardsMeta.length;
    postProgress('build', 0, indexData.length);

    createIndexes();
    await addDocsBatched(indexData, 'build');

    initialized = true;
    building = false;

    self.postMessage({
      type: 'INIT_SUCCESS',
      payload: {
        version: version || currentVersion,
        documentCount: indexData.length,
        shardsLoaded: shardsLoaded,
        shardCount: shardsMeta.length
      }
    });
    self.__pendingSuccess = false;
  } catch (error) {
    building = false;
    initialized = false;
    self.postMessage({
      type: 'INIT_ERROR',
      payload: { error: (error && error.message) || String(error) }
    });
  }
}

async function searchOnce(keyword, limit) {
  var options = {
    limit: limit,
    enrich: true,
    index: ['normalizedTitle', 'headers', 'normalizedContent']
  };

  var cjkIndex = self.__cjkIndex;
  var searches = [index.searchAsync(keyword, options)];
  if (cjkIndex) searches.push(cjkIndex.searchAsync(keyword, options));

  var allResults = await Promise.all(searches);
  var seen = {};
  var merged = [];

  for (var r = 0; r < allResults.length; r++) {
    var results = allResults[r] || [];
    for (var i = 0; i < results.length; i++) {
      var resultArray = results[i];
      if (!resultArray || !resultArray.result) continue;
      for (var j = 0; j < resultArray.result.length; j++) {
        var item = resultArray.result[j];
        var id = item.doc && item.doc.id;
        if (id == null || seen[id]) continue;
        seen[id] = true;
        // 返回内存中的最新文档（可能已回填全文）
        merged.push(docById[id] || item.doc);
      }
    }
  }

  return merged;
}

function postSearchResults(keyword, results, partial) {
  self.postMessage({
    type: 'SEARCH_RESULTS',
    payload: {
      keyword: keyword,
      results: results || [],
      shardsLoaded: shardsLoaded,
      partial: !!partial
    }
  });
}

async function performSearch(payload) {
  var keyword = payload.keyword;
  var limit = payload.limit || 10;

  if (!initialized || !index) {
    self.postMessage({
      type: 'SEARCH_ERROR',
      payload: { error: '索引未初始化', keyword: keyword }
    });
    return;
  }

  try {
    // 先用 light 索引秒出结果（标题/摘要/headers），再后台补正文分片
    var merged = await searchOnce(keyword, limit);
    postSearchResults(keyword, merged, !shardsLoaded);

    if (!shardsLoaded) {
      try {
        await loadAllShards();
        merged = await searchOnce(keyword, limit);
        postSearchResults(keyword, merged, false);
      } catch (shardErr) {
        shardsLoading = null;
        // 分片失败仍保留 light 结果；补一次 final，便于 UI 收尾
        postSearchResults(keyword, merged, false);
      }
    }
  } catch (error) {
    self.postMessage({
      type: 'SEARCH_ERROR',
      payload: { error: (error && error.message) || String(error), keyword: keyword }
    });
  }
}
