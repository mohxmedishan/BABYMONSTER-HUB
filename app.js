(function () {
'use strict';

/* ---------- reference content ---------- */
var MEMBERS = [
  { id: 'ruka', name: 'Ruka', from: 'Japan', hue: 350, fact: 'Japanese member and the oldest in the group.' },
  { id: 'pharita', name: 'Pharita', from: 'Thailand', hue: 285, fact: 'Thai member. Jennie praised her vocals during Last Evaluation.' },
  { id: 'asa', name: 'Asa', from: 'Japan', hue: 200, fact: 'Japanese member, born April 17, 2006. Raps in English and Japanese. Joined the final lineup as a fans’ choice.' },
  { id: 'ahyeon', name: 'Ahyeon', from: 'Korea', hue: 160, fact: 'Korean member. Returned for the seven-member debut in April 2024.' },
  { id: 'rami', name: 'Rami', from: 'Korea', hue: 30, fact: 'Korean member, known as Haram before debut.' },
  { id: 'rora', name: 'Rora', from: 'Korea', hue: 320, fact: 'Korean member, a fans’ choice pick. Known for emotional delivery.' },
  { id: 'chiquita', name: 'Chiquita', from: 'Thailand', hue: 50, fact: 'Thai member, real name Riracha Phondechaphiphat. The youngest in the 2023 lineup.' }
];
var RELEASES = [
  { id: 'we-go-up', title: 'WE GO UP', kind: 'Mini album', date: 'Oct 2025', sub: 'Second mini album.' },
  { id: 'hot-sauce', title: 'HOT SAUCE', kind: 'Single', date: 'Jul 1, 2025', sub: 'Standalone single.' },
  { id: 'ghost', title: 'GHOST', kind: 'Japanese single', date: 'May 7, 2025', sub: 'First original Japanese single, written for the film Mieruko-chan.' },
  { id: 'drip', title: 'DRIP', kind: 'Full album', date: 'Nov 2024', sub: 'First full album. It topped the South Korean charts.' },
  { id: 'babymons7er', title: 'BABYMONS7ER', kind: 'Mini album', date: 'Apr 1, 2024', sub: 'First release with all seven members. Title track: SHEESH.' },
  { id: 'stuck-in-the-middle', title: 'STUCK IN THE MIDDLE', kind: 'Single', date: 'Feb 1, 2024', sub: 'Pre-debut single, released as six members.' },
  { id: 'batter-up', title: 'BATTER UP', kind: 'Single', date: 'Nov 27, 2023', sub: 'Debut single, released as six members.' }
];
var STATUS = [{ v: 'todo', l: 'To hear' }, { v: 'heard', l: 'Heard' }, { v: 'fav', l: 'Favorite' }];
var GTAGS = ['General'].concat(MEMBERS.map(function (m) { return m.name; }), ['Stage', 'Concept photo']);
var LCATS = ['Music videos', 'Performances', 'Variety and behind the scenes', 'News', 'Fan edits and art', 'Other'];
var ITAGS = ['Playlist', 'Mood board', 'Fan project', 'Question', 'Other'];
var PROMPTS = ['Pick a favorite era and say why.', 'Build a playlist around one member.', 'Something to learn about the group next.', 'A fan project I could start.'];
var KINDS = ['member', 'rel', 'crel', 'pic', 'link', 'idea'];
var ICONS = {
  members: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M17 14.2c2.4 0 4 1.8 4 4.5"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  gallery: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M3 17l5-4 4 3 3-2 6 4"/>',
  links: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>',
  ideas: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'
};
var TABS = [{ id: 'members', label: 'Members' }, { id: 'music', label: 'Music' }, { id: 'gallery', label: 'Gallery' }, { id: 'links', label: 'Links' }, { id: 'ideas', label: 'Ideas' }];

/* ---------- helpers ---------- */
var view = document.getElementById('view');
function el(tag, props) {
  var n = document.createElement(tag);
  if (props) {
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'value') n.value = v;
      else if (k === 'checked') n.checked = !!v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else if (v === true) n.setAttribute(k, '');
      else n.setAttribute(k, String(v));
    });
  }
  for (var i = 2; i < arguments.length; i++) {
    var kids = [].concat(arguments[i]);
    for (var j = 0; j < kids.length; j++) {
      var c = kids[j];
      if (c == null || c === false) continue;
      n.append(c.nodeType ? c : document.createTextNode(String(c)));
    }
  }
  return n;
}
function newId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function newAssetId() {
  var a = new Uint8Array(16);
  (window.crypto || window.msCrypto).getRandomValues(a);
  return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
}
function okAsset(id) { return typeof id === 'string' && /^[0-9a-f]{32}$/.test(id); }
function okHref(u) { return typeof u === 'string' && u.indexOf('https://') === 0; }
function hasImg(p) { return okAsset(p.asset) || okHref(p.href); }
function fmtBytes(b) { return b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
function cleanUrl(s) {
  s = (s || '').trim();
  if (!s) return null;
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  try {
    var u = new URL(s);
    if (u.hostname.indexOf('.') < 0) return null;
    return 'https://' + u.host + u.pathname + u.search + u.hash;
  } catch (e) { return null; }
}
var toastTimer;
function toast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.hidden = true; }, 3500);
}
function banner(msg) {
  var b = document.getElementById('banner');
  if (msg) { b.textContent = msg; b.hidden = false; } else b.hidden = true;
}

