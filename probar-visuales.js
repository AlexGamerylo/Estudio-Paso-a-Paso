const assert = require('assert');
const V = require('./publico/visuales.js');
const { cargar } = require('./cargar');
const fin = (s) => V.pasos(s).at(-1).resultado;
const C = [3, 1, 0, 2, 5, 7, 6, 8];
let mal = 0, n = 0;
const es = (nombre, real, debe) => { n++; try { assert.deepStrictEqual(JSON.parse(JSON.stringify(real, (k, v) => v === Infinity ? 'inf' : v)), debe); } catch (e) { mal++; console.log('MAL', nombre, JSON.stringify(real), 'debe', JSON.stringify(debe)); } };
es('pre', fin({ tipo: 'arbol', claves: C, modo: 'preorden' }), C);
es('in', fin({ tipo: 'arbol', claves: C, modo: 'inorden' }), [0, 1, 2, 3, 5, 6, 7, 8]);
es('post', fin({ tipo: 'arbol', claves: C, modo: 'postorden' }), [0, 2, 1, 6, 8, 7, 5, 3]);
es('altura', fin({ tipo: 'arbol', claves: C, modo: 'altura' }), 4);
es('buscar', fin({ tipo: 'arbol', claves: C, modo: 'buscar', objetivo: 6 }), { encontrado: true, camino: [3, 5, 7, 6] });
es('elim raiz', fin({ tipo: 'arbol', claves: C, modo: 'eliminar', objetivo: 3 }), [2, 1, 0, 5, 7, 6, 8]);
es('elim der', fin({ tipo: 'arbol', claves: C, modo: 'eliminar', objetivo: 5 }), [3, 1, 0, 2, 6, 7, 8]);
es('elim hoja', fin({ tipo: 'arbol', claves: C, modo: 'eliminar', objetivo: 0 }), [3, 1, 2, 5, 7, 6, 8]);
es('II', fin({ tipo: 'avl', claves: [68, 45, 29] }), { preorden: [45, 29, 68], rotaciones: ['II'] });
es('ID', fin({ tipo: 'avl', claves: [30, 10, 20] }), { preorden: [20, 10, 30], rotaciones: ['ID'] });
es('DI', fin({ tipo: 'avl', claves: [10, 30, 20] }), { preorden: [20, 10, 30], rotaciones: ['DI'] });
es('lineal', fin({ tipo: 'hash', B: 7, claves: [10, 3, 17, 5], metodo: 'lineal' }), [null, null, null, 10, 3, 17, 5]);
es('cuad', fin({ tipo: 'hash', B: 7, claves: [10, 3, 17, 5], metodo: 'cuadratico' }), [17, null, null, 10, 3, 5, null]);
es('abierto', fin({ tipo: 'hash', B: 7, claves: [10, 3, 17, 5], metodo: 'abierto' }), [[], [], [], [10, 3, 17], [], [5], []]);
const H = [30, 40, 25, 5, 80, 130];
es('heap', fin({ tipo: 'heap', valores: H, min: true, modo: 'encolar' }), [5, 25, 30, 40, 80, 130]);
es('desenc', fin({ tipo: 'heap', valores: H, min: true, modo: 'desencolar' }), [25, 40, 30, 130, 80]);
es('constr', fin({ tipo: 'heap', valores: [9, 7, 5, 3, 1, 8], min: true, modo: 'construir' }), [1, 3, 5, 9, 7, 8]);
es('trie', fin({ tipo: 'trie', palabras: ['casa', 'caso', 'caro', 'cas'] }), ['caro', 'cas', 'casa', 'caso']);
es('expr', fin({ tipo: 'expresion', posfija: 'AB*CD*-H+' }), '(((A*B)-(C*D))+H)');
const { LECCIONES } = cargar();
const avl = (cl) => { const h = (t) => t ? t.h : 0, up = (t) => { t.h = 1 + Math.max(h(t.l), h(t.r)); return t; };
  const rr = (t) => { const x = t.l; t.l = x.r; x.r = up(t); return up(x); }, rl = (t) => { const x = t.r; t.r = x.l; x.l = up(t); return up(x); };
  const ins = (t, k) => { if (!t) return { k, h: 1 }; if (k === t.k) return t; if (k < t.k) t.l = ins(t.l, k); else t.r = ins(t.r, k); up(t); const f = h(t.r) - h(t.l);
    if (f < -1) { if (h(t.l.r) > h(t.l.l)) t.l = rl(t.l); return rr(t); } if (f > 1) { if (h(t.r.l) > h(t.r.r)) t.r = rr(t.r); return rl(t); } return t; };
  let r = null; cl.forEach((k) => { r = ins(r, k); }); const o = []; (function p(t) { if (t) { o.push(t.k); p(t.l); p(t.r); } })(r); return o; };
let grafos = {};
for (const l of LECCIONES) for (const p of l.pasos) if (p.k === 'visual') {
  const r = fin(p.w); n++;
  if (r === undefined) { mal++; console.log('SIN RESULTADO', l.id, p.t); }
  if (p.w.tipo === 'avl') { es('avl ' + p.w.claves, r.preorden, avl([...p.w.claves])); console.log('avl', JSON.stringify(r)); }
  if (p.w.tipo === 'grafo') grafos[p.w.algoritmo] = r;
}
es('bfs', grafos.bfs, ['D', 'B', 'C', 'H', 'R', 'A', 'T']);
es('dfs', grafos.dfs, ['D', 'C', 'R', 'H', 'T', 'A', 'B']);
es('costos', [grafos.prim.costo, grafos.kruskal.costo, grafos.prim.arcos.length, grafos.kruskal.arcos.length], [18, 18, 5, 5]);
es('dijkstra', grafos.dijkstra, { D: { A: 0, B: 3, C: 4, D: 8, E: 7, F: 10 }, pred: { A: null, B: 'A', C: 'A', D: 'B', E: 'C', F: 'C' } });
console.log(n + ' comprobaciones, ' + mal + ' fallas');
process.exit(mal ? 1 : 0);
