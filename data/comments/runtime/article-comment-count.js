/**
 * 文章封面 / 文档元信息：显示本页评论数
 * 标记：#tk-article-comment-count 或 [data-article-comment-count]
 * 配置优先读 #oneblog-comment-config，否则读元素 data-path / data-api / data-provider
 */
(function () {
  'use strict';

  function normalizePath(path) {
    var p = String(path || '').trim();
    if (!p) return '';
    try {
      if (/^https?:\/\//i.test(p)) {
        p = new URL(p).pathname;
      }
    } catch (e) {}
    p = p.split('?')[0].split('#')[0];
    if (p.length > 1 && p.charAt(p.length - 1) === '/') {
      p = p.slice(0, -1);
    }
    return p || '/';
  }

  function resolveApiBase(configured) {
    var fallback = String(configured || '').replace(/\/$/, '') || 'https://oneblogadmin.onedayxyy.cn';
    try {
      var host = (window.location && window.location.hostname) || '';
      if (host === 'onedayxyy.cn' || host === 'www.onedayxyy.cn') return '';
    } catch (e) {}
    return fallback;
  }

  function collectTargets() {
    var list = [];
    var seen = {};
    function add(el) {
      if (!el || seen[el]) return;
      seen[el] = true;
      list.push(el);
    }
    document.querySelectorAll('#tk-article-comment-count, [data-article-comment-count]').forEach(add);
    return list;
  }

  function readConfig(el) {
    var cfgEl = document.getElementById('oneblog-comment-config');
    var twEl = document.getElementById('twikoo-init-config');
    var metaCfg = document.getElementById('tk-article-comment-count-config');
    var provider =
      (metaCfg && metaCfg.getAttribute('data-provider')) ||
      (el && el.getAttribute('data-provider')) ||
      'oneblog';
    var api =
      (cfgEl && cfgEl.getAttribute('data-api')) ||
      (metaCfg && metaCfg.getAttribute('data-api')) ||
      (el && el.getAttribute('data-api')) ||
      '';
    var path =
      (el && el.getAttribute('data-path')) ||
      (cfgEl && cfgEl.getAttribute('data-path')) ||
      (metaCfg && metaCfg.getAttribute('data-path')) ||
      window.location.pathname ||
      '/';
    var envId =
      (twEl && twEl.getAttribute('data-env-id')) ||
      (metaCfg && metaCfg.getAttribute('data-env-id')) ||
      '';
    return {
      provider: provider,
      api: resolveApiBase(api),
      path: normalizePath(path),
      envId: envId,
    };
  }

  function setCount(el, count) {
    var n = Number(count);
    if (!Number.isFinite(n) || n < 0) n = 0;
    el.textContent = String(n);
    el.setAttribute('data-loaded', '1');
    var item = el.closest('.tk-article-cover__meta-item, .tk-article-meta__item');
    if (item) {
      item.setAttribute('aria-label', '评论 ' + n);
      item.setAttribute('title', '评论 ' + n);
    }
  }

  function snapshotFileKey(path) {
    var p = String(path || '').replace(/^\//, '');
    if (!p) p = 'index';
    return p.replace(/[^a-zA-Z0-9._-]+/g, '_') + '.json';
  }

  function fetchPageCountFromSnapshot(path) {
    var file = snapshotFileKey(path);
    var urls = [
      '/data/comments/pages/' + file,
      'https://oneblogoss.onedayxyy.cn/data/comments/pages/' + file,
    ];
    function tryAt(i) {
      if (i >= urls.length) return Promise.reject(new Error('no-snapshot'));
      return fetch(urls[i], { credentials: 'omit', cache: 'no-cache' })
        .then(function (res) {
          if (!res.ok) return tryAt(i + 1);
          return res.text().then(function (text) {
            var t = String(text || '').trim();
            if (!t || t.charAt(0) !== '{') return tryAt(i + 1);
            var data = JSON.parse(t);
            var n =
              data.commentCount != null
                ? Number(data.commentCount)
                : data.total != null
                  ? Number(data.total)
                  : NaN;
            if (!Number.isFinite(n)) return tryAt(i + 1);
            return n;
          });
        })
        .catch(function () {
          return tryAt(i + 1);
        });
    }
    return tryAt(0);
  }

  function loadOneblog(targets) {
    if (!targets.length) return;
    var cfg = readConfig(targets[0]);
    if (cfg.api == null) return;

    var paths = [];
    var seen = {};
    targets.forEach(function (el) {
      var p = normalizePath(el.getAttribute('data-path') || cfg.path);
      if (p && !seen[p]) {
        seen[p] = true;
        paths.push(p);
      }
    });
    if (!paths.length) return;

    // 单页封面：优先快照，避免 count API 烧配额
    if (paths.length === 1) {
      fetchPageCountFromSnapshot(paths[0])
        .then(function (n) {
          targets.forEach(function (el) {
            setCount(el, n);
          });
        })
        .catch(function () {
          loadOneblogFromApi(targets, cfg, paths);
        });
      return;
    }
    loadOneblogFromApi(targets, cfg, paths);
  }

  function loadOneblogFromApi(targets, cfg, paths) {
    var url =
      cfg.api +
      '/api/comments/count?urls=' +
      encodeURIComponent(paths.join(','));

    fetch(url, { credentials: 'omit' })
      .then(function (res) {
        return res.text().then(function (text) {
          var t = String(text || '').trim();
          if (!t || (t.charAt(0) !== '{' && t.charAt(0) !== '[')) {
            throw new Error('bad count response');
          }
          return JSON.parse(t);
        });
      })
      .then(function (data) {
        var map = {};
        var list = Array.isArray(data.data)
          ? data.data
          : data.data && data.data.url != null
            ? [data.data]
            : [];
        list.forEach(function (row) {
          map[normalizePath(row.url)] = Number(row.count) || 0;
        });
        targets.forEach(function (el) {
          var p = normalizePath(el.getAttribute('data-path') || cfg.path);
          setCount(el, map[p] != null ? map[p] : 0);
        });
      })
      .catch(function () {
        targets.forEach(function (el) {
          if (el.getAttribute('data-loaded') !== '1') setCount(el, 0);
        });
      });
  }

  function waitForTwikoo(callback, attempt) {
    attempt = attempt || 0;
    if (typeof twikoo !== 'undefined' && twikoo.getCommentsCount) {
      callback();
      return;
    }
    if (attempt >= 200) return;
    setTimeout(function () {
      waitForTwikoo(callback, attempt + 1);
    }, 100);
  }

  function loadTwikoo(targets) {
    if (!targets.length) return;
    var cfg = readConfig(targets[0]);
    if (!cfg.envId) return;

    waitForTwikoo(function () {
      var urls = targets.map(function (el) {
        return normalizePath(el.getAttribute('data-path') || cfg.path);
      });
      twikoo
        .getCommentsCount({
          envId: cfg.envId,
          urls: urls,
          includeReply: true,
        })
        .then(function (res) {
          var map = {};
          (res || []).forEach(function (row) {
            map[normalizePath(row.url)] = Number(row.count) || 0;
          });
          targets.forEach(function (el) {
            var p = normalizePath(el.getAttribute('data-path') || cfg.path);
            setCount(el, map[p] != null ? map[p] : 0);
          });
        })
        .catch(function () {
          targets.forEach(function (el) {
            if (el.getAttribute('data-loaded') !== '1') setCount(el, 0);
          });
        });
    });
  }

  function load() {
    var targets = collectTargets();
    if (!targets.length) return;
    if (window.__PERFORMANCE_CONFIG__ && window.__PERFORMANCE_CONFIG__.enableComments === false) {
      return;
    }
    var cfg = readConfig(targets[0]);
    if (cfg.provider === 'oneblog') {
      loadOneblog(targets);
      return;
    }
    loadTwikoo(targets);
  }

  window.updateArticleCommentCount = function (count) {
    collectTargets().forEach(function (el) {
      setCount(el, count);
    });
  };

  function boot() {
    load();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  document.addEventListener('swup:contentReplaced', boot);
  document.addEventListener('pjax:complete', boot);
  window.addEventListener('twikoo-loaded', function () {
    var targets = collectTargets();
    if (!targets.length) return;
    var cfg = readConfig(targets[0]);
    if (cfg.provider === 'oneblog') return;
    loadTwikoo(targets);
  });
})();