/* ---------- local storage (IndexedDB) ---------- */
var DB = null;
function openDB() {
  return new Promise(function (res, rej) {
    if (!window.indexedDB) { rej(new Error('no indexedDB')); return; }
    var r = indexedDB.open('monstiez-hub', 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('docs'); r.result.createObjectStore('blobs'); };
    r.onsuccess = function () { res(r.result); };
    r.onerror = function () { rej(r.error); };
    r.onblocked = function () { rej(new Error('blocked')); };
  });
}
function dbDo(store, mode, fn) {
  return new Promise(function (res, rej) {
    var t = DB.transaction(store, mode), req = fn(t.objectStore(store));
    t.oncomplete = function () { res(req && req.result); };
    t.onerror = t.onabort = function () { rej(t.error); };
  });
}
function loadAll() {
  return new Promise(function (res, rej) {
    var m = new Map(), rq = DB.transaction('docs', 'readonly').objectStore('docs').openCursor();
    rq.onsuccess = function () { var c = rq.result; if (c) { m.set(c.key, c.value); c.continue(); } else res(m); };
    rq.onerror = function () { rej(rq.error); };
  });
}

/* ---------- state + saving ---------- */
var S = { docs: new Map(), ok: false, usage: null, filter: 'All', urls: {} };
var current = { id: null, refresh: null };
var needsRefresh = false;

function typing() {
  var a = document.activeElement;
  return !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.closest && a.closest('[data-live]'));
}
function refreshCurrent() {
  if (!current.refresh) return;
  if (typing()) { needsRefresh = true; return; }
  needsRefresh = false; current.refresh();
}
document.addEventListener('focusout', function () {
  if (!needsRefresh) return;
  setTimeout(function () { if (needsRefresh && !typing()) { needsRefresh = false; if (current.refresh) current.refresh(); } }, 60);
});
function fail(e) {
  var n = e && (e.name || e.code);
  if (n === 'QuotaExceededError') toast('Your device is out of storage for this app.');
  else if (n === 'unsupported_type') toast('That file could not be read. Use JPG, PNG, WebP or GIF.');
  else toast('Could not save that. Try again.');
}
function save(id, patch, quiet) {
  if (!S.ok) { toast('Saving is not available in this browser.'); return Promise.resolve(false); }
  var merged = Object.assign({}, S.docs.get(id) || {}, patch);
  S.docs.set(id, merged);
  var p = dbDo('docs', 'readwrite', function (s) { return s.put(merged, id); }).then(function () { return true; }, function (e) { fail(e); return false; });
  if (!quiet) refreshCurrent();
  return p;
}
function remove(id) {
  if (!S.ok) return;
  S.docs.delete(id);
  dbDo('docs', 'readwrite', function (s) { return s.delete(id); }).catch(fail);
  refreshCurrent();
}
function ofKind(k) {
  var out = [];
  S.docs.forEach(function (d, id) { if (d && d.k === k) out.push(Object.assign({ _id: id }, d)); });
  return out.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
}
function dangerBtn(label, onConfirm) {
  var b = el('button', { class: 'btn ghost sm danger', type: 'button', text: label }), t;
  b.addEventListener('click', function () {
    if (b.dataset.arm) { clearTimeout(t); onConfirm(); return; }
    b.dataset.arm = '1'; b.textContent = 'Tap again to delete';
    t = setTimeout(function () { delete b.dataset.arm; b.textContent = label; }, 3000);
  });
  return b;
}

