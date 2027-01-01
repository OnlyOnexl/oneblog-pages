const TOKEN_KEY = 'obv2_token';
const $ = (id) => document.getElementById(id);

let postEditor = null;
let docEditor = null;
let collectionsCache = [];
let currentDocKey = ''; // collection/id

function getToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}
function setToken(t) {
  if (t) localStorage.setItem(TOKEN_KEY, t);
  else localStorage.removeItem(TOKEN_KEY);
}
function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getToken()}`,
  };
}

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makeEditor(el) {
  if (!window.EasyMDE || !el) return null;
  return new EasyMDE({
    element: el,
    spellChecker: false,
    autofocus: false,
    placeholder: '直接写 Markdown…',
    status: ['lines', 'words', 'cursor'],
    minHeight: '320px',
    toolbar: [
      'bold',
      'italic',
      'heading',
      '|',
      'quote',
      'unordered-list',
      'ordered-list',
      '|',
      'link',
      'image',
      'code',
      'table',
      '|',
      'preview',
      'side-by-side',
      'fullscreen',
      '|',
      'guide',
    ],
  });
}

function ensureEditors() {
  if (!postEditor) postEditor = makeEditor($('post-body'));
  if (!docEditor) docEditor = makeEditor($('doc-body'));
}

function setMsg(el, text, kind) {
  if (!el) return;
  el.classList.remove('hidden', 'text-emerald-600', 'text-rose-600', 'text-slate-500');
  if (!text) {
    el.classList.add('hidden');
    el.textContent = '';
    return;
  }
  el.textContent = text;
  el.classList.add(kind === 'ok' ? 'text-emerald-600' : kind === 'err' ? 'text-rose-600' : 'text-slate-500');
}

function setHtmlMsg(el, html, kind) {
  if (!el) return;
  el.classList.remove('hidden', 'text-emerald-600', 'text-rose-600', 'text-slate-500');
  el.innerHTML = html;
  el.classList.add(kind === 'ok' ? 'text-emerald-600' : kind === 'err' ? 'text-rose-600' : 'text-slate-500');
}

function showApp(on) {
  $('login-panel').classList.toggle('hidden', on);
  $('app-panel').classList.toggle('hidden', !on);
  if (on) {
    ensureEditors();
    switchTab('articles');
    loadPosts();
    loadDocs();
    loadSite();
  }
}

const TAB_META = {
  articles: { title: '文章', sub: 'Markdown 写入 CNB，并刷新实时缓存' },
  docs: { title: '文档库', sub: 'content/collections 文集文档 CRUD' },
  site: { title: '站点配置', sub: 'config.toml 站名 / 壁纸 / 打字机文案' },
};

function switchTab(name) {
  document.querySelectorAll('.nav-item').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.tab === name);
  });
  ['articles', 'docs', 'site'].forEach((t) => {
    $(`tab-${t}`)?.classList.toggle('hidden', t !== name);
  });
  const meta = TAB_META[name] || TAB_META.articles;
  $('page-title').textContent = meta.title;
  $('page-sub').textContent = meta.sub;
  if (name === 'articles' || name === 'docs') {
    // EasyMDE needs visible layout pass after tab show
    requestAnimationFrame(() => {
      postEditor?.codemirror?.refresh?.();
      docEditor?.codemirror?.refresh?.();
    });
  }
}

async function login() {
  const msg = $('login-msg');
  msg.classList.add('hidden');
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: $('password').value }),
    });
    const text = await res.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      throw new Error(
        res.status === 429
          ? '边缘配额已满，请稍后重试'
          : `登录接口异常（HTTP ${res.status}），请刷新后再试`
      );
    }
    if (!res.ok) throw new Error(data.error || '登录失败');
    setToken(data.token);
    showApp(true);
  } catch (e) {
    msg.textContent = e.message || String(e);
    msg.classList.remove('hidden');
  }
}

/* ---------- Articles ---------- */

function resetPostEditor() {
  $('post-editor-title').textContent = '新建文章';
  $('post-title').value = '';
  $('post-description').value = '';
  $('post-badge').value = '技术';
  $('post-tags').value = '';
  $('post-id').value = '';
  if (postEditor) postEditor.value('');
  else $('post-body').value = '';
  setMsg($('post-msg'), '');
  $('post-status').textContent = '';
}

async function loadPosts() {
  const list = $('post-list');
  list.innerHTML = '<li class="px-4 py-3 text-slate-400">加载中…</li>';
  try {
    const res = await fetch('/api/admin/posts', { headers: authHeaders() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '加载失败');
    const posts = data.posts || [];
    if (!posts.length) {
      list.innerHTML = '<li class="px-4 py-3 text-slate-400">暂无文章</li>';
      return;
    }
    list.innerHTML = posts
      .map((p) => {
        const editId = escapeHtml(p.folderId || p.id);
        return `<li class="px-3 py-2.5 hover:bg-slate-50 flex items-start justify-between gap-2">
          <button type="button" class="text-left min-w-0 flex-1" data-edit="${editId}">
            <div class="font-medium text-slate-800 truncate">${escapeHtml(p.title || p.id)}</div>
            <div class="text-[11px] text-slate-400 truncate">${escapeHtml(p.date || '')} · ${escapeHtml(p.id)}</div>
          </button>
          <button type="button" class="text-xs text-rose-500 hover:text-rose-700 shrink-0 px-1" data-del="${editId}">删</button>
        </li>`;
      })
      .join('');
  } catch (e) {
    list.innerHTML = `<li class="px-4 py-3 text-rose-600">${escapeHtml(e.message || e)}</li>`;
  }
}

async function editPost(id) {
  const res = await fetch(`/api/admin/posts?id=${encodeURIComponent(id)}`, {
    headers: authHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || '读取失败');
  const meta = data.meta || {};
  $('post-editor-title').textContent = `编辑：${meta.title || id}`;
  $('post-title').value = meta.title || '';
  $('post-description').value = meta.description || '';
  $('post-id').value = id;
  $('post-badge').value = meta.badge || '技术';
  $('post-tags').value = (meta.tags || []).join(', ');
  if (postEditor) postEditor.value(data.body || '');
  else $('post-body').value = data.body || '';
  $('post-status').textContent = meta.date || '';
  switchTab('articles');
  setMsg($('post-msg'), '');
}

async function savePost() {
  setMsg($('post-msg'), '正在写入 CNB…');
  try {
    const tags = $('post-tags').value
      .split(/[,，]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = {
      title: $('post-title').value.trim(),
      description: $('post-description').value.trim(),
      body: postEditor ? postEditor.value() : $('post-body').value,
      id: $('post-id').value.trim() || undefined,
      badge: { label: $('post-badge').value.trim() || '其它', color: 'success' },
      tags,
    };
    if (!payload.title) throw new Error('请填写标题');
    const res = await fetch('/api/admin/posts', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '保存失败');
    const view = data.path || `/articles/${encodeURIComponent(data.id || '')}/`;
    const liveOk = data.live && !data.live.error && data.live.count != null;
    const tip = liveOk
      ? `（实时缓存已更新 ${data.live.count} 篇）`
      : '（已写入 CNB；实时缓存可稍后刷新）';
    setHtmlMsg(
      $('post-msg'),
      `已发布：<a class="underline" href="${escapeHtml(view)}" target="_blank" rel="noopener">${escapeHtml(data.id || view)}</a>${tip}`,
      'ok'
    );
    $('post-id').value = data.id || '';
    loadPosts();
  } catch (e) {
    setMsg($('post-msg'), e.message || String(e), 'err');
  }
}

async function deletePost(id) {
  if (!confirm(`确认删除「${id}」？`)) return;
  try {
    const res = await fetch('/api/admin/posts', {
      method: 'DELETE',
      headers: authHeaders(),
      body: JSON.stringify({ id }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '删除失败');
    if ($('post-id').value === id) resetPostEditor();
    await loadPosts();
  } catch (e) {
    alert(e.message || String(e));
  }
}

async function republish() {
  setMsg($('post-msg'), '正在检查实时缓存…');
  try {
    const res = await fetch('/api/live/posts');
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '实时接口不可用');
    setMsg(
      $('post-msg'),
      `实时缓存可读（${data.count ?? data.posts?.length ?? 0} 篇）`,
      'ok'
    );
  } catch (e) {
    setMsg($('post-msg'), e.message || String(e), 'err');
  }
}

/* ---------- Docs ---------- */

function resetDocEditor(keepCollection = true) {
  currentDocKey = '';
  $('doc-editor-title').textContent = '新建文档';
  $('doc-title').value = '';
  $('doc-description').value = '';
  $('doc-slug').value = '';
  $('doc-weight').value = '10';
  $('doc-categories').value = '架构';
  $('doc-tags').value = '';
  $('doc-id').value = '';
  $('doc-id').readOnly = false;
  if (docEditor) docEditor.value('');
  else $('doc-body').value = '';
  $('delete-doc-btn').classList.add('hidden');
  setMsg($('doc-msg'), '');
  $('doc-status').textContent = keepCollection ? $('doc-collection').value || '' : '';
}

function renderDocList() {
  const collectionId = $('doc-collection').value;
  const book = collectionsCache.find((c) => c.id === collectionId);
  const list = $('doc-list');
  if (!book) {
    list.innerHTML = '<li class="px-4 py-3 text-slate-400">请选择文集</li>';
    return;
  }
  const docs = book.docs || [];
  if (!docs.length) {
    list.innerHTML = '<li class="px-4 py-3 text-slate-400">暂无文档</li>';
    return;
  }
  list.innerHTML = docs
    .map((d) => {
      const key = `${escapeHtml(d.collection)}/${escapeHtml(d.id)}`;
      const active = currentDocKey === `${d.collection}/${d.id}`;
      return `<li class="px-3 py-2.5 hover:bg-slate-50 ${active ? 'bg-brand-soft' : ''}">
        <button type="button" class="text-left w-full" data-doc-edit="${key}">
          <div class="font-medium text-slate-800 truncate">${escapeHtml(d.title || d.id)}</div>
          <div class="text-[11px] text-slate-400 truncate">w${d.weight ?? 0} · ${escapeHtml(d.id)}</div>
        </button>
      </li>`;
    })
    .join('');
}

async function loadDocs() {
  const sel = $('doc-collection');
  const prev = sel.value;
  sel.innerHTML = '<option value="">加载中…</option>';
  $('doc-list').innerHTML = '<li class="px-4 py-3 text-slate-400">加载中…</li>';
  try {
    const res = await fetch('/api/admin/docs', { headers: authHeaders() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '加载失败');
    collectionsCache = data.collections || [];
    if (!collectionsCache.length) {
      sel.innerHTML = '<option value="">暂无文集</option>';
      $('doc-list').innerHTML = '<li class="px-4 py-3 text-slate-400">暂无文集</li>';
      return;
    }
    sel.innerHTML = collectionsCache
      .map(
        (c) =>
          `<option value="${escapeHtml(c.id)}">${escapeHtml(c.title || c.id)}（${(c.docs || []).length}）</option>`
      )
      .join('');
    if (prev && collectionsCache.some((c) => c.id === prev)) sel.value = prev;
    renderDocList();
  } catch (e) {
    sel.innerHTML = '<option value="">加载失败</option>';
    $('doc-list').innerHTML = `<li class="px-4 py-3 text-rose-600">${escapeHtml(e.message || e)}</li>`;
  }
}

async function editDoc(collection, id) {
  const res = await fetch(
    `/api/admin/docs?collection=${encodeURIComponent(collection)}&id=${encodeURIComponent(id)}`,
    { headers: authHeaders() }
  );
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || '读取失败');
  const meta = data.meta || {};
  currentDocKey = `${collection}/${id}`;
  $('doc-collection').value = collection;
  $('doc-editor-title').textContent = `编辑：${meta.title || id}`;
  $('doc-title').value = meta.title || '';
  $('doc-description').value = meta.description || '';
  $('doc-slug').value = meta.slug || '';
  $('doc-weight').value = meta.weight ?? 0;
  $('doc-categories').value = (meta.categories || []).join(', ') || '架构';
  $('doc-tags').value = (meta.tags || []).join(', ');
  $('doc-id').value = id;
  $('doc-id').readOnly = true;
  if (docEditor) docEditor.value(data.body || '');
  else $('doc-body').value = data.body || '';
  $('doc-status').textContent = meta.date || '';
  $('delete-doc-btn').classList.toggle('hidden', id === '_index');
  renderDocList();
  switchTab('docs');
  setMsg($('doc-msg'), '');
}

async function saveDoc() {
  setMsg($('doc-msg'), '正在写入 CNB…');
  try {
    const collection = $('doc-collection').value;
    if (!collection) throw new Error('请先选择文集');
    const tags = $('doc-tags').value
      .split(/[,，]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const categories = $('doc-categories').value
      .split(/[,，]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = {
      collection,
      id: $('doc-id').value.trim() || undefined,
      title: $('doc-title').value.trim(),
      description: $('doc-description').value.trim(),
      slug: $('doc-slug').value.trim(),
      weight: Number($('doc-weight').value || 0),
      tags,
      categories,
      body: docEditor ? docEditor.value() : $('doc-body').value,
    };
    if (!payload.title) throw new Error('请填写标题');
    const res = await fetch('/api/admin/docs', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '保存失败');
    currentDocKey = `${data.collection}/${data.id}`;
    $('doc-id').value = data.id || '';
    $('doc-id').readOnly = true;
    $('delete-doc-btn').classList.toggle('hidden', data.id === '_index');
    const tip =
      data.live && !data.live.error
        ? '（实时缓存已刷新）'
        : '（已写入 CNB）';
    setHtmlMsg(
      $('doc-msg'),
      `已保存：<a class="underline" href="${escapeHtml(data.path || '#')}" target="_blank" rel="noopener">${escapeHtml(data.id)}</a>${tip}`,
      'ok'
    );
    await loadDocs();
  } catch (e) {
    setMsg($('doc-msg'), e.message || String(e), 'err');
  }
}

async function deleteDoc() {
  const collection = $('doc-collection').value;
  const id = $('doc-id').value.trim();
  if (!collection || !id) return;
  if (id === '_index') {
    alert('请勿删除文集索引 _index');
    return;
  }
  if (!confirm(`确认删除文档「${id}」？`)) return;
  try {
    const res = await fetch('/api/admin/docs', {
      method: 'DELETE',
      headers: authHeaders(),
      body: JSON.stringify({ collection, id }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '删除失败');
    resetDocEditor(true);
    await loadDocs();
    setMsg($('doc-msg'), '已删除', 'ok');
  } catch (e) {
    setMsg($('doc-msg'), e.message || String(e), 'err');
  }
}

/* ---------- Site ---------- */

async function loadSite() {
  try {
    const res = await fetch('/api/admin/config', { headers: authHeaders() });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '加载失败');
    const s = data.site || {};
    $('site-name').value = s.name || '';
    $('site-desc').value = s.desc || '';
    $('site-author').value = s.author || '';
    $('site-motto').value = s.motto || '';
    $('site-avatar').value = s.avatar || '';
    $('site-index-img').value = s.index_img || '';
    $('site-phone-img').value = s.phone_index_img || '';
    $('site-typed').value = Array.isArray(s.typed) ? s.typed.join('\n') : '';
  } catch {
    /* ignore */
  }
}

async function saveSite() {
  setMsg($('site-msg'), '正在写入 config.toml…');
  try {
    const typed = $('site-typed').value
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    const res = await fetch('/api/admin/config', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        name: $('site-name').value.trim(),
        desc: $('site-desc').value.trim(),
        author: $('site-author').value.trim(),
        motto: $('site-motto').value.trim(),
        avatar: $('site-avatar').value.trim(),
        index_img: $('site-index-img').value.trim(),
        phone_index_img: $('site-phone-img').value.trim(),
        typed,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || '保存失败');
    setMsg($('site-msg'), '站点配置已更新', 'ok');
  } catch (e) {
    setMsg($('site-msg'), e.message || String(e), 'err');
  }
}

/* ---------- Wire ---------- */

$('login-btn').addEventListener('click', login);
$('password').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') login();
});
$('logout-btn').addEventListener('click', () => {
  setToken('');
  showApp(false);
});

document.querySelectorAll('.nav-item').forEach((el) => {
  el.addEventListener('click', () => switchTab(el.dataset.tab));
});

$('new-post-btn').addEventListener('click', () => {
  resetPostEditor();
  switchTab('articles');
});
$('save-post-btn').addEventListener('click', savePost);
$('reset-post-btn').addEventListener('click', resetPostEditor);
$('republish-btn').addEventListener('click', republish);

$('post-list').addEventListener('click', async (e) => {
  const edit = e.target.closest('[data-edit]');
  const del = e.target.closest('[data-del]');
  try {
    if (edit) await editPost(edit.dataset.edit);
    if (del) await deletePost(del.dataset.del);
  } catch (err) {
    alert(err.message || String(err));
  }
});

$('doc-collection').addEventListener('change', () => {
  resetDocEditor(true);
  renderDocList();
});
$('new-doc-btn').addEventListener('click', () => {
  resetDocEditor(true);
  switchTab('docs');
});
$('save-doc-btn').addEventListener('click', saveDoc);
$('reset-doc-btn').addEventListener('click', () => resetDocEditor(true));
$('delete-doc-btn').addEventListener('click', deleteDoc);

$('doc-list').addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-doc-edit]');
  if (!btn) return;
  const [collection, ...rest] = btn.dataset.docEdit.split('/');
  const id = rest.join('/');
  try {
    await editDoc(collection, id);
  } catch (err) {
    alert(err.message || String(err));
  }
});

$('save-site-btn').addEventListener('click', saveSite);

if (getToken()) showApp(true);
