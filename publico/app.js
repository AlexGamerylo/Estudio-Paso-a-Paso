(function () {
const $ = (s) => document.querySelector(s);
const L = window.LECCIONES, EJ = window.EJ, U = window.UNIDADES, ESP = window.ESPERADO || {};
const NIVELES = [['huecos', 'Con huecos'], ['firma', 'Solo la firma'], ['memoria', 'De memoria']];
let P = { hechos: {}, niveles: {}, codigos: {}, donde: null };
const FAMILIA = ['ciruela', 'jade', 'jade', 'jade', 'ciruela', 'ocre', 'ocre', 'bermellon', 'bermellon'];
let lec = -1, paso = 0, abierta = -1, desdeAtras = false, avanzarParte = null, volverParte = null, editor = null, vista = 0, guardando = null;

const el = (tag, at, ...hijos) => {
  const e = document.createElement(tag);
  for (const k in at || {}) {
    if (k === 'html') e.innerHTML = at[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), at[k]);
    else if (at[k] !== false && at[k] != null) e.setAttribute(k, at[k] === true ? '' : at[k]);
  }
  e.append(...hijos.filter((h) => h != null));
  return e;
};
const api = async (ruta, datos) => {
  const r = await fetch('/api/' + ruta, datos ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) } : undefined);
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || 'Error');
  return j;
};
const guardar = () => {
  clearTimeout(guardando);
  guardando = setTimeout(() => api('progreso', P).catch(() => {}), 400);
};
const clave = (l, i) => l.id + ':' + i;
const total = L.reduce((s, l) => s + l.pasos.length, 0);
const hechosDe = (l) => l.pasos.filter((_, i) => P.hechos[clave(l, i)]).length;