/* ---------- pictures stored inside the app ---------- */
function prepImage(file, max, q) {
  if (file.type === 'image/gif' && file.size < 15 * 1048576) return Promise.resolve(file);
  var url = URL.createObjectURL(file);
  return new Promise(function (res, rej) {
    var i = new Image();
    i.onload = function () { res(i); };
    i.onerror = function () { rej({ name: 'unsupported_type' }); };
    i.src = url;
  }).then(function (img) {
    var s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    var w = Math.max(1, Math.round(img.naturalWidth * s)), h = Math.max(1, Math.round(img.naturalHeight * s));
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h);
    return new Promise(function (r) { c.toBlob(r, 'image/jpeg', q); });
  }).then(function (b) {
    URL.revokeObjectURL(url);
    if (!b) throw { name: 'unsupported_type' };
    return b;
  }, function (e) { URL.revokeObjectURL(url); throw e; });
}
function uploadFile(file, max) {
  return prepImage(file, max, 0.86).then(function (blob) {
    var id = newAssetId();
    return dbDo('blobs', 'readwrite', function (s) { return s.put(blob, id); }).then(function () { return { id: id }; });
  });
}
function setBlobSrc(img, id) {
  if (S.urls[id]) { img.src = S.urls[id]; return; }
  dbDo('blobs', 'readonly', function (s) { return s.get(id); }).then(function (b) {
    if (!b) return;
    if (!S.urls[id]) S.urls[id] = URL.createObjectURL(b);
    img.src = S.urls[id];
  }).catch(function () {});
}
function dropAsset(id) {
  if (!okAsset(id) || !S.ok) return;
  if (S.urls[id]) { URL.revokeObjectURL(S.urls[id]); delete S.urls[id]; }
  dbDo('blobs', 'readwrite', function (s) { return s.delete(id); }).catch(function () {});
}
function refreshUsage() {
  if (!navigator.storage || !navigator.storage.estimate) return;
  navigator.storage.estimate().then(function (e) {
    S.usage = { bytes: e.usage || 0, maxBytes: e.quota || 0 };
    var m = document.getElementById('meterBox'); if (m) drawMeter(m);
  }).catch(function () {});
}
function drawMeter(box) {
  if (!S.usage || !S.usage.maxBytes) { box.replaceChildren(); return; }
  var pct = Math.max(1, Math.min(100, Math.round(S.usage.bytes / S.usage.maxBytes * 100)));
  box.replaceChildren(
    el('p', { class: 'fine', text: 'Stored on this device: ' + fmtBytes(S.usage.bytes) + ' of about ' + fmtBytes(S.usage.maxBytes) + ' available' }),
    el('div', { class: 'meter' }, el('i', { style: 'width:' + pct + '%' })));
}

