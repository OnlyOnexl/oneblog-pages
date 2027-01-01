/**
 * Merge Blob live posts into WonderShine lists when a dashboard publish
 * landed in Git/Blob but the static deploy has not rebuilt yet.
 *
 * - Shows posts missing from the built article index ("刚刚发布")
 * - Hides cards for posts removed from live (deleted via dashboard)
 * - Soft-loads article body on 404 pages for brand-new posts
 */
(async function liveOverlay() {
  const pathName = location.pathname.replace(/\/+$/, '') || '/';
  const isHome = pathName === '/' || /^\/page\/\d+$/.test(pathName);
  const articleMatch = pathName.match(/^\/articles\/([^/]+)$/);
  const isArticlesIndex = pathName === '/articles';
  if (!isHome && !isArticlesIndex && !articleMatch) return;

  let data;
  try {
    const res = await fetch('/api/live/posts', { headers: { Accept: 'application/json' } });
    if (!res.ok) return;
    data = await res.json();
  } catch {
    return;
  }

  // cold / empty mirror: do not hide static cards (would wipe the homepage)
  const liveReady = data && data.cold !== true && Array.isArray(data.posts);
  const posts = liveReady ? data.posts : [];
  if (!liveReady) return;

  const liveKeys = new Set();
  for (const p of posts) {
    for (const k of keysFor(p?.path)) liveKeys.add(k);
    for (const k of keysFor(p?.id)) liveKeys.add(k);
    for (const k of keysFor(p?.folderId)) liveKeys.add(k);
  }

  // Soft-load / tombstone on article pages.
  if (articleMatch) {
    const id = decodeURIComponent(articleMatch[1]);
    const idKeys = keysFor(id);
    const inLive = idKeys.some((k) => liveKeys.has(k));
    const exists = document.querySelector(
      '#post-content, .post-content, article.post, #article-container, #post, .post-title'
    );

    if (exists && liveKeys.size > 0 && !inLive) {
      // Deleted from Git/live but static HTML still served.
      const main = document.querySelector('#content-inner, #body-wrap, main') || document.body;
      const note = document.createElement('div');
      note.className = 'oneblog-live-gone';
      note.style.cssText =
        'max-width:800px;margin:1.5rem auto;padding:1rem 1.25rem;border:1px solid rgba(180,40,40,.2);border-radius:12px;background:rgba(180,40,40,.06)';
      note.innerHTML = `<strong>这篇已删除</strong><p style="margin:.4rem 0 0;opacity:.75">后台已移除，静态页尚未重建。可返回 <a href="/">首页</a>。</p>`;
      main.prepend(note);
      if (exists instanceof HTMLElement) exists.style.display = 'none';
      return;
    }

    if (exists) return;

    // 404 / empty shell → soft-load from Blob.
    if (!inLive) return;
    try {
      const r = await fetch(`/api/live/content?id=${encodeURIComponent(id)}`);
      if (!r.ok) return;
      const art = await r.json();
      const main =
        document.querySelector('#error-wrap, #content-inner, #body-wrap, main') || document.body;
      // Prefer replacing the 404 block when present.
      const errorWrap = document.querySelector('#error-wrap');
      if (errorWrap) errorWrap.style.display = 'none';
      const box = document.createElement('article');
      box.className = 'oneblog-live-article';
      box.style.cssText =
        'max-width:800px;margin:2rem auto;padding:1.25rem 1.5rem;border:1px solid rgba(0,0,0,.08);border-radius:12px;background:var(--wjx-card-bg,#fff)';
      box.innerHTML = `<h1 style="margin-top:0">${escapeHtml(art.meta?.title || id)}</h1>
        <p style="opacity:.7">${escapeHtml(art.meta?.description || '')}</p>
        <div style="white-space:pre-wrap;line-height:1.7">${escapeHtml(art.body || '')}</div>
        <p style="margin-top:1.5rem;opacity:.55;font-size:12px">实时预览 · 尚未编入静态站</p>
        <p style="margin-top:.5rem"><a href="/">← 返回首页</a></p>`;
      main.prepend(box);
    } catch {
      /* ignore */
    }
    return;
  }

  // Home / articles index: hide deleted cards, then show fresh ones.
  if (liveKeys.size > 0) {
    hideDeletedCards(liveKeys);
  }

  const known = await collectKnownArticles();
  const fresh = posts.filter((p) => !isKnownPost(p, known));
  if (!fresh.length) return;

  if (document.getElementById('oneblog-live-fresh')) return;

  const bar = document.createElement('div');
  bar.id = 'oneblog-live-fresh';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', '刚刚发布');
  bar.style.cssText = [
    'flex:0 0 100%',
    'width:100%',
    'box-sizing:border-box',
    'margin:0 0 1rem',
    'padding:0.85rem 1.1rem',
    'border:1px solid rgba(66,90,239,.18)',
    'border-radius:12px',
    'background:rgba(66,90,239,.06)',
    'position:relative',
    'z-index:1',
    'clear:both',
  ].join(';');
  bar.innerHTML = `<div style="font-weight:600;margin-bottom:0.45rem">刚刚发布 <span style="font-weight:400;opacity:.55;font-size:12px">尚未编入静态站，点开可先读</span></div>
    <ul style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:0.4rem">${fresh
      .slice(0, 8)
      .map((p) => {
        const href = publicHref(p, known);
        return `<li style="line-height:1.45;display:flex;gap:0.5rem;align-items:baseline;flex-wrap:wrap">
          <a href="${escapeAttr(href)}" style="font-weight:500">${escapeHtml(p.title || p.id)}</a>
          <span style="opacity:.55;font-size:12px">${escapeHtml(p.date || '')}</span>
        </li>`;
      })
      .join('')}</ul>`;

  const recent = document.querySelector('#recent-posts');
  if (recent) {
    recent.insertAdjacentElement('beforebegin', bar);
  } else {
    const inner = document.querySelector('#content-inner');
    if (inner) inner.prepend(bar);
  }

  function hideDeletedCards(aliveKeys) {
    const anchors = document.querySelectorAll(
      '#recent-posts a[href*="/articles/"], .recent-post-item a[href*="/articles/"], .article-sort-item a[href*="/articles/"], .card-archive-list a[href*="/articles/"], a.article-title[href*="/articles/"]'
    );
    const hideRoot = (el) => {
      const root =
        el.closest(
          '.recent-post-item, .article-sort-item, .card-widget .article-sort-item, li.card-archive-list-item, article'
        ) || el.closest('li') || el;
      if (!(root instanceof HTMLElement)) return;
      if (root.dataset.oneblogLiveHidden === '1') return;
      root.dataset.oneblogLiveHidden = '1';
      root.style.display = 'none';
    };

    for (const a of anchors) {
      const href = a.getAttribute('href') || '';
      const keys = keysFor(href);
      if (!keys.length) continue;
      // Only hide when we can confidently match a slug and it's absent from live.
      if (keys.some((k) => aliveKeys.has(k))) continue;
      // Avoid hiding unrelated nav links that share /articles/ prefix only.
      if (!keys.some((k) => k && k !== 'articles')) continue;
      hideRoot(a);
    }
  }

  async function collectKnownArticles() {
    const keys = new Set();
    const add = (value) => {
      for (const key of keysFor(value)) keys.add(key);
    };

    for (const a of document.querySelectorAll('a[href*="/articles/"]')) {
      try {
        add(new URL(a.getAttribute('href'), location.origin).pathname);
      } catch {
        /* ignore */
      }
    }

    const lang =
      document.documentElement.lang ||
      document.querySelector('#body-wrap')?.dataset?.language ||
      'zh-CN';
    for (const code of [lang, 'zh-CN', 'en']) {
      try {
        const r = await fetch(`/_wondershine/articles/${encodeURIComponent(code)}.json`, {
          headers: { Accept: 'application/json' },
        });
        if (!r.ok) continue;
        const list = await r.json();
        if (Array.isArray(list)) list.forEach(add);
        break;
      } catch {
        /* try next */
      }
    }
    return keys;
  }

  function isKnownPost(post, knownKeys) {
    return (
      keysFor(post?.path).some((k) => knownKeys.has(k)) ||
      keysFor(post?.id).some((k) => knownKeys.has(k)) ||
      keysFor(post?.folderId).some((k) => knownKeys.has(k))
    );
  }

  function keysFor(value) {
    const raw = String(value || '').trim();
    if (!raw) return [];
    let seg = raw;
    try {
      if (raw.includes('/')) seg = new URL(raw, location.origin).pathname;
    } catch {
      /* keep */
    }
    seg = decodeURIComponent(seg.replace(/\/+$/, '').split('/').pop() || '');
    const out = new Set([seg.toLowerCase()]);
    const tail = seg.match(
      /(?:^|-)([0-9a-f]{8}(?:-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})?|[0-9a-f]{8})$/i
    );
    if (tail) out.add(tail[1].toLowerCase());
    return [...out];
  }

  function publicHref(post, knownKeys) {
    const tail = [...keysFor(post.id), ...keysFor(post.path), ...keysFor(post.folderId)].find((k) =>
      /^[0-9a-f]{8}/i.test(k)
    );
    if (tail) {
      for (const a of document.querySelectorAll('a[href*="/articles/"]')) {
        const href = a.getAttribute('href') || '';
        if (keysFor(href).includes(tail) && knownKeys.has(tail)) return href;
      }
    }
    return post.path || `/articles/${encodeURIComponent(post.id)}/`;
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function escapeAttr(s) {
    return escapeHtml(s).replace(/'/g, '&#39;');
  }
})();