function avance() {
  const n = L.reduce((s, l) => s + hechosDe(l), 0);
  const p = Math.round((n / total) * 100);
  $('#porciento').textContent = p + '%';
  const d = $('#donde'); d.replaceChildren(); $('#barra').hidden = lec < 0; $('#inicio').textContent = lec < 0 ? 'Estructura de Datos' : 'Ver recorrido';
  if (lec >= 0) L[lec].pasos.forEach((_, i) => d.append(el('i', { class: i === paso ? 'aqui' : P.hechos[clave(L[lec], i)] ? 'hecho' : null })));
  return p;
}
function completar() {
  P.hechos[clave(L[lec], paso)] = true;
  guardar(); avance();
}
const de = (u) => L.filter((l) => l.u === u);
const parteDe = (u) => { const ls = de(u); return Math.round((ls.reduce((s, l) => s + hechosDe(l), 0) / ls.reduce((s, l) => s + l.pasos.length, 0)) * 100); };
function miniatura(l) {
  for (let i = 0; i < l.pasos.length; i++) {
    const k = clave(l, i);
    if (LAMINAS[k]) return LAMINAS[k][0].d;
    if (DIB_CODIGO[k]) return DIB_CODIGO[k][0];
  }
  return MINI[l.u];
}
const TIPO = { texto: 'Teoría con dibujos', visual: 'Animación', codigo: 'Código explicado', replica: 'Escribes tú', reto: 'Reto', quiz: 'Pregunta' };
const tituloPaso = (pa) => (pa.k === 'replica' || pa.k === 'reto' ? `${pa.t}: ${EJ[pa.ej].t.replace(/^Reto: /, '')}` : pa.t);
const acabada = (l) => hechosDe(l) === l.pasos.length;
function pendiente() {
  let i = P.donde ? L.findIndex((l) => l.id === P.donde.l) : -1;
  if (i < 0) return { l: 0, p: -1, nuevo: true };
  if (P.donde.p >= L[i].pasos.length && i < L.length - 1) return { l: i + 1, p: -1 };
  return { l: i, p: Math.min(P.donde.p, L[i].pasos.length) };
}
async function desdeCero() {
  if (!confirm('¿Empezar de 0? Se borra tu avance y el código que escribiste.')) return;
  clearTimeout(guardando);
  const limpio = { hechos: {}, niveles: {}, codigos: {}, donde: null };
  try { await api('progreso', limpio); } catch (e) { alert('No se pudo reiniciar. Revisa que siga abierta la ventana de iniciar.cmd.'); return; }
  P = limpio; abierta = -1; portada();
}
function portada() {
  lec = -1; editor = null; avanzarParte = volverParte = null; vista++;
  avance();
  const va = pendiente(), listas = L.filter(acabada).length, fin = listas === L.length;
  $('#pie').hidden = true;
  if (abierta < 0) abierta = L[va.l].u;
  document.body.dataset.f = FAMILIA[L[va.l].u];
  const m = $('#principal');
  const unidades = el('ol', { class: 'unidades' }), lecciones = el('section', { class: 'lecciones', 'aria-live': 'polite' });
  function abrir(u) {
    abierta = u;
    unidades.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-pressed', String(k === u)));
    lecciones.dataset.f = FAMILIA[u];
    const rejilla = el('div', { class: 'rejilla' }), ls = de(u), n0 = L.indexOf(ls[0]) + 1;
    ls.forEach((l) => {
      const j = L.indexOf(l), n = hechosDe(l), lista = acabada(l), aqui = j === va.l && !fin, mini = el('span', { class: 'mini' });
      mini.append(D.quieto(miniatura(l)));
      rejilla.append(el('button', { class: aqui ? 'aqui' : lista ? 'lista' : null, onclick: () => ir(j, aqui ? va.p : -1) }, mini,
        el('b', {}, `${j + 1}. ${l.t}`), el('small', {}, (aqui ? (va.nuevo ? 'Empieza aquí. ' : 'Vas aquí. ') : '') + (lista ? 'Terminada' : n ? `${n} de ${l.pasos.length} pasos` : `${l.pasos.length} pasos`))));
    });
    lecciones.replaceChildren(el('h2', {}, `Tema ${u + 1} de ${U.length}: ${U[u]}`), el('p', { class: 'suave' }, ls.length === 1 ? `Lección ${n0}` : `Lecciones ${n0} a ${n0 + ls.length - 1}, en orden`),
      rejilla, u < U.length - 1 ? el('div', { class: 'fila' }, el('button', { onclick: () => { abrir(u + 1); lecciones.querySelector('button').focus({ preventScroll: true }); } }, `Ver el tema ${u + 2}: ${U[u + 1]}`)) : '');
  }
  unidades.append(el('li', { class: 'punta pasado' }, el('span', { class: 'aro' }, 'Inicio')));
  U.forEach((u, k) => {
    const pu = parteDe(k), dib = el('span');
    dib.append(D.quieto(MINI[k]));
    unidades.append(el('li', { 'data-f': FAMILIA[k], class: k === 0 || parteDe(k - 1) === 100 ? 'pasado' : null }, el('button', { onclick: () => abrir(k) }, el('span', { class: 'aro', style: `--p:${pu}%` }, dib), el('span', { class: 'nombre' }, `${k + 1}. ${u}`, el('small', {}, pu === 100 ? 'Terminado' : pu + '%'), k === L[va.l].u && !fin ? el('em', {}, va.nuevo ? 'Empieza aquí' : 'Vas aquí') : null))));
  });
  unidades.append(el('li', { class: 'punta' + (fin ? ' pasado meta' : '') }, el('span', { class: 'aro' }, 'Final')));
  const l = L[va.l];
  m.replaceChildren(el('div', { class: 'hoja ancha' },
    el('div', { class: 'saludo' },
      el('div', {}, el('h1', {}, fin ? 'Terminaste todo el Parcial 2' : va.nuevo ? 'Empieza por la lección 1' : 'Sigue donde te quedaste'),
        el('p', {}, fin ? 'Puedes repasar cualquier lección.' : `Lección ${va.l + 1} de ${L.length}: ${l.t}. Llevas ${listas} ${listas === 1 ? 'terminada' : 'terminadas'}.`)),
      el('button', { class: 'fuerte', onclick: () => (fin ? ir(0, -1) : ir(va.l, va.p)) }, fin ? 'Repasar desde el inicio' : va.nuevo ? 'Empezar' : 'Continuar')),
    unidades, lecciones,
    el('p', { class: 'enlaces', html: 'Más animaciones: <a href="https://avlvisualizer.com/" target="_blank" rel="noopener">AVL Visualizer</a> (el que usó la profe), <a href="https://www.cs.usfca.edu/~galles/visualization/Algorithms.html" target="_blank" rel="noopener">Data Structure Visualizations</a> y <a href="https://visualgo.net/" target="_blank" rel="noopener">VisuAlgo</a>.' }),
    va.nuevo ? null : el('button', { class: 'cero', onclick: desdeCero }, 'Empezar de 0')));
  abrir(abierta);
  m.scrollTop = 0;
}