/* ---------- Members ---------- */
function viewMembers() {
  var grid = el('div', { class: 'members', 'data-live': '1' });
  view.append(el('div', { class: 'stack' },
    el('section', { class: 'card' },
      el('h2', { text: 'The lineup' }),
      el('p', { class: 'fine', text: 'Seven members, formed by YG Entertainment through the 2023 survival show Last Evaluation.' }),
      el('div', { class: 'facts', style: 'margin-top:10px' },
        el('span', { class: 'chip hot', text: 'Fandom: MONSTIEZ' }),
        el('span', { class: 'chip', text: 'First single: Nov 27, 2023' }),
        el('span', { class: 'chip', text: 'All seven: Apr 1, 2024' }))),
    grid,
    el('p', { class: 'fine', text: 'Facts come from news and fan wikis. Check official channels for lineup changes.' })));
  current.refresh = function () { grid.replaceChildren.apply(grid, MEMBERS.map(memberCard)); };
}
function memberCard(m) {
  var key = 'm-' + m.id, d = S.docs.get(key) || {};
  var inner = m.name.charAt(0);
  if (okAsset(d.photo)) { inner = el('img', { alt: m.name, loading: 'lazy' }); setBlobSrc(inner, d.photo); }
  var file = el('input', { type: 'file', accept: 'image/*', hidden: true });
  file.addEventListener('change', function () {
    var f = file.files && file.files[0]; file.value = '';
    if (!f) return;
    toast('Saving photo...');
    uploadFile(f, 900).then(function (r) {
      var old = (S.docs.get(key) || {}).photo;
      return save(key, { k: 'member', photo: r.id }).then(function () { dropAsset(old); refreshUsage(); });
    }).catch(fail);
  });
  var photoBtn = el('button', { class: 'btn ghost sm', type: 'button', text: d.photo ? 'Change photo' : 'Add photo', disabled: !S.ok || null, onclick: function () { file.click(); } });
  var fav = el('button', { class: 'btn ghost sm fav', type: 'button', 'aria-pressed': d.fav ? 'true' : 'false', text: d.fav ? 'Favorite' : 'Mark favorite', disabled: !S.ok || null, onclick: function () { save(key, { k: 'member', fav: !d.fav }); } });
  var notes = el('label', { class: 'field notes' }, 'Your notes',
    el('textarea', { rows: 3, placeholder: 'Moments, favorite stages, ideas...', value: d.note || '', disabled: !S.ok || null, onchange: function (e) { save(key, { k: 'member', note: e.target.value }, true); } }));
  return el('article', { class: 'card mcard', style: '--h:' + m.hue },
    el('div', { class: 'avatar' }, inner),
    el('div', { class: 'mhead' }, el('h3', { text: m.name }), el('div', { class: 'facts' }, el('span', { class: 'chip', text: m.from })), el('p', { text: m.fact }), el('div', { class: 'row' }, fav, photoBtn, file)),
    notes);
}

/* ---------- Music ---------- */
function viewMusic() {
  var sum = el('p', { class: 'fine' });
  var list = el('div', { class: 'stack', 'data-live': '1', style: 'margin-top:0' });
  var title = el('input', { type: 'text', id: 'rt', placeholder: 'Release title', autocomplete: 'off' });
  var kind = el('select', { id: 'rk' }, ['Single', 'Mini album', 'Full album', 'Japanese single', 'Soundtrack', 'Other'].map(function (k) { return el('option', { value: k, text: k }); }));
  var date = el('input', { type: 'text', id: 'rd', placeholder: 'Release date, e.g. Jun 8, 2026', autocomplete: 'off' });
  var add = el('button', { class: 'btn', type: 'button', text: 'Add release', disabled: !S.ok || null, onclick: function () {
    var t = title.value.trim();
    if (!t) { toast('Give the release a title.'); return; }
    save('x-' + newId(), { k: 'crel', title: t, kind: kind.value, date: date.value.trim(), ts: Date.now() }).then(function () { title.value = ''; date.value = ''; });
  } });
  view.append(el('div', { class: 'stack' },
    el('section', { class: 'card' }, el('h2', { text: 'Discography' }), sum, el('p', { class: 'fine', text: 'Newest first. Mark what you have heard, pick a favorite track and keep notes.' })),
    list,
    el('details', { class: 'add' }, el('summary', { text: 'Add a release I’m missing' }),
      el('div', { class: 'form' },
        el('label', { class: 'field' }, 'Title', title),
        el('div', { class: 'two' }, el('label', { class: 'field' }, 'Type', kind), el('label', { class: 'field' }, 'Date', date)),
        add))));
  current.refresh = function () {
    var heard = RELEASES.filter(function (r) { var s = (S.docs.get('r-' + r.id) || {}).status; return s === 'heard' || s === 'fav'; }).length;
    sum.textContent = heard + ' of ' + RELEASES.length + ' listed releases heard.';
    var nodes = RELEASES.map(function (r) { return relCard(r, 'r-' + r.id, false); });
    var mine = ofKind('crel');
    if (mine.length) { nodes.push(el('h2', { text: 'Added by you' })); mine.forEach(function (c) { nodes.push(relCard(c, c._id, true)); }); }
    list.replaceChildren.apply(list, nodes);
  };
}
function relCard(r, key, custom) {
  var d = S.docs.get(key) || {}, status = d.status || 'todo', kd = custom ? 'crel' : 'rel';
  var seg = el('div', { class: 'seg', role: 'group', 'aria-label': 'Listening status' }, STATUS.map(function (s) {
    return el('button', { type: 'button', 'aria-pressed': status === s.v ? 'true' : 'false', text: s.l, disabled: !S.ok || null, onclick: function () { save(key, { k: kd, status: s.v }); } });
  }));
  return el('article', { class: 'card rel' },
    el('div', { class: 'meta' }, el('span', { class: 'chip hot', text: r.kind }), r.date ? el('span', { class: 'chip', text: r.date }) : null),
    el('h3', { text: r.title }), r.sub ? el('p', { text: r.sub }) : null, seg,
    el('label', { class: 'field' }, 'Favorite track', el('input', { type: 'text', value: d.track || '', disabled: !S.ok || null, autocomplete: 'off', onchange: function (e) { save(key, { k: kd, track: e.target.value.trim() }, true); } })),
    el('label', { class: 'field' }, 'Notes', el('textarea', { rows: 2, value: d.note || '', disabled: !S.ok || null, onchange: function (e) { save(key, { k: kd, note: e.target.value }, true); } })),
    custom ? el('div', { class: 'row' }, dangerBtn('Delete release', function () { remove(key); })) : null);
}

