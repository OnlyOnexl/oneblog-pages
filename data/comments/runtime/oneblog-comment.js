/**
 * OneBlog 轻量评论前端（无第三方 SDK）
 * 配置：#oneblog-comment-config[data-api][data-path]
 * 挂载：#oneblog-comment / #tcomment
 */
(function () {
  'use strict';

  var state = {
    api: '',
    path: '',
    pageTitle: '',
    adminAvatar: '',
    page: 1,
    pageSize: 20,
    replyTo: null,
    loading: false,
  };

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  /** 生产站走同域 /api/comments（middleware 代理），避免移动端跨子域 Failed to fetch */
  function resolveApiBase(configured) {
    var fallback = String(configured || '').replace(/\/$/, '') || 'https://oneblogadmin.onedayxyy.cn';
    try {
      var host = (window.location && window.location.hostname) || '';
      if (host === 'onedayxyy.cn' || host === 'www.onedayxyy.cn') return '';
    } catch (e) {}
    return fallback;
  }

  function readConfig() {
    var el = document.getElementById('oneblog-comment-config');
    if (!el) return null;
    var api = resolveApiBase(el.getAttribute('data-api') || '');
    var path = el.getAttribute('data-path') || window.location.pathname || '/';
    if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
    var pageTitle = (el.getAttribute('data-title') || '').trim();
    if (!pageTitle && document.title) {
      pageTitle = String(document.title)
        .replace(/\s*[|\-–—]\s*[^|\-–—]+$/, '')
        .trim();
    }
    var adminAvatar = (el.getAttribute('data-admin-avatar') || '').trim();
    return { api: api, path: path, pageTitle: pageTitle, adminAvatar: adminAvatar };
  }

  function resolveAvatar(c) {
    if (c && c.isAdmin && state.adminAvatar) return state.adminAvatar;
    return (c && c.avatar) || '';
  }

  function mountEl() {
    return document.getElementById('oneblog-comment') || document.getElementById('tcomment');
  }

  function escapeHtml(text) {
    var d = document.createElement('div');
    d.textContent = text == null ? '' : String(text);
    return d.innerHTML;
  }

  function formatTime(str) {
    if (!str) return '';
    try {
      var t = Date.parse(String(str).replace(/-/g, '/'));
      if (!t) return str;
      var d = new Date(t);
      var pad = function (n) {
        return String(n).padStart(2, '0');
      };
      return (
        d.getFullYear() +
        '-' +
        pad(d.getMonth() + 1) +
        '-' +
        pad(d.getDate()) +
        ' ' +
        pad(d.getHours()) +
        ':' +
        pad(d.getMinutes())
      );
    } catch (e) {
      return str;
    }
  }

  function apiUrl(path, query) {
    var url = state.api + path;
    if (query) {
      var qs = Object.keys(query)
        .filter(function (k) {
          return query[k] != null && query[k] !== '';
        })
        .map(function (k) {
          return encodeURIComponent(k) + '=' + encodeURIComponent(query[k]);
        })
        .join('&');
      if (qs) url += (url.indexOf('?') >= 0 ? '&' : '?') + qs;
    }
    return url;
  }

  function snapshotFileKey(path) {
    var p = String(path || '').replace(/^\//, '');
    if (!p) p = 'index';
    return p.replace(/[^a-zA-Z0-9._-]+/g, '_') + '.json';
  }

  /** 只读优先走 CDN/静态快照，避免边缘函数配额耗尽时历史评论全挂 */
  function snapshotUrls(path) {
    var file = snapshotFileKey(path);
    return [
      '/data/comments/pages/' + file,
      'https://oneblogoss.onedayxyy.cn/data/comments/pages/' + file,
    ];
  }

  function parseJsonResponse(res) {
    return res.text().then(function (text) {
      var trimmed = String(text || '').trim();
      if (!trimmed) {
        throw new Error('空响应');
      }
      if (trimmed.charAt(0) !== '{' && trimmed.charAt(0) !== '[') {
        if (/RATE_LIMIT|quota exceeded|429/i.test(trimmed)) {
          throw new Error('评论服务额度暂满，请稍后重试');
        }
        throw new Error('评论服务返回了非 JSON 响应');
      }
      var data;
      try {
        data = JSON.parse(trimmed);
      } catch (e) {
        throw new Error('评论数据解析失败');
      }
      if (!res.ok || (data && data.success === false)) {
        throw new Error((data && (data.error || data.message)) || '请求失败');
      }
      return data;
    });
  }

  function fetchJson(url, opts) {
    return fetch(url, opts).then(parseJsonResponse);
  }

  function fetchSnapshotList(path) {
    var urls = snapshotUrls(path);
    function tryAt(i) {
      if (i >= urls.length) {
        return Promise.reject(new Error('no-snapshot'));
      }
      return fetch(urls[i], { credentials: 'omit', cache: 'no-cache' })
        .then(function (res) {
          if (!res.ok) return tryAt(i + 1);
          return parseJsonResponse(res).then(function (data) {
            if (!data || !Array.isArray(data.data)) return tryAt(i + 1);
            return data;
          });
        })
        .catch(function () {
          return tryAt(i + 1);
        });
    }
    return tryAt(0);
  }

  function loadLocalDraft() {
    try {
      var raw = localStorage.getItem('oneblog-comment-draft');
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveLocalDraft(nick, mail, link) {
    try {
      localStorage.setItem(
        'oneblog-comment-draft',
        JSON.stringify({ nick: nick || '', mail: mail || '', link: link || '' })
      );
    } catch (e) {}
  }

  function renderShell(container) {
    var draft = loadLocalDraft();
    container.innerHTML =
      '<div class="obc-root" id="oneblog-comment-root">' +
      '  <div class="obc-composer">' +
      '    <div class="obc-composer-title">发表评论</div>' +
      '    <div class="obc-reply-bar" id="obc-reply-bar" hidden></div>' +
      '    <div class="obc-fields">' +
      '      <input class="obc-input" id="obc-nick" type="text" maxlength="32" placeholder="昵称 *" value="' +
      escapeHtml(draft.nick || '') +
      '" autocomplete="nickname">' +
      '      <input class="obc-input" id="obc-mail" type="email" maxlength="100" placeholder="邮箱 *" value="' +
      escapeHtml(draft.mail || '') +
      '" autocomplete="email">' +
      '      <input class="obc-input" id="obc-link" type="url" maxlength="200" placeholder="网站（可选）" value="' +
      escapeHtml(draft.link || '') +
      '" autocomplete="url">' +
      '      <input class="obc-hp" id="obc-hp" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '    </div>' +
      '    <textarea class="obc-textarea" id="obc-content" rows="4" maxlength="5000" placeholder="说点什么吧（支持简单 Markdown）"></textarea>' +
      '    <div class="obc-actions">' +
      '      <span class="obc-hint">提交后需人工审核</span>' +
      '      <button type="button" class="obc-submit" id="obc-submit">发送</button>' +
      '    </div>' +
      '    <div class="obc-msg" id="obc-msg" hidden></div>' +
      '  </div>' +
      '  <div class="obc-list-head"><span>评论列表</span><span class="obc-count" id="obc-count"></span></div>' +
      '  <div class="obc-list" id="obc-list"><div class="obc-loading">加载中…</div></div>' +
      '</div>';

    $('#obc-submit', container).addEventListener('click', onSubmit);
    container.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-obc-reply]');
      if (btn) {
        e.preventDefault();
        setReply(Number(btn.getAttribute('data-obc-reply')), btn.getAttribute('data-obc-nick') || '');
      }
      var cancel = e.target.closest('[data-obc-cancel-reply]');
      if (cancel) {
        e.preventDefault();
        clearReply();
      }
    });
  }

  function setReply(id, nick) {
    state.replyTo = { id: id, nick: nick };
    var bar = document.getElementById('obc-reply-bar');
    if (!bar) return;
    bar.hidden = false;
    bar.innerHTML =
      '回复 <b>' +
      escapeHtml(nick) +
      '</b> <a href="#" data-obc-cancel-reply>取消</a>';
    var ta = document.getElementById('obc-content');
    if (ta) ta.focus();
  }

  function clearReply() {
    state.replyTo = null;
    var bar = document.getElementById('obc-reply-bar');
    if (bar) {
      bar.hidden = true;
      bar.innerHTML = '';
    }
  }

  function showMsg(text, type) {
    var el = document.getElementById('obc-msg');
    if (!el) return;
    el.hidden = !text;
    el.className = 'obc-msg' + (type ? ' is-' + type : '');
    el.textContent = text || '';
  }

  function renderLevelBadge(c) {
    if (!c || c.isAdmin) return '';
    var name = String(c.levelName || '').trim();
    var key = String(c.level || '').trim();
    if (!name) return '';
    var count = Number(c.commentCount) || 0;
    var title = count > 0 ? '累计评论 ' + count + ' 次 · ' + name : name;
    return (
      '<span class="obc-level obc-level--' +
      escapeHtml(key || 'lianqi') +
      '" title="' +
      escapeHtml(title) +
      '">' +
      escapeHtml(name) +
      '</span>'
    );
  }

  function renderComment(c, isChild) {
    var nick = escapeHtml(c.nick || '匿名');
    var link = c.link ? String(c.link) : '';
    var nickHtml = link
      ? '<a class="obc-nick" href="' +
        escapeHtml(link) +
        '" target="_blank" rel="noopener nofollow">' +
        nick +
        '</a>'
      : '<span class="obc-nick">' + nick + '</span>';
    if (c.isAdmin) nickHtml += '<span class="obc-badge">博主</span>';
    else nickHtml += renderLevelBadge(c);

    var children = '';
    if (!isChild && Array.isArray(c.children) && c.children.length) {
      children =
        '<div class="obc-children">' +
        c.children
          .map(function (ch) {
            return renderComment(ch, true);
          })
          .join('') +
        '</div>';
    }

    return (
      '<article class="obc-item' +
      (isChild ? ' is-child' : '') +
      '" id="obc-comment-' +
      c.id +
      '" data-id="' +
      c.id +
      '">' +
      '<img class="obc-avatar" src="' +
      escapeHtml(resolveAvatar(c)) +
      '" alt="" loading="lazy" width="40" height="40" referrerpolicy="no-referrer" decoding="async">' +
      '<div class="obc-body">' +
      '<div class="obc-meta">' +
      nickHtml +
      '<time class="obc-time">' +
      escapeHtml(formatTime(c.insertedAt || c.createdAt)) +
      '</time>' +
      '<button type="button" class="obc-reply-btn" data-obc-reply="' +
      c.id +
      '" data-obc-nick="' +
      nick +
      '">回复</button>' +
      '</div>' +
      '<div class="obc-content">' +
      (c.comment || '') +
      '</div>' +
      children +
      '</div></article>'
    );
  }

  function getCommentHash() {
    try {
      var hash = String((window.location && window.location.hash) || '').replace(/^#/, '');
      if (hash.indexOf('obc-comment-') === 0) return hash;
    } catch (e) {}
    return '';
  }

  function scrollElIntoView(el, smooth) {
    if (!el) return;
    try {
      el.scrollIntoView({
        behavior: smooth ? 'smooth' : 'instant',
        block: smooth ? 'center' : 'center',
      });
    } catch (e) {
      try {
        el.scrollIntoView(true);
      } catch (e2) {}
    }
  }

  function scrollToCommentSection() {
    if (!getCommentHash()) return;
    var el =
      document.getElementById('oneblog-comment') ||
      document.querySelector('.tk-doc-comment');
    scrollElIntoView(el, false);
  }

  function scrollToHashComment() {
    var hash = getCommentHash();
    if (!hash) return false;
    var el = document.getElementById(hash);
    if (!el) return false;
    scrollElIntoView(el, false);
    el.classList.add('is-anchor-focus');
    setTimeout(function () {
      el.classList.remove('is-anchor-focus');
    }, 2200);
    return true;
  }

  function renderListPayload(res) {
    var list = document.getElementById('obc-list');
    var countEl = document.getElementById('obc-count');
    if (!list) return;
    var data = res.data || [];
    // 优先用含回复的总数，避免封面 count API(=含回复) 与列表 total(=旧版仅顶层) 互相覆盖闪烁
    var displayCount =
      res.commentCount != null
        ? Number(res.commentCount)
        : res.total != null
          ? Number(res.total)
          : NaN;
    if (!Number.isFinite(displayCount)) {
      displayCount = data.reduce(function (sum, c) {
        return sum + 1 + (Array.isArray(c.children) ? c.children.length : 0);
      }, 0);
    }
    if (countEl) countEl.textContent = String(displayCount);
    if (typeof window.updateArticleCommentCount === 'function') {
      window.updateArticleCommentCount(displayCount);
    }
    if (!data.length) {
      list.innerHTML = '<div class="obc-empty">还没有评论，来抢沙发吧</div>';
      return;
    }
    list.innerHTML = data
      .map(function (c) {
        return renderComment(c, false);
      })
      .join('');
    if (!scrollToHashComment()) {
      scrollToCommentSection();
    } else {
      // 布局稳定后再校准一次，避免图片/侧栏撑高后偏位
      setTimeout(function () {
        scrollToHashComment();
      }, 60);
    }
  }

  function loadList() {
    var list = document.getElementById('obc-list');
    if (!list || state.api == null) return;

    list.innerHTML = '<div class="obc-loading">加载中…</div>';
    // 1) CDN/静态快照（0 函数 CPU） 2) API 兜底
    fetchSnapshotList(state.path)
      .catch(function () {
        return fetchJson(
          apiUrl('/api/comments', {
            url: state.path,
            page: state.page,
            pageSize: state.pageSize,
          })
        );
      })
      .then(function (res) {
        renderListPayload(res);
      })
      .catch(function (err) {
        list.innerHTML =
          '<div class="obc-error">加载失败：' +
          escapeHtml(err.message || '网络错误') +
          ' <button type="button" class="obc-retry" id="obc-retry">重试</button></div>';
        var retry = document.getElementById('obc-retry');
        if (retry) retry.addEventListener('click', loadList);
      });
  }

  function onSubmit() {
    if (state.loading) return;
    var nick = ($('#obc-nick') && $('#obc-nick').value || '').trim();
    var mail = ($('#obc-mail') && $('#obc-mail').value || '').trim();
    var link = ($('#obc-link') && $('#obc-link').value || '').trim();
    var content = ($('#obc-content') && $('#obc-content').value || '').trim();
    var hp = ($('#obc-hp') && $('#obc-hp').value || '').trim();

    if (!nick) return showMsg('请填写昵称', 'error');
    if (!mail) return showMsg('请填写邮箱', 'error');
    if (!content) return showMsg('请填写评论内容', 'error');

    saveLocalDraft(nick, mail, link);
    state.loading = true;
    showMsg('提交中…', 'info');
    var btn = document.getElementById('obc-submit');
    if (btn) btn.disabled = true;

    var payload = {
      nick: nick,
      mail: mail,
      link: link,
      comment: content,
      url: state.path,
      pageTitle: state.pageTitle || '',
      website: hp,
    };
    if (state.replyTo) {
      payload.pid = state.replyTo.id;
    }

    fetchJson(apiUrl('/api/comments'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(function (res) {
        showMsg(res.message || '提交成功', res.pending ? 'info' : 'ok');
        var ta = document.getElementById('obc-content');
        if (ta) ta.value = '';
        clearReply();
        if (!res.pending) loadList();
      })
      .catch(function (err) {
        showMsg(err.message || '提交失败', 'error');
      })
      .then(function () {
        state.loading = false;
        if (btn) btn.disabled = false;
      });
  }

  function init() {
    var container = mountEl();
    if (!container) return false;
    if (container.getAttribute('data-obc-ready') === '1') return true;

    var cfg = readConfig();
    // api 允许 ''（同域 /api/comments 代理）；仅完全缺配置时失败
    if (!cfg || cfg.api == null) {
      container.innerHTML = '<div class="obc-error">评论服务未配置（comment.apiUrl）</div>';
      return false;
    }

    state.api = cfg.api;
    state.path = cfg.path;
    state.pageTitle = cfg.pageTitle || '';
    state.adminAvatar = cfg.adminAvatar || '';
    container.setAttribute('data-obc-ready', '1');
    renderShell(container);
    // 深链：先停在评论区，等列表渲染后再精确定位到楼层
    if (getCommentHash()) {
      window.__TEEK_COMMENT_HASH_NAV__ = true;
      scrollToCommentSection();
    }
    loadList();
    return true;
  }

  function boot() {
    if (!init()) return;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // PJAX / Swup
  document.addEventListener('swup:contentReplaced', function () {
    var el = mountEl();
    if (el) el.removeAttribute('data-obc-ready');
    boot();
  });
  document.addEventListener('pjax:complete', function () {
    var el = mountEl();
    if (el) el.removeAttribute('data-obc-ready');
    boot();
  });

  window.OneBlogComment = { init: init, reload: loadList };
})();
