window.EJ = {};
window.LECCIONES = [];
window.UNIDADES = ['Tablas hash', 'Árboles binarios', 'Árbol binario de búsqueda', 'Árboles AVL', 'ListaDeListas', 'Heaps', 'Trie', 'Grafos', 'Algoritmos de grafos'];
window.IMPORTA = 'import java.util.*;\nimport java.util.function.ToIntFunction;\n\n';
window.ej = function (id, d) {
  d.solucion = d.sol.replace(/[«»]/g, '');
  d.antes = window.IMPORTA + (d.antes || '');
  window.EJ[id] = d;
};
window.leccion = function (u, id, t, pasos) { window.LECCIONES.push({ u: u, id: id, t: t, pasos: pasos }); };
window.texto = function (t, h) { return { k: 'texto', t: t, h: h }; };
window.visual = function (t, h, w) { return { k: 'visual', t: t, h: h, w: w }; };
window.codigo = function (t, ej, partes) { return { k: 'codigo', t: t, ej: ej, partes: partes }; };
window.replica = function (ej) { return { k: 'replica', t: 'Ahora escríbelo tú', ej: ej }; };
window.reto = function (ej) { return { k: 'reto', t: 'Reto: aplica lo aprendido', ej: ej }; };
window.quiz = function (t, ops, ok, porque) { return { k: 'quiz', t: t, ops: ops, ok: ok, porque: porque }; };
