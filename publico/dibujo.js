(function () {
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const NS = 'http://www.w3.org/2000/svg';
const texto = (x, y, t, c, a) => `<text x="${x}" y="${y}" class="${c}"${a ? ` text-anchor="${a}"` : ''}>${esc(t)}</text>`;

function N(id, x, y, o = {}) {
  const r = o.r || 28, t = o.t === undefined ? id : o.t, m = Math.max(r + 4, String(o.tag || '').length * 5);
  return { k: 'n:' + (o.k || id), x, y, r, capa: 2, caja: [x - m, y - r - (o.tag ? 28 : 4), x + m, y + r + (o.sub ? 28 : 4)],
    h: `<g class="d-n ${o.e ? 'd-' + o.e : ''}"><circle r="${r}"/>${o.doble ? `<circle class="d-aro" r="${r - 6}"/>` : ''}${texto(0, 1, t, String(t).length > 3 ? 'd-tx d-chico' : 'd-tx')}</g>` + (o.tag ? texto(0, -r - 14, o.tag, 'd-tag ' + (o.mal ? 'd-tmal' : '')) : '') + (o.sub ? texto(0, r + 17, o.sub, 'd-tag') : '') };
}
function R(id, x, y, w, hh, t, o = {}) {
  return { k: 'r:' + id, x, y, capa: 2, caja: [x - w / 2 - 4, y - hh / 2 - (o.tag ? 30 : 4), x + w / 2 + 4, y + hh / 2 + (o.sub ? 30 : 4)], rw: w / 2, rh: hh / 2,
    h: `<g class="d-n ${o.e ? 'd-' + o.e : ''}"><rect x="${-w / 2}" y="${-hh / 2}" width="${w}" height="${hh}" rx="${o.rx || 10}"/>${t === '' || t == null ? '' : texto(0, 1, t, (o.mono ? 'd-mono ' : '') + (String(t).length * 13 > w ? 'd-tx d-chico' : 'd-tx'))}</g>` + (o.tag ? texto(0, -hh / 2 - 15, o.tag, 'd-tag') : '') + (o.sub ? texto(0, hh / 2 + 18, o.sub, 'd-tag ' + (o.mal ? 'd-tmal' : '')) : '') };
}
function T(x, y, t, c = '', a = 'middle') {
  const an = String(t).length * (c.includes('grande') ? 19 : 10.5), x0 = a === 'middle' ? x - an / 2 : a === 'end' ? x - an : x;
  return { k: 't:' + t, x, y, capa: 3, caja: [x0, y - 18, x0 + an, y + 18], h: texto(0, 0, t, 'd-txt ' + c.split(' ').filter(Boolean).map((z) => 'd-' + z).join(' '), a) };
}
function L(x1, y1, x2, y2, o = {}) {
  const q = o.q || 0, dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1;
  const mx = (x1 + x2) / 2 - (dy / l) * q, my = (y1 + y2) / 2 + (dx / l) * q;
  let pts = `M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`;
  let punta = '';
  if (o.d) {
    const a = Math.atan2(y2 - my, x2 - mx), p = (g) => `${(x2 - 13 * Math.cos(a + g)).toFixed(1)} ${(y2 - 13 * Math.sin(a + g)).toFixed(1)}`;
    punta = `<path class="d-punta" d="M${x2} ${y2}L${p(0.48)}L${p(-0.48)}Z"/>`;
  }
  const cx = (x1 + x2) / 4 + mx / 2, cy = (y1 + y2) / 4 + my / 2;
  return { k: 'l:' + (o.k || [x1, y1, x2, y2].map(Math.round).join()), x: 0, y: 0, capa: 1, caja: [Math.min(x1, x2, mx), Math.min(y1, y2, my), Math.max(x1, x2, mx), Math.max(y1, y2, my)],
    h: `<g class="d-l ${o.e ? 'd-l' + o.e : ''}"><path d="${pts}"/>${punta}${o.p ? `<rect x="${cx - 17}" y="${cy - 15}" width="34" height="30" rx="9"/>${texto(cx, cy + 1, o.p, 'd-peso')}` : ''}</g>` };
}
function une(a, b, o = {}) {
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, ra = (a.r || 28) + 1, rb = (b.r || 28) + (o.d ? 5 : 1);
  return L(a.x + (dx / l) * ra, a.y + (dy / l) * ra, b.x - (dx / l) * rb, b.y - (dy / l) * rb, Object.assign({ k: a.k + b.k }, o));
}
function arbol(raiz, o = {}) {
  const nodos = [], lin = [], e = o.e || {}, tag = o.tag || {}, mal = o.mal || [];
  let col = 0, prof = 0;
  const pon = (t, p) => {
    if (t == null) return null;
    const [v, i, d] = Array.isArray(t) ? t : [t];
    prof = Math.max(prof, p);
    const a = pon(i, p + 1), n = { v, c: col++, p }, b = pon(d, p + 1);
    nodos.push(n); if (a) lin.push([n, a]); if (b) lin.push([n, b]);
    return n;
  };
  pon(raiz, 0);
  const dx = o.dx || Math.min(78, 660 / Math.max(1, col - 1)), dy = o.dy || 82, x0 = (o.x == null ? 400 : o.x) - ((col - 1) * dx) / 2, y0 = o.y == null ? 60 : o.y;
  nodos.forEach((n) => { n.d = N(n.v, x0 + n.c * dx, y0 + n.p * dy, { e: e[n.v] || o.todo, tag: tag[n.v], mal: mal.includes(n.v), r: o.r, k: (o.k || '') + n.v }); });
  return [...lin.map(([a, b]) => une(a.d, b.d, { e: (o.l || []).includes(a.v + '-' + b.v) ? 'a' : e[b.v] === 'f' ? 'f' : '' })), ...nodos.map((n) => n.d)];
}
function fila(vals, o = {}) {
  const w = o.w || 78, x0 = (o.x == null ? 400 : o.x) - ((vals.length - 1) * w) / 2, e = o.e || {};
  return vals.map((v, i) => R((o.k || 'c') + i, x0 + i * w, o.y || 200, w - 8, o.h || 66, v, { e: e[i] || (v === '' ? 'h' : ''), sub: o.idx === false ? '' : (o.sub || {})[i] || String(i), tag: (o.tag || {})[i], rx: o.rx }));
}
function grafo(pos, arcos, o = {}) {
  const n = {}, e = o.n || {}, ea = o.a || {}, tag = o.tag || {};
  for (const v in pos) n[v] = N(v, pos[v][0], pos[v][1], { e: e[v] || o.todo, tag: tag[v], r: o.r, sub: (o.sub || {})[v] });
  const ls = arcos.split(' ').filter(Boolean).map((s) => { const m = /^(\w)(\w)(\d*)$/.exec(s); return une(n[m[1]], n[m[2]], { d: o.dir, p: o.pesos === false ? '' : m[3], e: ea[m[1] + m[2]] || o.todas, q: (o.q || {})[m[1] + m[2]] }); });
  return [...ls, ...Object.values(n)];
}
function casa(id, x, y, o = {}) {
  return { k: 'h:' + id, x, y, r: 36, capa: 2, caja: [x - 40, y - 46, x + 40, y + 40 + (o.sub ? 20 : 0)], h: `<g class="d-n ${o.e ? 'd-' + o.e : ''}"><path d="M-36 -4L0 -40L36 -4M-28 -10V32H28V-10"/><rect x="-8" y="8" width="16" height="24" rx="3" class="d-puerta"/></g>` + (o.sub ? texto(0, 50, o.sub, 'd-tag') : '') };
}
function persona(id, x, y, o = {}) {
  return { k: 'p:' + id, x, y, r: 34, capa: 2, caja: [x - 30, y - 50 - (o.tag ? 26 : 0), x + 30, y + 38 + (o.sub ? 24 : 0)], h: `<g class="d-n ${o.e ? 'd-' + o.e : ''}"><circle cy="-26" r="16"/><path d="M-26 34V18A26 20 0 0 1 26 18V34Z"/></g>` + (o.tag ? texto(0, -60, o.tag, 'd-tag') : '') + (o.sub ? texto(0, 54, o.sub, 'd-tag') : '') };
}
const burbuja = (x, y, t, o = {}) => { const w = String(t).length * 11 + 34; return R('b' + t, x, y, w, 46, t, { e: o.e || 's', rx: 23 }); };

const plano = (d) => d.flat(9).filter(Boolean);
function caja(listas, justo) {
  let a = [1e9, 1e9, -1e9, -1e9];
  listas.forEach((d) => plano(d).forEach((i) => { a = [Math.min(a[0], i.caja[0]), Math.min(a[1], i.caja[1]), Math.max(a[2], i.caja[2]), Math.max(a[3], i.caja[3])]; }));
  const m = 16; let w = a[2] - a[0] + m * 2, h = a[3] - a[1] + m * 2, x = a[0] - m, y = a[1] - m;
  if (!justo && w < 420) { x -= (420 - w) / 2; w = 420; }
  if (!justo && h < 190) { y -= (190 - h) / 2; h = 190; }
  return [x, y, w, h];
}
function pintar(svg, d) {
  const viejos = new Map([...svg.children].map((g) => [g.dataset.k, g])), usados = new Set();
  plano(d).sort((a, b) => a.capa - b.capa).forEach((i) => {
    let k = i.k; while (usados.has(k)) k += "'"; usados.add(k);
    let g = viejos.get(k);
    if (!g) { g = document.createElementNS(NS, 'g'); g.dataset.k = k; g.classList.add('d-nace'); g.style.transform = `translate(${i.x}px,${i.y}px)`; }
    else g.classList.remove('d-nace');
    if (g.dataset.h !== i.h) { g.innerHTML = i.h; g.dataset.h = i.h; }
    if (g.parentNode !== svg || svg.lastElementChild !== g) svg.append(g);
    g.getBoundingClientRect();
    g.style.transform = `translate(${i.x}px,${i.y}px)`;
  });
  viejos.forEach((g, k) => { if (!usados.has(k)) g.remove(); });
}
function lienzo(listas, nombre, justo) {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', caja(listas, justo).map(Math.round).join(' '));
  s.setAttribute('class', 'dibujo');
  if (nombre) { s.setAttribute('role', 'img'); s.setAttribute('aria-label', nombre); } else s.setAttribute('aria-hidden', 'true');
  return s;
}
function quieto(d) { const s = lienzo([d], '', true); pintar(s, d); s.classList.add('quieto'); return s; }

window.D = { N, R, T, L, une, arbol, fila, grafo, casa, persona, burbuja, lienzo, pintar, quieto, plano };
})();
