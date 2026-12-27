/* 2027 graphics kit. Do not edit. The agent writes spec.json, and draw.js only for layout "custom". See AGENTS.md. */
var H = window.HK, esc = H.esc, K = Math.tan(12 * Math.PI / 180);
var FULL = new URLSearchParams(location.search).get('size') === '1920';
/* the slash: a box h px high has a slant of h x tan 12 degrees */
function cut(h) { return '--s:' + (h * K).toFixed(2) + 'px;'; }
/* a slanted box */
function box(x, y, w, h, css, inner) { return '<div class="sl" style="' + cut(h) + 'position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + css + '">' + (inner || '') + '</div>'; }
/* a number or a word in the middle of a space. Numbers are upright */
function mid(x, y, w, h, size, weight, colour, text) { return '<div class="num" style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;display:flex;align-items:center;justify-content:center;font-size:' + size + 'px;font-weight:' + weight + ';color:' + colour + '">' + text + '</div>'; }
/* a slanted label */
function label(x, y, w, h, size, text, align) { return '<div class="up sk" style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;line-height:' + h + 'px;font-size:' + size + 'px;font-weight:800;letter-spacing:.14em;text-align:' + (align || 'center') + '">' + esc(text) + '</div>'; }
/* first name, then last name. It shrinks to fit w */
function name(x, y, w, h, first, last, z) { return '<div class="fit" data-w="' + w + '" style="position:absolute;left:' + x + 'px;top:' + y + 'px;height:' + h + 'px;display:flex;align-items:center;gap:' + 16 * z + 'px;white-space:nowrap;transform-origin:0 50%"><span class="up" style="font-size:' + 29 * z + 'px;font-weight:600;color:#D3D7DD">' + esc(first) + '</span><span class="up sk" style="font-size:' + 46 * z + 'px;font-weight:800">' + esc(last) + '</span></div>'; }
/* the crest on its plate */
function plate(c, x, y, w, h) { return box(x, y, w, h, 'background:rgba(201,211,224,.42)') + box(x + 2, y + 2, w - 4, h - 4, 'background:linear-gradient(180deg,rgba(0,0,0,.30),rgba(0,0,0,0) 24%),radial-gradient(ellipse 55% 65% at 50% 42%,rgba(255,255,255,.11),rgba(255,255,255,0) 72%),' + c.tile + ';display:flex;align-items:center;justify-content:center', '<div class="scCrest"><img class="crest" src="' + H.crest(c) + '" alt="" style="height:' + Math.round(h * .74) + 'px;max-width:' + Math.round(w * .62) + 'px"></div>'); }
/* the player on the headshot background. With no photo it shows the jersey number, and with no number the crest */
function player(first, last, code, x, y, w, h) {
  var p = H.people.filter(function (q) { return q.first === first && q.last === last; })[0], f = p && p.images && p.images.l3, r = (p && H.role(p, code)) || {}, face = h * .65, z = face / 49;
  var o = '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px">' + box(0, 0, w, h, 'background:radial-gradient(' + 48 * z + 'px ' + 38 * z + 'px at 50% 26%,rgba(255,255,255,.238) 0%,rgba(255,255,255,.155) 25%,rgba(255,255,255,.084) 50%,rgba(255,255,255,.03) 75%,rgba(255,255,255,0) 100%),linear-gradient(180deg,#16191E,#0A0B0D)');
  if (!f) return o + (r.number ? mid(0, 0, w, h, Math.round(h * .46), 900, '#fff', '#' + esc(r.number)) : '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><img src="' + H.crest(H.by[code]) + '" alt="" style="max-height:' + h * .7 + 'px;max-width:' + w * .6 + 'px"></div>') + '</div>';
  var k = Math.max(face / 126, h * 1.1 / (f.height - (f.top || 0))), ov = Math.round(h * .26), e = ov * K;
  return o + '<div style="' + cut(h) + 'position:absolute;inset:0;clip-path:polygon(calc(var(--s) + ' + (e - 14) + 'px) -' + ov + 'px,calc(100% + ' + (e + 14) + 'px) -' + ov + 'px,calc(100% + 6px) 0,calc(100% - var(--s)) 100%,0 100%,calc(var(--s) - 6px) 0)"><img src="' + H.pwRoot + f.file + '" alt="" style="position:absolute;left:' + (w - f.width * k) / 2 + 'px;top:' + (h - f.height * k) + 'px;width:' + f.width * k + 'px;height:' + f.height * k + 'px;max-width:none"></div></div>';
}
/* the background and the head: mark, tab and title. who is NZIHL, NZWIHL or a club code */
function head(who, title, tab) {
  var c = H.by[who], lg = H.leagues[who], back = '<div class="bg"></div>', mark = '', chip = '', right = '';
  if (c) {
    back = '<div style="position:absolute;inset:0;z-index:-1;background:' + (c.field || 'radial-gradient(1300px 900px at 38% 58%,color-mix(in srgb,' + c.panel + ' 78%,' + c.bar + ') 0%,' + c.panel + ' 60%,color-mix(in srgb,' + c.panel + ' 70%,#000) 100%)') + '"></div>';
    if (c.relief) back += '<img src="' + H.root + 'assets/graphics/watermark/' + c.slug + '.png" alt="" style="position:absolute;z-index:-1;left:' + c.relief.l + 'px;top:' + c.relief.t + 'px;width:' + c.relief.w + 'px;height:' + c.relief.h + 'px;transform:rotate(12deg);opacity:' + c.relief.op + '">';
    mark = 'background:' + (c.light ? c.tile : 'rgba(0,0,0,.28)'); chip = 'background:' + c.acc + ';color:' + c.onAcc; right = '<div class="rt"><div class="sub up" style="color:#fff">' + esc(c.name) + '</div></div>';
  }
  return back + '<div class="hd"><div class="mk slr" style="' + cut(120) + mark + '"><img ' + (c ? 'class="crest" ' : '') + 'src="' + H.crest(c || lg) + '" alt=""></div><div class="tt"><span class="tab sl" style="' + cut(36) + chip + '">' + esc(tab) + '</span><h1 class="fit" data-w="' + (c ? 900 : 1340) + '">' + esc(title) + '</h1></div>' + right + '</div>';
}


var TOP = 308, END = 972, LEFT = 80, RIGHT = 1760;
function rowColour(who) { var c = H.by[who]; return c ? (c.row || c.bar) + 'E2' : '#232932'; }
function strip(left, cols) { return box(80, 244, 1680, 44, 'background:rgba(0,0,0,.40)') + label(110, 244, 600, 44, 20, left, 'left') + cols.map(function (c) { return label(c[1], 244, c[2], 44, 18, c[0]); }).join(''); }
function keyBlock(x, y, w, h, size, v) { return box(x, y, w, h, 'background:#fff', mid(0, 0, w, h, size, 900, '#0B0D11', v)); }
/* one line of upright or slanted text that shrinks to fit w. align: left, center, right */
function text(x, y, w, size, weight, colour, t, slant, align) { return '<div style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;display:flex;justify-content:' + ({ center: 'center', right: 'flex-end' }[align] || 'flex-start') + '"><span class="fit up' + (slant ? ' sk' : '') + '" data-w="' + w + '" data-size="' + size + '" style="white-space:nowrap;line-height:1.1;font-size:' + size + 'px;font-weight:' + weight + ';color:' + colour + '">' + esc(t) + '</span></div>'; }

var LAYOUT = {
  list: function (g) {
    var n = g.rows.length, big = n <= 7, h = big ? 76 : 54, step = big ? (FULL ? 102 : 98) : (FULL ? 70.4 : 67.4), z = big ? 1 : .8, cols = g.columns || [], x0 = 1490 - cols.length * 130;
    var o = strip(g.left || '', cols.map(function (t, i) { return [t, x0 + i * 130, 110]; }).concat([[g.key, 1562, 190]]));
    g.rows.forEach(function (r, i) {
      var y = Math.round(TOP + i * step), x = big ? 330 : 300, c = H.by[r.club];
      o += box(80, y, 1680, h, 'background:' + rowColour(g.frame)) + mid(104, y, 60, h, big ? 34 : 29, 800, '#fff', r.rank);
      if (c) o += plate(c, 176, y, big ? 136 : 112, h); else x = 196;
      if (g.photo && r.last) { o += player(r.first, r.last, r.club, big ? 304 : 285, y, big ? 106 : 84, h); x = big ? 426 : 385; }
      if (r.tied) o += name(x, y, x0 - x - 20, h, '', r.tied.length > 3 ? r.tied.length + ' tied' : r.tied.join(' / '), z);
      else o += r.last ? name(x, y, x0 - x - 20, h, r.first, r.last, z) : name(x, y, x0 - x - 20, h, c.city, c.nick, z);
      (r.cols || []).forEach(function (v, j) { o += mid(x0 + j * 130, y, 110, h, big ? 40 : 34, cols[j] === 'GP' ? 500 : 800, '#fff', v); });
      o += keyBlock(1560, y, 200, h, big ? 50 : 42, r.key);
    });
    return o;
  },
  number: function (g) {
    var c = H.by[g.player ? g.player.club : g.frame], t = g.tiles || [], w = (1680 - (t.length - 1) * 30) / Math.max(t.length, 1), o = '';
    o += '<div style="position:absolute;left:80px;top:270px;width:' + (g.player ? 960 : 1680) + 'px;height:400px;display:flex;align-items:center"><span class="fit num" data-w="' + (g.player ? 960 : 1680) + '" data-size="400" style="font-size:400px;line-height:1;font-weight:900;white-space:nowrap">' + esc(g.number) + '</span></div>';
    o += text(110, 690, g.player ? 940 : 1600, 44, 800, H.by[g.frame] && H.by[g.frame].acc !== '#FFFFFF' && H.by[g.frame].code !== 'DUN' && H.by[g.frame].code !== 'DTW' ? H.by[g.frame].acc : '#fff', g.caption, true);
    if (g.player) o += player(g.player.first, g.player.last, g.player.club, 1230, 290, 450, 424) + box(1160, 714, 600, 88, 'background:' + c.bar) + name(1204, 714, 510, 88, g.player.first, g.player.last, 1);
    t.forEach(function (q, i) { var x = 80 + i * (w + 30); o += box(x, 834, w, 138, 'background:rgba(0,0,0,.34)') + mid(x, 848, w, 72, 62, 800, '#fff', q[1]) + '<div class="up" style="position:absolute;left:' + x + 'px;top:924px;width:' + w + 'px;text-align:center;font-size:20px;font-weight:700;letter-spacing:.1em;color:#C9CED6">' + esc(q[0]) + '</div>'; });
    return o;
  },
  versus: function (g) {
    var n = g.stats.length, step = Math.min(71, 426 / n), h = Math.round(step - 12), o = '';
    [[g.home, 80, 1], [g.away, 1160, 0]].forEach(function (s) {
      var p = s[0], x = s[1], c = H.by[p.club], home = s[2];
      o += box(x, 262, 600, 264, 'background:' + (c.row || c.bar));
      if (p.last) o += player(p.first, p.last, p.club, home ? x + 60 : x + 300, 276, 250, 250);
      var tx = home ? x + (p.last ? 316 : 120) : x + 56, tw = p.last ? 226 : 420;
      o += text(tx, 300, tw, 26, 600, '#fff', p.last ? p.first : c.city) + text(tx - 6, 334, tw, 46, 800, '#fff', p.last || c.nick, true) + '<img class="crest" src="' + H.crest(c) + '" alt="" style="position:absolute;left:' + (tx - 14) + 'px;top:408px;height:94px;max-width:150px">';
    });
    o += '<div class="up sk" style="position:absolute;left:760px;top:352px;width:320px;text-align:center;font-size:72px;font-weight:800;color:#B8BEC8">vs</div>';
    g.stats.forEach(function (q, i) {
      var y = Math.round(546 + i * step), low = q[3] === 'low', a = parseFloat(q[1]), b = parseFloat(q[2]), win = q[3] === 'none' || a === b ? 0 : (a > b) !== low ? 1 : 2;
      o += box(80, y, 1680, h, 'background:#232932') + '<div class="up" style="position:absolute;left:720px;top:' + y + 'px;width:400px;height:' + h + 'px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;letter-spacing:.1em;color:#B8BEC8">' + esc(q[0]) + '</div>';
      [[440, 1], [1160, 2]].forEach(function (s) { o += win === s[1] ? keyBlock(s[0], y, 240, h, 40, q[s[1]]) : mid(s[0], y, 240, h, 40, 800, '#fff', q[s[1]]); });
    });
    return o;
  }
};

/* the frame is always drawn here, also for a custom layout. The tab comes from seasons and scope, so the label is never missing */
var SCOPE = { regular: 'Regular season', playoff: 'Playoffs', both: 'Regular season + playoffs', exhibition: 'Exhibition' };
function render(g) {
  var W = FULL ? 1920 : 1840, T = FULL ? 1080 : 1000, st = document.createElement('div');
  st.className = 'stage' + (FULL ? '' : ' r');
  st.style.cssText = 'left:0;top:0;width:' + W + 'px;height:' + T + 'px';
  var tab = [g.seasons, SCOPE[g.scope], g.qualifier].filter(Boolean).join(' \u00b7 ');
  st.innerHTML = '<div class="g' + (FULL ? ' full' : '') + '" style="transform:scale(' + W / 1840 + ')">' + head(g.frame, g.title, tab) + (g.layout === 'custom' ? window.draw(g) : LAYOUT[g.layout](g)) + '</div>';
  document.body.appendChild(st);
  document.fonts.ready.then(function () {
    st.querySelectorAll('.fit').forEach(function (e) {
      var w = +e.dataset.w, now = e.scrollWidth || e.getBoundingClientRect().width; e.dataset.fit = '1'; if (now <= w) return;
      e.dataset.fit = (w / now).toFixed(2);
      if (e.tagName === 'H1') e.style.fontSize = 96 * w / now + 'px'; else if (e.dataset.size) e.style.fontSize = e.dataset.size * w / now + 'px'; else e.style.transform = 'scale(' + w / now + ')';
    });
    return Promise.all([].map.call(document.images, function (i) { return i.decode().catch(function () { }); }));
  }).then(function () { document.body.setAttribute('data-ready', '1'); });
}

/* what make.py asks the page after it is drawn: every line of text with its place, font and colour */
function audit() {
  var g = document.querySelector('.g'), k = g.getBoundingClientRect().width / 1840, out = [], w = document.createTreeWalker(g, NodeFilter.SHOW_TEXT), n;
  while ((n = w.nextNode())) {
    if (!n.nodeValue.trim()) continue;
    var r = document.createRange(); r.selectNodeContents(n); var b = r.getBoundingClientRect(), e = n.parentElement, c = getComputedStyle(e), sk = !!e.closest('.sk,h1'), f = e.closest('.fit'), sc = f && f.style.transform ? +f.dataset.fit : 1;
    out.push({ t: n.nodeValue.trim(), x: b.left / k, y: b.top / k, w: b.width / k, h: b.height / k, font: c.fontFamily, size: parseFloat(c.fontSize) * sc, weight: c.fontWeight, colour: c.color, slant: sk, head: !!e.closest('.hd'), fit: f ? +f.dataset.fit : 1, lines: r.getClientRects().length });
  }
  return { text: out, missing: [].filter.call(document.images, function (i) { return !i.naturalWidth; }).map(function (i) { return i.src; }), font: document.fonts.check('800 40px CC') };
}
/* the roster facts that make.py needs */
function roster() { return H.people.map(function (p) { return { n: p.first + ' ' + p.last, t: p.roles.map(function (r) { return r.team; }), img: !!(p.images && p.images.l3) }; }); }