function contar(i, n, nombre) {
  const l = L[lec], ultimo = paso === l.pasos.length - 1 && i === n - 1;
  $('#paso').replaceChildren(el('b', {}, `Paso ${paso + 1} de ${l.pasos.length}`), n > 1 ? el('small', {}, `${nombre} ${i + 1} de ${n}`) : '');
  $('#seguir').textContent = ultimo ? 'Terminar lección' : 'Siguiente';
  const b = $('#donde .aqui');
  if (b) b.style.setProperty('--p', `${((i + 1) / n) * 100}%`);
}
function ir(l, p) {
  lec = l; paso = p; avanzarParte = volverParte = null; editor = null; vista++;
  const le = L[l], pa = le.pasos[p];
  P.donde = { l: le.id, p };
  guardar(); avance();
  abierta = le.u; document.body.dataset.f = FAMILIA[le.u];
  $('#pie').hidden = false;
  const m = $('#principal');
  if (!pa) {
    const hoja = el('div', { class: 'hoja tope' });
    m.replaceChildren(hoja);
    (p < 0 ? pInicio : pFinal)(hoja, le);
  } else {
    const ancha = ['codigo', 'replica', 'reto'].includes(pa.k);
    const hoja = el('div', { class: 'hoja' + (ancha ? ' ancha' : '') + ' ' + pa.k }, el('p', { class: 'leccion' }, `Lección ${l + 1}: ${le.t}`), el('h1', {}, tituloPaso(pa)));
    m.replaceChildren(hoja);
    contar(0, 1);
    ({ texto: pTexto, visual: pVisual, codigo: pCodigo, replica: pEditor, reto: pEditor, quiz: pQuiz })[pa.k](hoja, pa);
  }
  desdeAtras = false;
  m.scrollTop = 0;
  m.focus({ preventScroll: true });
}
function pInicio(h, le) {
  $('#paso').replaceChildren(el('b', {}, 'Inicio'), el('small', {}, `${le.pasos.length} pasos`));
  $('#seguir').textContent = 'Empezar lección';
  const e = escenario([miniatura(le)], 'Dibujo de la lección');
  e.pintar(miniatura(le));
  h.append(el('p', { class: 'leccion' }, `Inicio de la lección ${lec + 1} de ${L.length}`), el('h1', {}, le.t), el('div', { class: 'dos' }, e.c, listaPasos(le, le.pasos.map((_, i) => i))));
}
function listaPasos(le, cuales) {
  const ol = el('ol', { class: 'pasos' });
  cuales.forEach((i) => {
    const pa = le.pasos[i], ya = P.hechos[clave(le, i)], yo = lec;
    ol.append(el('li', {}, el('button', { class: ya ? 'ya' : null, onclick: () => ir(yo, i) }, el('i', { 'aria-hidden': 'true' }, String(i + 1)), el('span', {}, tituloPaso(pa), el('small', {}, TIPO[pa.k] + (ya ? ', hecho' : ''))))));
  });
  return ol;
}
function pFinal(h, le) {
  const ultima = lec === L.length - 1, faltan = le.pasos.map((_, i) => i).filter((i) => !P.hechos[clave(le, i)]);
  const restan = L.filter((l) => !acabada(l)).length;
  $('#paso').replaceChildren(el('b', {}, 'Final'), el('small', {}, `Lección ${lec + 1} de ${L.length}`));
  $('#seguir').textContent = ultima ? 'Ir al recorrido' : `Ir a la lección ${lec + 2}`;
  h.append(el('p', { class: 'leccion' }, `Final de la lección ${lec + 1} de ${L.length}`),
    el('div', { class: faltan.length ? 'cierre' : 'cierre logro' }, faltan.length ? null : el('span', { class: 'sello', 'aria-hidden': 'true' }, 'Lista'),
      el('div', {}, el('h1', {}, faltan.length ? `Llegaste al final de: ${le.t}` : `Terminaste: ${le.t}`), el('p', {}, faltan.length ? (faltan.length === 1 ? 'Te saltaste 1 paso. Puedes hacerlo ahora o seguir.' : `Te saltaste ${faltan.length} pasos. Puedes hacerlos ahora o seguir.`) : `Hiciste los ${le.pasos.length} pasos.`))));
  if (faltan.length) h.append(listaPasos(le, faltan));
  if (ultima) {
    h.append(el('h2', {}, 'Este es el final del Parcial 2'), el('p', {}, restan ? `Te ${restan === 1 ? 'queda 1 lección' : `quedan ${restan} lecciones`} por completar. Mira cuál falta en el recorrido.` : 'Completaste todas las lecciones.'));
    return;
  }
  const sig = L[lec + 1], mini = el('span', { class: 'mini' });
  mini.append(D.quieto(miniatura(sig)));
  h.append(el('h2', {}, 'Lo que sigue'), el('div', { class: 'sigue', 'data-f': FAMILIA[sig.u] }, mini, el('div', {}, el('b', {}, `Lección ${lec + 2}: ${sig.t}`), el('small', {}, (sig.u !== le.u ? `Empieza el tema ${sig.u + 1}: ${U[sig.u]}. ` : '') + `${sig.pasos.length} pasos`))),
    el('div', { class: 'fila' }, el('button', { onclick: portada }, 'Volver al recorrido')));
}
function escenario(listas, nombre) {
  const c = el('div', { class: 'escena' }), s = D.lienzo(listas, nombre);
  c.append(s);
  return { c, pintar: (d, n) => { D.pintar(s, d); if (n) s.setAttribute('aria-label', n); } };
}
function pTexto(h, p) {
  const ls = LAMINAS[clave(L[lec], paso)];
  if (!ls) { h.append(el('div', { html: p.h })); return; }
  const e = escenario(ls.map((x) => x.d), 'Dibujo');
  const teoria = TEORIA[clave(L[lec], paso)] || [], explica = el('p', { class: 'explica', 'aria-live': 'polite' });
  const dice = el('p', { class: 'dice', 'aria-live': 'polite' }), puntos = el('div', { class: 'puntos' });
  h.append(e.c, dice, explica, puntos, el('details', {}, el('summary', {}, 'Ver el resumen del paso'), el('div', { html: p.h })));
  let i = desdeAtras ? ls.length - 1 : 0;
  ls.forEach((_, k) => puntos.append(el('button', { 'aria-label': `Lámina ${k + 1} de ${ls.length}`, onclick: () => ver(k) })));
  function ver(k) {
    i = k; dice.innerHTML = ls[k].c; explica.innerHTML = teoria[k] || '';
    e.pintar(ls[k].d, dice.textContent);
    [...puntos.children].forEach((b, j) => (j === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    contar(k, ls.length, 'Lámina');
  }
  ver(i);
  avanzarParte = () => { if (i >= ls.length - 1) return false; ver(i + 1); return true; };
  volverParte = () => { if (!i) return false; ver(i - 1); return true; };
}
function pVisual(h, p) {
  const c = el('div');
  h.append(el('p', {}, p.h), c);
  try { window.Visual.montar(c, p.w); } catch (e) { c.textContent = 'No se pudo mostrar la animación.'; console.error(e); }
}
const cm = (donde, valor, extra) => window.CodeMirror(donde, Object.assign({ value: valor, mode: 'text/x-java', theme: 'estudio', lineNumbers: true, indentUnit: 4, smartIndent: true, lineWrapping: true }, extra));

function pCodigo(h, p) {
  const cod = EJ[p.ej].solucion, lineas = cod.split('\n');
  const izq = el('div'), lista = el('ol', { class: 'partes' });
  const dib = DIB_CODIGO[clave(L[lec], paso)], esc = dib && escenario(dib);
  h.append(el('div', { class: 'dos codigo' }, izq, el('div', { class: 'lado' }, esc && esc.c, lista)));
  const v = cm(izq, cod, { readOnly: true });
  let desde = 0;
  const rangos = p.partes.map(([busca, n]) => {
    let i = lineas.findIndex((x, k) => k >= desde && x.includes(busca));
    if (i < 0) i = lineas.findIndex((x) => x.includes(busca));
    desde = i + 1;
    return [i, i + n - 1];
  });
  const botones = p.partes.map(([, , nota], i) => el('button', { onclick: () => mostrar(i), html: nota }));
  botones.forEach((b) => lista.append(el('li', {}, b)));
  let vistas = 0, actual = 0;
  function mostrar(i) {
    vistas = Math.max(vistas, i); actual = i; contar(i, p.partes.length, 'Parte');
    if (esc) esc.pintar(dib[Math.min(i, dib.length - 1)]);
    v.eachLine((x) => { v.removeLineClass(x, 'background', 'linea-parte'); });
    for (let k = rangos[i][0]; k <= rangos[i][1]; k++) v.addLineClass(k, 'background', 'linea-parte');
    botones.forEach((b, k) => { b.classList.toggle('porver', k > vistas); if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    const m = $('#principal'), c = m.getBoundingClientRect();
    const y0 = v.charCoords({ line: rangos[i][0], ch: 0 }, 'window').top, y1 = v.charCoords({ line: rangos[i][1], ch: 0 }, 'window').bottom;
    if (innerWidth > 860 && (y1 > c.bottom - 16 || y0 < c.top + 16)) m.scrollTop += y0 - c.top - 60;
  }
  if (desdeAtras) vistas = p.partes.length - 1;
  mostrar(vistas);
  avanzarParte = () => { if (actual >= p.partes.length - 1) return false; mostrar(actual + 1); return true; };
  volverParte = () => { if (!actual) return false; mostrar(actual - 1); return true; };
}

function pQuiz(h, p) {
  const dib = DIB_QUIZ[clave(L[lec], paso)];
  if (dib) { const e = escenario([dib]); e.pintar(dib); h.append(e.c); }
  const caja = el('div', { class: 'opciones' }), dice = el('div', { 'aria-live': 'polite' });
  p.ops.forEach((o, i) => caja.append(el('button', { onclick: (ev) => {
    if (i === p.ok) {
      ev.currentTarget.classList.add('si');
      caja.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      dice.replaceChildren(el('p', { class: 'bien' }, 'Correcto'), el('p', {}, p.porque));
      completar();
    } else {
      ev.currentTarget.classList.add('no'); ev.currentTarget.disabled = true;
      dice.replaceChildren(el('p', { class: 'mal' }, 'Esa no es. Piénsalo otra vez.'));
    }
  } }, o)));
  h.append(caja, dice);
}

function inicial(e, nivel) {
  if (nivel === 'huecos') return e.sol.replace(/«[^»]*»/g, '____');
  if (nivel === 'firma') return e.solucion.split('\n').filter((x) => /^ {4}\S/.test(x)).map((x) => (/\{\s*$/.test(x) ? x + '\n        ' : x)).join('\n');
  return '';
}
function pEditor(h, p) {
  const e = EJ[p.ej], mia = vista;
  const gan = P.niveles[p.ej] || {};
  let nivel = NIVELES.map((n) => n[0]).find((n) => !gan[n]) || 'memoria';
  if (p.k === 'reto' && nivel === 'huecos') nivel = 'firma';
  let turno = 0, reloj = null, pista = 0, marcas = [], ultimo = '', corriendo = false;

  const niveles = el('div', { class: 'fila niveles', role: 'group', 'aria-label': 'Nivel de ayuda' });
  const zona = el('div', { class: 'editor' });
  const consejo = el('div', { class: 'caja', 'aria-live': 'polite' });
  const errores = el('ul', { class: 'errores' });
  const ayuda = el('div', { 'aria-live': 'polite' });
  const resultado = el('div', { 'aria-live': 'polite' });
  const bProbar = el('button', { class: 'fuerte', onclick: probar }, 'Probar (Ctrl+Enter)');
  const bIA = el('button', { onclick: preguntar }, 'Consejo de Antigravity');
  const bVer = el('button', { 'aria-expanded': 'false', onclick: ver }, 'Ver el código de clase');
  const solucion = el('div');
  const k = L[lec].pasos.findIndex((x) => x.k === 'codigo' && x.ej === p.ej), dib = k >= 0 && DIB_CODIGO[clave(L[lec], k)];
  let figura = null;
  if (dib) { const x = escenario([dib[dib.length - 1]]); x.pintar(dib[dib.length - 1]); figura = x.c; }
  h.append(el('p', { html: e.pide }), el('div', { class: 'dos' },
    el('div', {}, niveles, zona, el('div', { class: 'fila' }, bProbar, el('button', { onclick: () => { if (confirm('¿Borrar lo que escribiste en este nivel?')) cambiar(inicial(e, nivel)); } }, 'Reiniciar'), bVer), solucion, resultado),
    el('div', { class: 'lateral' }, consejo, figura, errores, el('div', { class: 'fila' }, el('button', { onclick: darPista }, 'Dame una pista'), bIA), ayuda)));

  editor = cm(zona, '', { autoCloseBrackets: true, matchBrackets: true, extraKeys: { 'Ctrl-Enter': probar, 'Cmd-Enter': probar, Tab: (c) => (c.somethingSelected() ? c.indentSelection('add') : siguienteHueco(c) || c.replaceSelection('    ')), 'Shift-Tab': 'indentLess', Esc: (c) => c.getInputField().blur() } });
  const ed = editor;
  const cambiar = (t) => { ed.setValue(t); ed.clearHistory(); siguienteHueco(ed); };
  ed.on('change', () => {
    P.codigos[p.ej + ':' + nivel] = ed.getValue(); guardar();
    aconsejar(); pintarHuecos();
    clearTimeout(reloj); turno++;
    reloj = setTimeout(revisar, 1100);
  });
  function siguienteHueco(c) {
    const t = c.getValue(), desde = c.indexFromPos(c.getCursor());
    let i = t.indexOf('____', desde); if (i < 0) i = t.indexOf('____');
    if (i < 0) return false;
    c.setSelection(c.posFromIndex(i), c.posFromIndex(i + 4));
    return true;
  }
  let pintados = [];
  function pintarHuecos() {
    pintados.forEach((m) => m.clear()); pintados = [];
    const t = ed.getValue(); let i = -1;
    while ((i = t.indexOf('____', i + 1)) >= 0) { pintados.push(ed.markText(ed.posFromIndex(i), ed.posFromIndex(i + 4), { className: 'hueco' })); i += 3; }
  }
  function ponerNivel(n) {
    nivel = n;
    niveles.replaceChildren(...NIVELES.map(([id, t]) => el('button', { 'aria-pressed': String(id === n), onclick: () => ponerNivel(id) }, t + ((P.niveles[p.ej] || {})[id] ? ': logrado' : ''))));
    const g = P.codigos[p.ej + ':' + n];
    resultado.replaceChildren(); ultimo = '';
    cambiar(g == null ? inicial(e, n) : g);
    aconsejar(); pintarHuecos();
  }
  const limpio = () => ed.getValue().replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  function aconsejar() {
    const t = limpio(), faltan = (t.match(/____/g) || []).length;
    if (faltan) {
      consejo.replaceChildren(el('h3', {}, faltan === 1 ? 'Te queda 1 hueco' : `Te quedan ${faltan} huecos`), el('p', {}, 'Con Tab saltas al siguiente.'));
      return;
    }
    const i = e.claves.findIndex(([re]) => !re.test(t));
    const n = e.claves.filter(([re]) => re.test(t)).length;
    if (i < 0) consejo.replaceChildren(el('h3', {}, 'Parece que están todas las partes'), el('p', {}, 'Pruébalo para ver si funciona.'));
    else consejo.replaceChildren(el('h3', {}, 'Tu siguiente paso'), el('p', { html: e.claves[i][1] }), el('p', { class: 'donde' }, `${n} de ${e.claves.length} partes`));
  }
  function mostrarErrores(r) {
    marcas.forEach((x) => ed.removeLineClass(x, 'background', 'linea-error')); marcas = [];
    errores.replaceChildren();
    if (r.aviso && !r.compila) errores.append(el('li', { class: 'mal' }, r.aviso));
    const vistos = new Set();
    for (const x of r.errores || []) {
      const k = x.linea + x.mensaje; if (vistos.has(k) || vistos.size >= 4) continue; vistos.add(k);
      const linea = Math.min(x.linea, ed.lineCount()) - 1;
      marcas.push(ed.addLineClass(linea, 'background', 'linea-error'));
      errores.append(el('li', {}, el('button', { title: x.original, onclick: () => { ed.setCursor(linea, 999); ed.focus(); } }, x.dentro ? `Línea ${x.linea}: ${x.mensaje}` : x.linea === 1 ? `Al usar tu función: ${x.mensaje} Revisa el nombre, el tipo y los parámetros de la firma.` : `Al final: ${x.mensaje} Revisa las llaves y la firma.`)));
    }
  }
  async function revisar() {
    const t = ed.getValue(), yo = ++turno;
    if (!t.trim() || t.includes('____') || e.claves.length && !e.claves[0][0].test(limpio())) { mostrarErrores({ errores: [] }); return; }
    try { const r = await api('revisar', { ej: p.ej, codigo: t }); if (yo === turno && mia === vista) mostrarErrores(r); } catch (x) { /* el botón Probar avisa */ }
  }
  async function probar() {
    if (corriendo) return;
    const t = ed.getValue();
    if (t.includes('____')) { resultado.replaceChildren(el('p', { class: 'mal' }, 'Llena primero todos los huecos.')); siguienteHueco(ed); ed.focus(); return; }
    corriendo = true; bProbar.disabled = true; clearTimeout(reloj);
    const yo = ++turno, n = nivel;
    resultado.replaceChildren(el('p', {}, 'Compilando y corriendo...'));
    try {
      const r = await api('correr', { ej: p.ej, codigo: t });
      if (mia !== vista || n !== nivel) return;
      if (yo === turno) mostrarErrores(r);
      if (!r.compila) {
        ultimo = (r.errores || []).map((x) => `línea ${x.linea}: ${x.original}`).join('\n') || r.aviso;
        resultado.replaceChildren(el('p', { class: 'mal' }, 'Todavía no compila. Mira los consejos en rojo.'));
      } else {
        const a = (ESP[p.ej] || '').trimEnd().split('\n').map((x) => x.trimEnd()), b = (r.salida || '').trimEnd().split('\n').map((x) => x.trimEnd());
        const bien = !r.aviso && a.length === b.length && a.every((x, i) => x === b[i]);
        ultimo = `salida:\n${r.salida}\n${r.aviso || ''}\nesperado:\n${ESP[p.ej]}`;
        const tabla = el('table', { class: 'salida' }, el('tr', {}, el('th', {}, 'Debe salir'), el('th', {}, 'Salió')));
        for (let i = 0; i < Math.min(40, Math.max(a.length, b.length)); i++) tabla.append(el('tr', {}, el('td', {}, a[i] ?? ''), el('td', { class: a[i] === b[i] ? 'bien' : 'mal' }, b[i] ?? '(nada)')));
        resultado.replaceChildren(bien ? el('div', { class: 'logro' }, el('span', { class: 'sello', 'aria-hidden': 'true' }, 'Logrado'), el('p', { class: 'bien' }, 'Funciona. Tu código hace lo mismo que el de clase.')) : el('p', { class: 'mal' }, r.aviso || 'Compila, pero el resultado no es el esperado. Compara las líneas en rojo.'), tabla);
        if (bien) resultado.scrollIntoView({ block: 'nearest' });
        if (bien) {
          (P.niveles[p.ej] = P.niveles[p.ej] || {})[n] = true;
          completar();
          const i = NIVELES.findIndex((x) => x[0] === n);
          niveles.querySelectorAll('button').forEach((x, k) => { if (P.niveles[p.ej][NIVELES[k][0]]) x.textContent = NIVELES[k][1] + ': logrado'; });
          if (i < 2) resultado.append(el('div', { class: 'fila' }, el('button', { onclick: () => { ponerNivel(NIVELES[i + 1][0]); ed.focus(); } }, 'Subir a: ' + NIVELES[i + 1][1])));
        }
      }
    } catch (x) {
      if (mia === vista) resultado.replaceChildren(el('p', { class: 'mal' }, 'El programa no responde. Revisa que siga abierta la ventana de iniciar.cmd.'));
    } finally { corriendo = false; bProbar.disabled = false; }
  }
  function darPista() {
    ayuda.replaceChildren(el('div', { class: 'caja' }, el('h3', {}, `Pista ${(pista % e.pistas.length) + 1} de ${e.pistas.length}`), el('p', { html: e.pistas[pista % e.pistas.length] })));
    pista++;
  }
  async function preguntar() {
    bIA.disabled = true;
    ayuda.replaceChildren(el('div', { class: 'caja' }, el('p', {}, 'Antigravity está leyendo tu código. Puede tardar unos segundos.')));
    let t, mal = false;
    try { const r = await api('consejo', { ej: p.ej, codigo: ed.getValue(), resultado: ultimo }); t = r.texto || r.error; mal = !r.texto; } catch (x) { t = 'No se pudo pedir el consejo.'; mal = true; }
    bIA.disabled = false;
    if (mia !== vista) return;
    ayuda.replaceChildren(el('div', { class: 'caja' }, el('h3', {}, 'Antigravity'), el('p', { class: mal ? 'mal' : null, style: 'white-space:pre-wrap' }, t)));
  }
  function ver() {
    const abierto = bVer.getAttribute('aria-expanded') === 'true';
    bVer.setAttribute('aria-expanded', String(!abierto));
    bVer.textContent = abierto ? 'Ver el código de clase' : 'Ocultar el código de clase';
    solucion.replaceChildren();
    if (!abierto) cm(solucion, e.solucion, { readOnly: true });
  }
  ponerNivel(nivel);
}

function siguiente() {
  if (lec < 0) return;
  if (avanzarParte && avanzarParte()) return;
  const l = L[lec];
  if (paso < 0) return ir(lec, 0);
  if (paso >= l.pasos.length) return lec < L.length - 1 ? ir(lec + 1, -1) : portada();
  const k = l.pasos[paso].k;
  if (['texto', 'visual', 'codigo'].includes(k)) completar();
  ir(lec, paso + 1);
}
function anterior() {
  if (lec < 0) return;
  if (volverParte && volverParte()) return;
  if (paso < 0) return lec > 0 ? ir(lec - 1, L[lec - 1].pasos.length) : portada();
  desdeAtras = paso > 0;
  ir(lec, paso - 1);
}
$('#seguir').onclick = siguiente;
$('#atras').onclick = anterior;
$('#inicio').onclick = (e) => { e.preventDefault(); portada(); };
const tono = (t) => { document.documentElement.dataset.tono = t; $('#tono').textContent = t === 'oscuro' ? 'Modo claro' : 'Modo oscuro'; try { localStorage.setItem('tono', t); } catch (e) { /* sin guardar */ } };
$('#tono').onclick = () => tono(document.documentElement.dataset.tono === 'oscuro' ? 'claro' : 'oscuro');
try { tono(localStorage.getItem('tono') === 'oscuro' ? 'oscuro' : 'claro'); } catch (e) { tono('claro'); }
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input,select,textarea,.CodeMirror,summary') || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === 'ArrowRight') siguiente();
  if (e.key === 'ArrowLeft') anterior();
});
api('progreso').then((g) => { P = Object.assign(P, g); }).catch(() => {}).finally(portada);
})();