/* ---------- Gallery ---------- */
function showImg(img, p) {
  if (okAsset(p.asset)) setBlobSrc(img, p.asset);
  else if (okHref(p.href)) { img.referrerPolicy = 'no-referrer'; img.src = p.href; }
}
function viewGallery() {
  var status = el('p', { class: 'fine' });
  var tag = el('select', { id: 'gt', 'aria-label': 'Tag for new pictures' }, GTAGS.map(function (t) { return el('option', { value: t, text: t }); }));
  var file = el('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true });
  var meterBox = el('div', { id: 'meterBox', class: 'group' });
  var chips = el('div', { class: 'chips', 'data-live': '1' });
  var grid = el('div', { class: 'grid', 'data-live': '1' });
  var empty = el('div', { class: 'empty' });
  var gurl = el('input', { type: 'url', id: 'gu', placeholder: 'https://image address', inputmode: 'url', autocomplete: 'off', 'aria-label': 'Image address' });
  var gcap = el('input', { type: 'text', id: 'gc', placeholder: 'Caption (optional)', autocomplete: 'off', 'aria-label': 'Caption' });
  file.addEventListener('change', function () {
    var files = [].slice.call(file.files || []); file.value = '';
    if (!files.length) return;
    var t = tag.value, i = 0;
    (function next() {
      if (i >= files.length) { status.textContent = ''; toast(files.length === 1 ? 'Picture added.' : files.length + ' pictures added.'); refreshUsage(); return; }
      status.textContent = 'Saving ' + (i + 1) + ' of ' + files.length + '...';
      uploadFile(files[i], 1600)
        .then(function (r) { return save('p-' + newId(), { k: 'pic', asset: r.id, cap: '', tag: t, ts: Date.now() + i }); })
        .then(function () { i++; next(); }, function (e) { status.textContent = ''; fail(e); });
    })();
  });
  var pick = el('button', { class: 'btn', type: 'button', text: 'Add pictures', disabled: !S.ok || null, onclick: function () { file.click(); } });
  var addLink = el('button', { class: 'btn ghost', type: 'button', text: 'Add by link', disabled: !S.ok || null, onclick: function () {
    var u = cleanUrl(gurl.value);
    if (!u) { toast('Enter a full image address.'); return; }
    save('p-' + newId(), { k: 'pic', href: u, cap: gcap.value.trim(), tag: tag.value, ts: Date.now() }).then(function () { gurl.value = ''; gcap.value = ''; });
  } });
  view.append(el('div', { class: 'stack' },
    el('section', { class: 'card group' },
      el('h2', { text: 'Gallery' }),
      el('p', { class: 'fine', text: 'Add a picture by link and nothing is saved on your phone. Uploads are kept inside this app, not in your phone gallery.' }),
      el('div', { class: 'row' }, el('label', { class: 'field', style: 'flex:1 1 160px' }, 'Tag', tag), pick, file),
      el('div', { class: 'form' }, el('div', { class: 'two' }, gurl, gcap), addLink),
      status, meterBox),
    chips, grid, empty));
  drawMeter(meterBox); refreshUsage();
  current.refresh = function () {
    var pics = ofKind('pic').filter(hasImg);
    var used = ['All'].concat(GTAGS.filter(function (t) { return pics.some(function (p) { return p.tag === t; }); }));
    if (used.indexOf(S.filter) < 0) S.filter = 'All';
    chips.replaceChildren.apply(chips, used.map(function (t) { return el('button', { type: 'button', 'aria-pressed': S.filter === t ? 'true' : 'false', text: t, onclick: function () { S.filter = t; refreshCurrent(); } }); }));
    chips.hidden = pics.length === 0;
    var shown = pics.filter(function (p) { return S.filter === 'All' || p.tag === S.filter; });
    grid.replaceChildren.apply(grid, shown.map(function (p) {
      var img = el('img', { alt: p.cap || '', loading: 'lazy' });
      showImg(img, p);
      img.addEventListener('error', function () { if (img.parentNode) img.replaceWith(el('span', { class: 'broken', text: 'Image unavailable' })); });
      return el('button', { class: 'tile', type: 'button', 'aria-label': p.cap || ('Picture, ' + (p.tag || 'General')), onclick: function () { openLb(p._id); } }, img, p.cap ? el('span', { text: p.cap }) : null);
    }));
    grid.hidden = shown.length === 0;
    empty.hidden = pics.length > 0;
    if (!pics.length) empty.replaceChildren(el('strong', { text: 'No pictures yet.' }), ' Add photos, screenshots or edits and sort them by member or era. Tap a picture to caption or delete it.');
  };
}
var lbId = null;
function openLb(id) {
  var d = S.docs.get(id);
  if (!d || !hasImg(d)) return;
  lbId = id;
  var img = document.getElementById('lbImg'); img.removeAttribute('src'); img.alt = d.cap || '';
  showImg(img, d);
  var cap = document.getElementById('lbCap'); cap.value = d.cap || ''; cap.disabled = !S.ok;
  document.getElementById('lb').hidden = false;
}
function closeLb() { document.getElementById('lb').hidden = true; lbId = null; document.getElementById('lbImg').removeAttribute('src'); }
(function () {
  var lb = document.getElementById('lb'), cap = document.getElementById('lbCap'), del = document.getElementById('lbDel'), t;
  document.getElementById('lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });
  cap.addEventListener('change', function () { if (lbId) save(lbId, { k: 'pic', cap: cap.value.trim() }); });
  del.addEventListener('click', function () {
    if (!lbId) return;
    if (del.dataset.arm) {
      clearTimeout(t); delete del.dataset.arm; del.textContent = 'Delete';
      var d = S.docs.get(lbId); if (d) dropAsset(d.asset);
      remove(lbId); closeLb(); setTimeout(refreshUsage, 500);
      return;
    }
    del.dataset.arm = '1'; del.textContent = 'Tap again to delete';
    t = setTimeout(function () { delete del.dataset.arm; del.textContent = 'Delete'; }, 3000);
  });
})();

/* ---------- Links ---------- */
function viewLinks() {
  var title = el('input', { type: 'text', id: 'lt', placeholder: 'What is it?', autocomplete: 'off' });
  var url = el('input', { type: 'url', id: 'lu', placeholder: 'https://', autocomplete: 'off', inputmode: 'url' });
  var cat = el('select', { id: 'lc' }, LCATS.map(function (c) { return el('option', { value: c, text: c }); }));
  var list = el('div', { class: 'stack', 'data-live': '1', style: 'margin-top:0' });
  var add = el('button', { class: 'btn', type: 'button', text: 'Save link', disabled: !S.ok || null, onclick: function () {
    var u = cleanUrl(url.value);
    if (!u) { toast('Enter a full web address, like youtube.com/watch?v=...'); return; }
    var t = title.value.trim() || new URL(u).hostname.replace(/^www\./, '');
    save('l-' + newId(), { k: 'link', title: t, url: u, cat: cat.value, ts: Date.now() }).then(function () { title.value = ''; url.value = ''; });
  } });
  view.append(el('div', { class: 'stack' },
    el('section', { class: 'card' }, el('h2', { text: 'Link library' }), el('p', { class: 'fine', text: 'Keep the videos, performances, articles and edits you want to find again. Links open in a new tab.' }),
      el('div', { class: 'form', style: 'margin-top:12px' },
        el('label', { class: 'field' }, 'Title', title), el('label', { class: 'field' }, 'Web address', url), el('label', { class: 'field' }, 'Category', cat), add)),
    list));
  current.refresh = function () {
    var links = ofKind('link');
    if (!links.length) { list.replaceChildren(el('div', { class: 'empty' }, el('strong', { text: 'No links saved yet.' }), ' Paste a video, article or post above and file it under a category.')); return; }
    var groups = LCATS.filter(function (c) { return links.some(function (l) { return l.cat === c; }); }).map(function (c) {
      return el('section', { class: 'group' }, el('h3', { text: c }), el('div', { class: 'list' }, links.filter(function (l) { return l.cat === c; }).map(linkRow)));
    });
    list.replaceChildren.apply(list, groups);
  };
}
function linkRow(l) {
  var host = ''; try { host = new URL(l.url).hostname.replace(/^www\./, ''); } catch (e) {}
  return el('div', { class: 'item' },
    el('div', { class: 'txt' }, okHref(l.url) ? el('a', { href: l.url, target: '_blank', rel: 'noopener noreferrer', text: l.title || host }) : el('span', { text: l.title }), el('small', { text: host })),
    dangerBtn('Delete', function () { remove(l._id); }));
}

/* ---------- Ideas + backup ---------- */
function viewIdeas() {
  var text = el('textarea', { id: 'it', rows: 3, placeholder: 'An idea, a question, a plan...' });
  var tag = el('select', { id: 'ig' }, ITAGS.map(function (t) { return el('option', { value: t, text: t }); }));
  var list = el('div', { class: 'stack', 'data-live': '1', style: 'margin-top:0' });
  var add = el('button', { class: 'btn', type: 'button', text: 'Add idea', disabled: !S.ok || null, onclick: function () {
    var t = text.value.trim();
    if (!t) { toast('Write something first.'); return; }
    save('i-' + newId(), { k: 'idea', text: t, tag: tag.value, done: false, ts: Date.now() }).then(function () { text.value = ''; });
  } });
  var prompts = el('div', { class: 'chips' }, PROMPTS.map(function (p) { return el('button', { type: 'button', text: p, onclick: function () { text.value = p; text.focus(); } }); }));
  var imp = el('input', { type: 'file', accept: 'application/json,.json', hidden: true });
  imp.addEventListener('change', function () {
    var f = imp.files && imp.files[0]; imp.value = '';
    if (f) importBackup(f);
  });
  view.append(el('div', { class: 'stack' },
    el('section', { class: 'card' }, el('h2', { text: 'Brainstorm' }), el('p', { class: 'fine', text: 'Jot ideas as they come. Tap a starter to fill the box.' }),
      el('div', { class: 'form', style: 'margin-top:12px' }, prompts, el('label', { class: 'field' }, 'Idea', text), el('label', { class: 'field' }, 'Type', tag), add)),
    list,
    el('section', { class: 'card group' }, el('h2', { text: 'Backup' }),
      el('p', { class: 'fine', text: 'Everything you save lives in this browser. Export a backup file now and then. It holds your notes, links and picture links. Pictures uploaded from your phone are not included.' }),
      el('div', { class: 'row' },
        el('button', { class: 'btn ghost sm', type: 'button', text: 'Export backup', onclick: exportBackup }),
        el('button', { class: 'btn ghost sm', type: 'button', text: 'Import backup', disabled: !S.ok || null, onclick: function () { imp.click(); } }), imp))));
  current.refresh = function () {
    var ideas = ofKind('idea');
    if (!ideas.length) { list.replaceChildren(el('div', { class: 'empty' }, el('strong', { text: 'Nothing here yet.' }), ' Your ideas will collect here, newest first.')); return; }
    var open = ideas.filter(function (i) { return !i.done; }), done = ideas.filter(function (i) { return i.done; }), nodes = [];
    if (open.length) nodes.push(el('div', { class: 'list' }, open.map(ideaRow)));
    if (done.length) nodes.push(el('section', { class: 'group' }, el('h3', { text: 'Done' }), el('div', { class: 'list' }, done.map(ideaRow))));
    list.replaceChildren.apply(list, nodes);
  };
}
function ideaRow(i) {
  var when = ''; try { when = new Date(i.ts).toLocaleDateString(); } catch (e) {}
  return el('div', { class: 'item idea' + (i.done ? ' done' : '') },
    el('input', { type: 'checkbox', checked: !!i.done, 'aria-label': 'Mark done', disabled: !S.ok || null, onchange: function (e) { save(i._id, { k: 'idea', done: e.target.checked }); } }),
    el('div', { class: 'txt', style: 'flex:1' }, el('p', { text: i.text }), el('small', { text: (i.tag || 'Other') + (when ? ' · ' + when : '') })),
    dangerBtn('Delete', function () { remove(i._id); }));
}
function exportBackup() {
  var out = {};
  S.docs.forEach(function (d, id) { var c = Object.assign({}, d); if (c.asset) delete c.asset; if (c.photo) delete c.photo; if (c.k === 'pic' && !c.href) return; out[id] = c; });
  var blob = new Blob([JSON.stringify({ app: 'monstiez-hub', version: 1, docs: out }, null, 1)], { type: 'application/json' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'monstiez-hub-backup.json';
  document.body.append(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
}
function importBackup(file) {
  file.text().then(function (txt) {
    var data = JSON.parse(txt);
    if (!data || data.app !== 'monstiez-hub' || !data.docs || typeof data.docs !== 'object') throw new Error('bad file');
    var ids = Object.keys(data.docs).filter(function (id) {
      var d = data.docs[id];
      return /^[A-Za-z0-9_-]{1,80}$/.test(id) && d && typeof d === 'object' && KINDS.indexOf(d.k) >= 0;
    });
    return Promise.all(ids.map(function (id) {
      var d = data.docs[id]; delete d.asset; delete d.photo;
      return save(id, d, true);
    })).then(function () { toast('Imported ' + ids.length + ' items.'); refreshCurrent(); });
  }).catch(function () { toast('That is not a Monstiez Hub backup file.'); });
}

/* ---------- router ---------- */
var VIEWS = { members: viewMembers, music: viewMusic, gallery: viewGallery, links: viewLinks, ideas: viewIdeas };
function show(id) {
  if (current.id === id) return;
  current = { id: id, refresh: null }; needsRefresh = false;
  view.replaceChildren();
  VIEWS[id]();
  if (current.refresh) current.refresh();
  [].forEach.call(document.querySelectorAll('#tabs a'), function (a) {
    if (a.dataset.tab === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}
function route() {
  var h = location.hash.replace('#', '');
  show(VIEWS[h] ? h : 'members');
}
(function buildTabs() {
  var nav = document.getElementById('tabs');
  TABS.forEach(function (t) {
    var a = el('a', { href: '#' + t.id, 'data-tab': t.id });
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[t.id] + '</svg>';
    a.append(el('span', { text: t.label }));
    a.addEventListener('click', function (e) { e.preventDefault(); if (location.hash !== '#' + t.id) location.hash = t.id; show(t.id); });
    nav.append(a);
  });
  window.addEventListener('hashchange', route);
})();

/* ---------- start ---------- */
openDB().then(function (db) { DB = db; return loadAll(); }).then(function (m) {
  S.docs = m; S.ok = true;
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
}).catch(function () {
  banner('Saving is not available in this browser (private mode can cause this). You can still read everything.');
}).then(route);

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}
})();

