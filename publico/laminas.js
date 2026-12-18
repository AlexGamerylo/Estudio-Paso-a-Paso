(function () {
const { N, R, T, L, une, arbol, fila, grafo, casa, persona, burbuja } = window.D;
const s = (c, ...d) => ({ c, d });
const A = {}, C = {}, Q = {};
const rango = (n, f) => Array.from({ length: n }, (_, i) => f(i));

/* Tablas hash */
const gente = ['Ana', 'Luis', 'Eva', 'Juan', 'Sol', 'Teo'];
A['hash-idea:0'] = [
  s('En una <b>lista</b> preguntas uno por uno. Con mil personas, hasta mil preguntas: <b>O(n)</b>.', gente.map((g, i) => persona(g, 120 + i * 112, 200, { sub: g, e: i < 4 ? 'v' : i === 4 ? 'a' : '' })), burbuja(260, 70, '¿Eres Sol?'), rango(4, (i) => L(150 + i * 112, 110, 235 + i * 112, 110, { d: 1, q: -18, e: 'a' }))),
  s('Con una <b>tabla hash</b> haces una cuenta con la clave y la cuenta te dice el casillero.', persona('Sol', 110, 190, { sub: 'Sol', e: 'a' }), R('h', 300, 190, 130, 84, 'h(clave)', { e: 'v' }), L(150, 190, 232, 190, { d: 1 }), L(367, 190, 470, 190, { d: 1, e: 'a' }), rango(6, (i) => R('k' + i, 520 + (i % 3) * 92, 140 + Math.floor(i / 3) * 100, 82, 88, String(i), { e: i === 3 ? 'a' : '' }))),
  s('Vas <b>directo</b>. No importa si hay diez casilleros o diez mil.', persona('Sol', 433, 240, { e: 'a' }), rango(6, (i) => R('k' + i, 520 + (i % 3) * 92, 140 + Math.floor(i / 3) * 100, 82, 88, i === 3 ? 'Sol' : String(i), { e: i === 3 ? 'ok' : '' })), T(250, 190, 'O(1)', 'grande ok')),
];
A['hash-idea:1'] = [
  s('Cada casilla del arreglo se llama <b>cubeta</b>. Aquí hay <b>B = 7</b>.', fila(['', '', '', '', '', '', '']), T(400, 100, 'B = 7 cubetas', 'fuerte')),
  s('<b>h(clave)</b> es la cuenta. La misma clave da siempre la misma cubeta.', fila(['', '', '', 10, '', '', ''], { e: { 3: 'a' } }), burbuja(200, 70, 'clave 10'), burbuja(400, 70, '10 % 7 = 3', { e: 'v' }), L(266, 70, 306, 70, { d: 1 }), L(400, 98, 400, 158, { d: 1, e: 'a' })),
  s('<b>Colisión</b>: dos claves distintas caen en la misma cubeta.', fila(['', '', '', 10, '', '', ''], { e: { 3: 'mal' } }), burbuja(240, 70, '10 % 7 = 3', { e: 'v' }), burbuja(560, 70, '17 % 7 = 3', { e: 'v' }), L(280, 98, 378, 158, { d: 1 }), L(520, 98, 422, 158, { d: 1, e: 'mal' })),
  s('Un <b>mapa</b> guarda pares clave → valor. Un <b>diccionario</b> solo añade, consulta y elimina.', R('c1', 270, 130, 130, 64, '0912', { tag: 'clave', e: 'a' }), R('v1', 500, 130, 190, 64, 'Ana', { tag: 'valor', e: 'v' }), L(340, 130, 398, 130, { d: 1 }), R('c2', 270, 240, 130, 64, '0987', { e: 'a' }), R('v2', 500, 240, 190, 64, 'Luis', { e: 'v' }), L(340, 240, 398, 240, { d: 1 })),
];
A['hash-idea:2'] = [
  s('<b>Aritmética modular</b>: el resto de dividir para B. Es la que más se usa; conviene que B sea primo.', R('a', 170, 180, 130, 80, '24'), T(290, 180, '% 7', 'grande'), T(375, 180, '=', 'grande'), R('b', 480, 180, 110, 80, '3', { e: 'a', sub: 'cubeta' })),
  s('<b>Mitad del cuadrado</b>: elevas al cuadrado y tomas dígitos del medio. Posiciones 1 y 2 desde la derecha: <b>63</b>.', T(400, 70, '256² = 65536', 'grande'), fila(['6', '5', '5', '3', '6'], { y: 190, e: { 3: 'a', 4: 'a' }, sub: { 0: '5', 1: '4', 2: '3', 3: '2', 4: '1' }, k: 'm' })),
  s('<b>Truncamiento</b>: tomas dígitos en posiciones fijas y botas los demás.', fila(['7', '2', '5', '8', '1', '3'], { y: 120, idx: false, k: 'tr', e: { 1: 'a', 3: 'a', 5: 'a' } }), L(400, 165, 400, 225, { d: 1 }), R('res', 400, 265, 150, 64, '283', { e: 'ok' })),
  s('<b>Plegamiento</b>: partes la clave y sumas los trozos. Con letras, sumas sus códigos ASCII.', fila(['D', 'A', 'V', 'I', 'D'], { y: 110, k: 'pl', sub: { 0: '68', 1: '65', 2: '86', 3: '73', 4: '68' } }), T(400, 225, '68 + 65 + 86 + 73 + 68 = 360', 'fuerte'), burbuja(400, 290, '360 % B', { e: 'a' })),
];
const hash7 = (v, e = {}, o = {}) => fila(v, Object.assign({ e }, o));
A['hash-colision:0'] = [
  s('El 10 ya está en la cubeta 3 y llega el 17, que también va a la 3. ¿Qué haces?', hash7(['', '', '', 10, '', '', ''], { 3: 'mal' }), burbuja(400, 70, '17 → 3'), L(400, 98, 400, 158, { d: 1, e: 'mal' })),
  s('<b>Hashing abierto</b>: cada cubeta tiene una lista. Los que chocan conviven.', rango(3, (i) => R('ab' + i, 200, 90 + i * 90, 74, 66, String(i + 2), { e: i === 1 ? 'v' : '' })), R('x10', 340, 180, 78, 60, '10'), R('x17', 480, 180, 78, 60, '17', { e: 'a' }), L(240, 180, 298, 180, { d: 1 }), L(380, 180, 438, 180, { d: 1 })),
  s('<b>Hashing cerrado</b>: cabe uno por cubeta. Si está ocupada, calculas otra: <b>redispersar</b>.', hash7(['', '', '', 10, 17, '', ''], { 4: 'a' }), L(400, 160, 478, 160, { d: 1, q: -50, e: 'a' }), T(439, 90, 'i = 1', 'fuerte')),
  s('<code>i</code> cuenta las colisiones. <b>Lineal</b>, <code>(h + i) % B</code>: pruebas la siguiente, de una en una.', hash7(['', '', '', 10, 3, 17, ''], { 5: 'a' }), L(400, 160, 474, 160, { d: 1, q: -44, e: 'a' }), L(482, 160, 556, 160, { d: 1, q: -44, e: 'a' }), T(439, 90, '+1', 'fuerte'), T(519, 90, '+1', 'fuerte')),
  s('<b>Cuadrático</b>, <code>(h + i²) % B</code>: los saltos crecen. Primero 1, luego 4 desde la original.', hash7([17, '', '', 10, 3, '', ''], { 0: 'a' }), L(400, 160, 474, 160, { d: 1, q: -44, e: 'a' }), T(439, 90, '+1', 'fuerte'), L(396, 258, 168, 258, { d: 1, q: -70, e: 'a' }), T(282, 325, '(3 + 4) % 7 = 0', 'fuerte')),
  s('También hay <b>aleatorio</b> <code>(h + k<sub>i</sub>) % B</code> y <b>doble función</b> <code>(h + i·h\'(x)) % B</code>: otra función decide el salto.', hash7([17, '', '', 10, '', 3, ''], { 0: 'a' }), L(400, 160, 554, 160, { d: 1, q: -60, e: 'a' }), T(478, 80, 'h\'(x) = 2', 'fuerte'), L(556, 258, 168, 258, { d: 1, q: -80, e: 'a' }), T(362, 330, '(3 + 2·2) % 7 = 0', 'fuerte')),
];
const cv = (id, x, y, o = {}) => [R(id + 'c', x, y - 34, 120, 44, o.c || '10', { e: o.e, rx: 8 }), R(id + 'v', x, y + 12, 120, 44, o.v || 'Ana', { rx: 8 }), R(id + 'e', x, y + 58, 120, 44, o.s || '1', { rx: 8, e: 'ok' })];
A['hash-add:0'] = [
  s('El MapaHash de la profe guarda un arreglo <b>A</b>. En clase mide 100; aquí, 7, para ver choques.', hash7(['', '', '', '', '', '', '']), T(400, 100, 'A', 'grande')),
  s('Cada casilla es un <b>ClaveValor</b>: clave, valor y <code>estatus</code>. 1 quiere decir ocupado.', hash7(['', '', '', '●', '', '', ''], { 3: 'a' }, { y: 60 }), L(400, 122, 400, 160, { d: 1 }), cv('z', 400, 232), T(320, 198, 'clave', 'sub', 'end'), T(320, 244, 'valor', 'sub', 'end'), T(320, 290, 'estatus', 'sub', 'end')),
  s('Al crearlo le das dos herramientas: la <b>función hash</b> (<code>Object::hashCode</code>) y el <b>comparador</b> (<code>Integer::compare</code>).', R('fh', 220, 110, 230, 70, 'funcionHash', { e: 'a', sub: '¿a qué cubeta va?' }), R('cm', 580, 110, 230, 70, 'cmp', { e: 'v', sub: '¿es la misma clave?' }), R('mp', 400, 270, 240, 76, 'MapaHash'), L(260, 176, 350, 228, { d: 1 }), L(540, 176, 450, 228, { d: 1 })),
];
A['hash-buscar:0'] = [
  s('El 17 va a la 3, pero chocó dos veces y terminó en la 5. ¿Cómo lo encuentras?', hash7(['', '', '', 10, 3, 17, ''], { 5: 'v' }), T(400, 100, '¿Dónde está el 17?', 'fuerte')),
  s('<b>Repites el mismo camino</b>: h, h+1, h+2... hasta verlo.', hash7(['', '', '', 10, 3, 17, ''], { 3: 'v', 4: 'v', 5: 'ok' }), T(400, 80, 'h', 'fuerte'), L(400, 100, 400, 158, { d: 1, e: 'a' }), T(478, 80, 'h+1', 'fuerte'), L(478, 100, 478, 158, { d: 1, e: 'a' }), T(556, 80, 'h+2', 'fuerte'), L(556, 100, 556, 158, { d: 1, e: 'a' })),
  s('Al terminar, <code>i</code> debe volver a <b>0</b>. En el código de clase faltaba: la segunda búsqueda empezaba corrida y podía dar <code>null</code>.', hash7(['', '', '', 10, 3, 17, ''], { 5: 'mal' }), burbuja(556, 70, 'i = 2', { e: 'mal' }), L(556, 98, 556, 158, { d: 1, e: 'mal' }), burbuja(310, 70, 'i = 0', { e: 'ok' }), L(340, 98, 392, 158, { d: 1, e: 'ok' })),
];
A['hash-eliminar:0'] = [
  s('El 10, el 3 y el 17 chocaron y quedaron seguidos.', hash7(['', '', '', 10, 3, 17, ''], { 3: 'v', 4: 'v', 5: 'v' })),
  s('Si borras el 3 y dejas su cubeta <b>vacía</b>, al buscar el 17 ves un hueco y crees que no existe.', hash7(['', '', '', 10, '', 17, ''], { 3: 'v', 4: 'mal', 5: 'f' }), L(400, 160, 474, 160, { d: 1, q: -44, e: 'mal' }), T(478, 80, 'Aquí pararía', 'fuerte mal')),
  s('Solución: marcarla como <b>eliminada</b>. La búsqueda sigue de largo, y al insertar ese lugar se puede usar.', hash7(['', '', '', 10, '✕', 17, ''], { 3: 'v', 4: 'x', 5: 'ok' }, { sub: { 4: 'eliminada' } }), L(400, 160, 474, 160, { d: 1, q: -44, e: 'a' }), L(482, 160, 556, 160, { d: 1, q: -44, e: 'ok' })),
  s('Son tres estados. Al buscar, cada uno te dice qué hacer.', R('v', 180, 130, 150, 96, '', { e: 'h', sub: 'vacía' }), R('x', 400, 130, 150, 96, '✕', { e: 'x', sub: 'eliminada' }), R('l', 620, 130, 150, 96, '17', { e: 'v', sub: 'llena' }), T(180, 250, 'Para', 'fuerte mal'), T(400, 250, 'Sigue', 'fuerte ok'), T(620, 250, 'Compara la clave', 'fuerte')),
];
C['hash-idea:3'] = [
  [R('a', 250, 110, 120, 64, '24', { tag: 'clave' }), R('b', 550, 110, 120, 64, '7', { tag: 'B' }), R('h', 400, 230, 130, 64, 'h', { e: 'v' }), L(290, 146, 350, 196, { d: 1 }), L(510, 146, 450, 196, { d: 1 })],
  [T(400, 70, '24 % 7 = 3', 'grande'), hash7(['', '', '', 24, '', '', ''], { 3: 'a' }, { y: 200 }), L(400, 98, 400, 158, { d: 1, e: 'a' })],
];
C['hash-add:1'] = [
  hash7([7, 1, 9, 10, 4, 5, 6], rango(7, () => 'mal'), { tag: { 3: 'n == max' } }),
  [hash7(['', '', '', 10, '', '', ''], { 3: 'v' }), burbuja(400, 70, '(h + 0) % 7 = 3'), L(400, 98, 400, 158, { d: 1, e: 'a' })],
  [hash7(['', '', '', 10, '', '', ''], { 3: 'mal' }), burbuja(400, 70, 'otra vez 10'), L(400, 98, 400, 158, { d: 1, e: 'mal' })],
  [hash7(['', '', 2, '', '', '', ''], { 2: 'ok' }), burbuja(322, 70, '2'), L(322, 98, 322, 158, { d: 1, e: 'ok' }), T(560, 70, 'n++   i = 0', 'fuerte')],
  [hash7(['', '', '', 10, 17, '', ''], { 4: 'a' }), L(400, 160, 474, 160, { d: 1, q: -44, e: 'a' }), T(439, 90, 'i = 1', 'fuerte')],
];
C['hash-buscar:1'] = [
  [hash7(['', '', '', 10, 3, 17, ''], { 3: 'mal', 4: 'mal', 5: 'mal' }), T(400, 90, 'i = 3 y n = 3: no está', 'fuerte mal')],
  [hash7(['', '', '', 10, 3, 17, ''], { 3: 'v' }), burbuja(400, 70, 'h(17) = 3'), L(400, 98, 400, 158, { d: 1, e: 'a' })],
  [hash7(['', '', '', 10, 3, 17, ''], { 5: 'ok' }), T(556, 90, 'Es el 17', 'fuerte ok')],
  [hash7(['', '', '', 10, 3, 17, ''], { 3: 'v', 4: 'a' }), L(400, 160, 474, 160, { d: 1, q: -44, e: 'a' }), T(439, 90, 'i++', 'fuerte')],
];
Q['hash-idea:5'] = [hash7(['', '', '', '', '', '', '']), burbuja(400, 80, '24 % 7 = ?', { e: 'a' })];
Q['hash-colision:4'] = [hash7(['', '', 7, 12, '']), burbuja(400, 80, '3 → ?', { e: 'a' })];
Q['hash-add:3'] = [hash7(['', '', '', 10, 17, '', ''], { 4: 'ok' }), burbuja(400, 80, 'i = 1', { e: 'a' })];
Q['hash-eliminar:3'] = [hash7(['', '', '', 10, '✕', 17, ''], { 3: 'v', 4: 'x' }, { sub: { 4: 'eliminada' } }), L(400, 160, 474, 160, { d: 1, q: -44, e: 'a' })];

/* Árboles binarios */
const AB = [8, [3, 1, [6, 4]], [10, null, 14]];
A['ab-idea:0'] = [
  s('Un <b>árbol</b> organiza por jerarquía, como una familia. Arriba está la <b>raíz</b>.', arbol(AB, { e: { 8: 'a' }, tag: { 8: 'raíz' } })),
  s('En un árbol <b>binario</b> cada nodo tiene <b>máximo dos hijos</b>: izquierdo y derecho.', arbol(AB, { e: { 8: 'a', 3: 'v', 10: 'v' }, tag: { 3: 'izq', 10: 'der' }, l: ['8-3', '8-10'] })),
  s('Es <b>recursivo</b>: dentro de cada lado hay otro árbol completo, más pequeño.', R('zi', 338, 224, 320, 246, '', { e: 'zona', rx: 24 }), R('zd', 600, 183, 150, 164, '', { e: 'zona', rx: 24 }), arbol(AB, { e: { 8: 'a' } })),
  s('Por eso casi todo el código es igual: <b>caso base, izquierda, derecha</b>.', R('r', 400, 70, 150, 64, 'yo', { e: 'a' }), R('i', 240, 220, 200, 90, 'árbol izq', { e: 'v' }), R('d', 560, 220, 200, 90, 'árbol der', { e: 'v' }), L(360, 104, 270, 172), L(440, 104, 530, 172)),
];
A['ab-idea:1'] = [
  s('<b>Raíz</b>: sin padre. <b>Hojas</b>: sin hijos. <b>Internos</b>: con al menos un hijo.', arbol(AB, { e: { 8: 'a', 1: 'ok', 4: 'ok', 14: 'ok' }, tag: { 8: 'raíz', 1: 'hoja', 14: 'hoja' } })),
  s('<b>Grado</b>: cuántos hijos tiene el nodo.', arbol(AB, { tag: { 8: '2', 3: '2', 1: '0', 6: '1', 4: '0', 10: '1', 14: '0' }, todo: 'v' })),
  s('<b>Altura</b>: cuántos niveles hay. Un solo nodo mide 1; este árbol mide <b>4</b>.', rango(4, (i) => [L(120, 60 + i * 82, 690, 60 + i * 82, { e: 'f' }), T(105, 60 + i * 82, String(i + 1), 'fuerte', 'end')]), arbol(AB, { e: { 8: 'a', 3: 'a', 6: 'a', 4: 'a' } })),
  s('<b>Longitud del camino</b>: los nodos del camino menos 1. De 8 a 4 hay 4 nodos: longitud <b>3</b>.', arbol(AB, { e: { 8: 'a', 3: 'a', 6: 'a', 4: 'a' }, l: ['8-3', '3-6', '6-4'] })),
  s('<b>Equilibrado</b>: en cada nodo, los dos lados difieren máximo en 1.', arbol(['a', 'b', ['c', null, 'd']], { x: 210, todo: 'ok', k: 'q' }), T(210, 320, 'Equilibrado', 'fuerte ok'), arbol(['e', null, ['f', null, 'g']], { x: 600, todo: 'mal', k: 'q' }), T(600, 320, 'No: 0 contra 2', 'fuerte mal')),
  s('<b>Lleno</b>: no falta nadie. <b>Completo</b>: solo puede faltar al final del último nivel, por la derecha.', arbol([1, [2, 4, 5], [3, 6, 7]], { x: 185, dx: 58, todo: 'ok', k: 'll' }), T(185, 320, 'Lleno', 'fuerte ok'), arbol([1, [2, 4, 5], [3, 6]], { x: 625, dx: 58, todo: 'v', k: 'co' }), T(625, 320, 'Completo', 'fuerte')),
];
A['ab-altura:0'] = [
  s('¿Cuánto mide este árbol? <b>No lo mires entero</b>: que cada nodo les pregunte a sus hijos.', arbol(AB, { e: { 8: 'a' }, tag: { 8: '¿altura?' } })),
  s('Las <b>hojas</b> responden primero: miden 1.', arbol(AB, { e: { 1: 'ok', 4: 'ok', 14: 'ok' }, tag: { 1: '1', 4: '1', 14: '1' } })),
  s('Cada padre toma <b>el mayor y suma 1</b>, por él mismo.', arbol(AB, { e: { 6: 'ok', 3: 'ok', 10: 'ok', 1: 'v', 4: 'v', 14: 'v' }, tag: { 1: '1', 4: '1', 14: '1', 6: '1+1 = 2', 3: '1+2 = 3', 10: '2' } })),
  s('La raíz recibe 3 y 2. <code>1 + max(3, 2) = 4</code>.', arbol(AB, { e: { 8: 'a', 3: 'v', 10: 'v' }, tag: { 3: '3', 10: '2', 8: '1+3 = 4' }, l: ['8-3', '8-10'] })),
];
const CH = [8, [3, 1, 6], 10];
const molde = (f, h, n) => [T(630, 90, f, 'fuerte'), R('mh', 630, 160, 250, 56, 'hoja: ' + h, { e: 'ok' }), R('mn', 630, 235, 250, 56, n, { e: 'a' })];
A['ab-contar:0'] = [
  s('Altura, hojas e internos usan <b>el mismo molde</b>. Cambia qué responde la hoja y qué calcula el padre.', arbol(CH, { x: 240, e: { 8: 'a', 1: 'ok', 6: 'ok', 10: 'ok' } }), molde('El molde', '?', '¿a y b?')),
  s('<b>Altura</b>: la hoja dice 1 y el padre se queda con el mayor.', arbol(CH, { x: 240, e: { 8: 'a' }, tag: { 1: '1', 6: '1', 10: '1', 3: '2', 8: '3' } }), molde('altura', '1', '1 + max(a, b)')),
  s('<b>Hojas</b>: la hoja dice 1 y el padre solo suma, sin contarse.', arbol(CH, { x: 240, e: { 1: 'ok', 6: 'ok', 10: 'ok' }, tag: { 1: '1', 6: '1', 10: '1', 3: '2', 8: '3' } }), molde('hojas', '1', 'a + b')),
  s('<b>Internos</b>: la hoja dice 0 y el padre sí se cuenta.', arbol(CH, { x: 240, e: { 8: 'a', 3: 'a' }, tag: { 1: '0', 6: '0', 10: '0', 3: '1', 8: '2' } }), molde('internos', '0', '1 + a + b')),
  s('<b>Todos</b>: la hoja dice 1 y el padre también se cuenta.', arbol(CH, { x: 240, todo: 'v', tag: { 1: '1', 6: '1', 10: '1', 3: '3', 8: '5' } }), molde('todos', '1', '1 + a + b')),
];
const DS = [5, [9, 2, 4], [7, null, 1]];
A['ab-mayor:0'] = [
  s('Este árbol <b>no tiene orden</b>. El mayor puede estar en cualquier parte: hay que mirar los dos lados.', arbol(DS, { e: { 5: 'a' }, tag: { 5: '¿quién es el mayor?' } })),
  s('Cada lado manda a su <b>campeón</b>. El nodo compite contra los dos.', arbol(DS, { e: { 5: 'a', 9: 'ok', 7: 'v' }, tag: { 9: '9', 7: '7' }, l: ['5-9', '5-7'] })),
  s('Como <code>T</code> es genérico no sirve <code>&gt;</code>. Se usa <code>compareTo</code>: positivo si el primero es mayor.', R('a', 260, 160, 100, 90, '9', { e: 'ok', sub: 'a' }), T(400, 110, 'compareTo', 'fuerte'), L(325, 160, 475, 160, { d: 1 }), R('b', 540, 160, 100, 90, '5', { sub: 'max' }), T(400, 260, 'resultado mayor que 0: gana a', 'sub')),
];
const pila = (v, e = {}) => [L(590, 70, 590, 330, { k: 'pa' }), L(710, 70, 710, 330, { k: 'pb' }), L(590, 330, 710, 330, { k: 'pc' }), T(650, 355, 'pila', 'sub'), v.map((x, i) => R('pi' + x, 650, 298 - i * 62, 104, 54, x, { e: e[i] }))];
A['ab-expresion:0'] = [
  s('Los <b>operadores</b> van arriba y los <b>operandos</b> en las hojas. Esto es A·B + C.', arbol(['+', ['*', 'A', 'B'], 'C'], { e: { '+': 'a', '*': 'a', A: 'v', B: 'v', C: 'v' } })),
  s('Se arma con una <b>pila</b>. Si llega un operando, creas una hoja y la apilas.', fila(['A', 'B', '*', 'C', '+'], { x: 270, y: 90, w: 70, idx: false, e: { 0: 'v', 1: 'v' } }), pila(['A', 'B'], { 1: 'a' })),
  s('Si llega un <b>operador</b>, sacas dos. El primero que sale es el <b>derecho</b>.', fila(['A', 'B', '*', 'C', '+'], { x: 270, y: 70, w: 70, idx: false, e: { 2: 'a' } }), arbol(['*', 'A', 'B'], { x: 270, y: 190, e: { '*': 'a', A: 'v', B: 'v' }, tag: { A: '2.º', B: '1.º' } }), pila([])),
  s('El arbolito <b>vuelve a la pila</b>, como una sola pieza. Al final queda uno: el árbol completo.', fila(['A', 'B', '*', 'C', '+'], { x: 270, y: 70, w: 70, idx: false, e: { 2: 'v' } }), arbol(['*', 'A', 'B'], { x: 270, y: 190, todo: 'v' }), pila(['A*B'], { 0: 'a' }), L(350, 230, 580, 290, { d: 1, q: -20, e: 'a' })),
];
const TR = ['R', 'I', 'D'];
const orden = (o) => arbol(TR, { x: 250, e: { R: 'a' }, tag: { R: String(o.indexOf('R') + 1) + '.º', I: String(o.indexOf('I') + 1) + '.º', D: String(o.indexOf('D') + 1) + '.º' }, dx: 110, dy: 120, y: 100 });
C['ab-idea:3'] = ['RID', 'IRD', 'IDR'].map((o) => [orden(o), fila(o.split(''), { x: 580, y: 160, idx: false, w: 84, e: { [o.indexOf('R')]: 'a' } })]);
C['ab-altura:2'] = [
  arbol(CH, { e: { 8: 'a' }, tag: { 3: 'a = ?', 10: 'b = ?' } }), arbol(CH, { e: { 8: 'a', 3: 'v' }, tag: { 3: 'a = 2' }, l: ['8-3'] }),
  arbol(CH, { e: { 8: 'a', 10: 'v' }, tag: { 3: 'a = 2', 10: 'b = 1' }, l: ['8-10'] }), arbol(CH, { e: { 8: 'ok' }, tag: { 3: 'a = 2', 10: 'b = 1', 8: '1 + 2 = 3' } })];
C['ab-contar:1'] = [arbol(CH, { e: { 1: 'ok', 6: 'ok', 10: 'ok' }, tag: { 1: '1', 6: '1', 10: '1' } }), arbol(CH, { e: { 8: 'a', 3: 'v', 10: 'v' }, tag: { 3: 'a = 2', 10: 'b = 1' }, l: ['8-3', '8-10'] }), arbol(CH, { e: { 8: 'a' }, tag: { 3: 'a = 2', 10: 'b = 1', 8: '2 + 1 = 3' } })];
C['ab-mayor:1'] = [arbol(DS, { e: { 5: 'a' }, tag: { 5: 'max = 5' } }), arbol(DS, { e: { 5: 'a', 9: 'ok' }, tag: { 9: 'a = 9', 5: 'max = 9' }, l: ['5-9'] }), arbol(DS, { e: { 5: 'a', 7: 'v', 9: 'ok' }, tag: { 7: 'b = 7', 5: 'max = 9' }, l: ['5-7'] })];
C['ab-expresion:2'] = [pila([]), [burbuja(330, 180, 'A', { e: 'a' }), T(330, 120, 'un nodo por letra', 'sub'), pila([])], [arbol(['*', 'A', 'B'], { x: 330, y: 130, e: { '*': 'a' }, tag: { A: 'izq: 2.º', B: 'der: 1.º' }, dx: 100 }), pila([])], [pila(['A*B'], { 0: 'a' }), L(450, 180, 590, 280, { d: 1, q: -30, e: 'a' }), arbol(['*', 'A', 'B'], { x: 330, y: 130, todo: 'v', dx: 100 })], arbol(['+', ['*', 'A', 'B'], 'C'], { todo: 'ok' })];
Q['ab-idea:5'] = arbol(['A', ['B', 'D', 'E'], 'C'], {});

/* BST */
const B = [3, [1, 0, 2], [5, null, [7, 6, 8]]];
A['bst-insertar:0'] = [
  s('<b>Menores a la izquierda, mayores a la derecha.</b> Y eso se cumple en cualquier nodo.', R('zi', 244, 183, 244, 164, '', { e: 'zona', rx: 24 }), R('zd', 556, 224, 320, 246, '', { e: 'zona', rx: 24 }), arbol(B, { e: { 3: 'a' } }), T(244, 290, 'menores que 3', 'fuerte'), T(600, 370, 'mayores que 3', 'fuerte')),
  s('Llega el <b>6</b>. Es mayor que 3: de una vez <b>descartas todo el lado izquierdo</b>.', arbol([3, [1, 0, 2], [5, null, 7]], { e: { 3: 'a', 1: 'f', 0: 'f', 2: 'f' }, l: ['3-5'] }), burbuja(170, 60, 'llega el 6')),
  s('Mayor que 5: derecha. Menor que 7: izquierda. <b>Ahí hay un lugar vacío</b>, y ahí va.', arbol([3, [1, 0, 2], [5, null, [7, 6]]], { e: { 3: 'v', 5: 'v', 7: 'v', 6: 'ok', 1: 'f', 0: 'f', 2: 'f' }, l: ['3-5', '5-7', '7-6'] })),
  s('En clase el nodo guarda <b>clave</b> y <b>contenido</b>, y sus hijos son <b>otros BST</b>. Por eso se escribe <code>root.getIzq().insertar(...)</code>.', R('t', 400, 70, 210, 60, 'BST', { e: 'v' }), L(400, 102, 400, 138, { d: 1 }), R('nn', 400, 178, 300, 72, 'clave | contenido', { e: 'a', tag: '' }), R('iz', 230, 300, 170, 60, 'BST izq', { e: 'v' }), R('de', 570, 300, 170, 60, 'BST der', { e: 'v' }), L(330, 216, 250, 266, { d: 1 }), L(470, 216, 550, 266, { d: 1 })),
];
A['bst-buscar:0'] = [
  s('Es como <b>adivinar un número</b>. ¿Es 4? «Más alto.»', fila([1, 2, 3, 4, 5, 6, 7], { idx: false, e: { 3: 'a' } }), burbuja(400, 80, '¿Es 4?')),
  s('Con una sola pregunta <b>botaste la mitad</b>.', fila([1, 2, 3, 4, 5, 6, 7], { idx: false, e: { 0: 'f', 1: 'f', 2: 'f', 3: 'f', 5: 'a' } }), burbuja(556, 80, '¿Es 6?')),
  s('En el BST pasa lo mismo: cada comparación <b>elimina un lado completo</b>.', arbol([4, [2, 1, 3], [6, 5, 7]], { e: { 4: 'v', 2: 'f', 1: 'f', 3: 'f', 6: 'ok' }, l: ['4-6'] })),
];
A['bst-reemplazo:0'] = [
  s('Vas a borrar el <b>5</b>, que tiene hijos. Alguien debe ocupar su lugar <b>sin romper el orden</b>.', arbol([5, [2, 1, 3], [8, 6, 9]], { e: { 5: 'x' } })),
  s('<b>Mayor de los menores</b>: una vez a la izquierda y todo a la derecha.', arbol([5, [2, 1, 3], [8, 6, 9]], { e: { 5: 'x', 2: 'v', 3: 'ok' }, l: ['5-2', '2-3'], tag: { 3: 'candidato' } })),
  s('<b>Menor de los mayores</b>: una vez a la derecha y todo a la izquierda.', arbol([5, [2, 1, 3], [8, 6, 9]], { e: { 5: 'x', 8: 'v', 6: 'ok' }, l: ['5-8', '8-6'], tag: { 6: 'candidato' } })),
  s('En orden, son justo <b>los vecinos</b> del que borras. Por eso nada se rompe.', fila([1, 2, 3, 5, 6, 8, 9], { idx: false, e: { 2: 'ok', 3: 'x', 4: 'ok' } })),
];
A['bst-eliminar:0'] = [
  s('<b>Caso 1, hoja</b>: no tiene a nadie debajo. Se quita y listo.', arbol([5, [2, 1, 3], 8], { e: { 1: 'x' }, tag: { 1: 'root = null' } })),
  s('<b>Caso 2, hay izquierdo</b>: buscas el mayor de los menores.', arbol([5, [2, 1, 4], 8], { e: { 5: 'x', 2: 'v', 4: 'ok' }, l: ['5-2', '2-4'] })),
  s('Se <b>copia</b> arriba y el de abajo se desconecta, saltando a su <code>getIzq()</code>.', arbol([4, [2, 1], 8], { e: { 4: 'ok' }, tag: { 4: 'copiado' } })),
  s('<b>Caso 3, solo hay derecho</b>: lo mismo con el menor de los mayores, saltando a su <code>getDer()</code>.', arbol([5, null, [8, 6, 9]], { e: { 5: 'x', 8: 'v', 6: 'ok' }, l: ['5-8', '8-6'] })),
];
const BI = [3, 1, [5, null, 7]];
C['bst-insertar:2'] = [arbol([3, 1, [5, null, 7]], { e: { 7: 'ok' }, tag: { 7: 'vacío: aquí va' } }), [arbol([3, 1, 5], { e: { 3: 'a' } }), burbuja(150, 60, '7 contra 3')], [arbol([3, 1, 5], { e: { 5: 'mal' }, tag: { 5: 'ya existe' } })], arbol(BI, { e: { 3: 'v', 5: 'v', 7: 'a' }, l: ['3-5', '5-7'] })];
C['bst-buscar:2'] = [arbol([3, 1, [5, null, 'vacío']], { e: { 3: 'v', 5: 'v', 'vacío': 'f' }, tag: { 'vacío': '9 no está' }, l: ['3-5'] }), arbol(B, { e: { 3: 'v', 5: 'v', 7: 'v', 6: 'ok' }, l: ['3-5', '5-7', '7-6'], tag: { 6: 'encontrado' } }), arbol(B, { e: { 3: 'a', 1: 'f', 0: 'f', 2: 'f' }, l: ['3-5'], tag: { 3: '6 es mayor' } })];
const RE = [5, [2, 1, [3, null, 4]], [8, 6, 9]];
C['bst-reemplazo:1'] = [arbol(RE, { e: { 5: 'x', 2: 'a' }, l: ['5-2'] }), arbol(RE, { e: { 5: 'x', 2: 'v', 3: 'v', 4: 'ok' }, l: ['5-2', '2-3', '3-4'] }), arbol(RE, { e: { 5: 'x', 8: 'v', 6: 'ok' }, l: ['5-8', '8-6'] })];
C['bst-eliminar:2'] = [arbol([5, [2, 1, 4], 8], { e: { 1: 'x' } }), arbol([5, [2, 1, 4], 8], { e: { 5: 'x', 2: 'v', 4: 'ok' }, l: ['5-2', '2-4'], tag: { 4: 'sube' } }), arbol([5, null, [8, 6, 9]], { e: { 5: 'x', 8: 'v', 6: 'ok' }, l: ['5-8', '8-6'], tag: { 6: 'sube' } }), arbol([5, [2, 1, 4], 8], { e: { 5: 'v', 2: 'a' }, l: ['5-2'] })];
Q['bst-eliminar:4'] = arbol([5, [2, 1, 4], 8], { e: { 5: 'x', 4: 'a' }, tag: { 4: '¿hijo derecho?' } });

/* AVL */
const cadena = [12, null, [18, null, [27, null, 35]]];
A['avl-idea:0'] = [
  s('Insertas 12, 18, 27 y 35 en orden y el BST se vuelve <b>una lista</b>. Buscar ya no ahorra nada.', arbol(cadena, { todo: 'mal', dx: 110 })),
  s('Un <b>AVL</b> no lo permite: se reacomoda solo.', arbol([18, 12, [27, null, 35]], { todo: 'ok', dx: 110 })),
  s('Cada nodo lleva su <b>factor de equilibrio</b>: altura derecha <b>menos</b> altura izquierda.', arbol([18, 12, [27, null, 35]], { e: { 18: 'a' }, tag: { 18: 'FE = 2 − 1 = +1', 12: '0', 27: '+1', 35: '0' }, dx: 110 })),
  s('<b>−1, 0 y 1</b> están bien. Con <b>2 o −2</b> hay que rotar.', fila(['−2', '−1', '0', '+1', '+2'], { idx: false, w: 110, e: { 0: 'mal', 1: 'ok', 2: 'ok', 3: 'ok', 4: 'mal' } }), T(400, 110, 'equilibrado', 'fuerte ok'), T(180, 280, 'rotar', 'fuerte mal'), T(620, 280, 'rotar', 'fuerte mal')),
  s('Ojo: una diapositiva con código lo calcula al revés. <b>En el papel usa derecho − izquierdo.</b>', R('d', 270, 180, 180, 80, 'derecho', { e: 'a' }), T(400, 180, '−', 'grande'), R('i', 540, 180, 200, 80, 'izquierdo', { e: 'v' })),
];
A['avl-idea:1'] = [
  s('<b>II</b>: todo carga a la izquierda (−2 y −1). El del medio, n1, <b>sube</b>.', arbol([30, [20, 10]], { e: { 30: 'mal', 20: 'a' }, tag: { 30: '−2', 20: '−1', 10: '0' }, mal: [30], dx: 110 })),
  s('Queda así: n1 arriba y n baja a su derecha.', arbol([20, 10, 30], { todo: 'ok', tag: { 20: '0', 10: '0', 30: '0' }, dx: 110 })),
  s('<b>DD</b>: el espejo (+2 y +1). También sube n1.', arbol([10, null, [20, null, 30]], { e: { 10: 'mal', 20: 'a' }, tag: { 10: '+2', 20: '+1', 30: '0' }, mal: [10], dx: 110 })),
  s('<b>ID</b>: hay un codo (−2 y +1). Sube el <b>nieto</b>, n2.', arbol([30, [10, null, 20]], { e: { 30: 'mal', 10: 'v', 20: 'a' }, tag: { 30: '−2', 10: '+1', 20: 'sube' }, mal: [30], dx: 110 })),
  s('<b>DI</b>: el codo al otro lado (+2 y −1). También sube el nieto.', arbol([10, null, [30, 20]], { e: { 10: 'mal', 30: 'v', 20: 'a' }, tag: { 10: '+2', 30: '−1', 20: 'sube' }, mal: [10], dx: 110 })),
  s('Truco: <b>mismo signo</b>, rotación simple. <b>Signos contrarios</b>, doble.', R('a', 250, 110, 200, 70, '−2 y −1', { sub: 'II' }), R('b', 250, 240, 200, 70, '+2 y +1', { sub: 'DD' }), R('c', 560, 110, 200, 70, '−2 y +1', { e: 'a', sub: 'ID' }), R('d', 560, 240, 200, 70, '+2 y −1', { e: 'a', sub: 'DI' }), T(250, 45, 'simple', 'fuerte'), T(560, 45, 'doble', 'fuerte')),
];
A['avl-practica:0'] = [
  s('<b>1. Inserta</b> como en un BST. Llega el 29.', arbol([68, [45, 29]], { e: { 29: 'a' }, dx: 110 })),
  s('<b>2. Recalcula el FE</b> desde el nuevo hacia arriba y detente en el primer ±2.', arbol([68, [45, 29]], { e: { 29: 'v', 45: 'v', 68: 'mal' }, tag: { 29: '0', 45: '−1', 68: '−2' }, mal: [68], dx: 110 })),
  s('<b>3. Mira los signos</b>: −2 y −1. Iguales: rotación simple II.', arbol([68, [45, 29]], { e: { 45: 'a', 68: 'mal' }, tag: { 45: '−1', 68: '−2' }, mal: [68], dx: 110 }), burbuja(600, 90, 'II', { e: 'a' })),
  s('<b>4. Rota.</b> El 45 sube y el 68 baja. Lo que estorbe pasa al hueco que quedó.', arbol([45, 29, 68], { todo: 'ok', tag: { 45: '0', 29: '0', 68: '0' }, dx: 110 })),
];
A['avl-practica:3'] = [
  s('Al <b>eliminar</b> también se recalcula hacia arriba. Aquí se borra el 10.', arbol([20, 10, [40, 30, 50]], { e: { 10: 'x' }, tag: { 20: '+1', 40: '0' } })),
  s('El hijo puede tener <b>FE 0</b>. Con +2 y 0 se hace <b>DD</b>; con −2 y 0, <b>II</b>.', arbol([20, null, [40, 30, 50]], { e: { 20: 'mal', 40: 'a' }, tag: { 20: '+2', 40: '0' }, mal: [20] })),
  s('El 40 sube y el 30 pasa al hueco del 20. La altura no cambió: <b>terminas aquí</b>.', arbol([40, [20, null, 30], 50], { todo: 'ok', tag: { 40: '−1', 20: '+1' } })),
  s('Con <b>ID o DI</b> el árbol baja de altura: <b>sigue revisando</b> hacia arriba.', arbol(['n', 'a', 'b'], { x: 280, y: 190, e: { n: 'ok' }, dx: 90 }), N('padre', 440, 80, { e: 'a', tag: '¿quedó en ±2?' }), L(410, 92, 306, 176, { d: 0, e: 'a' })),
  s('<b>Árbol de Fibonacci</b>: el AVL con menos nodos para su altura. <code>N(h) = N(h−1) + 1 + N(h−2)</code>', arbol([1], { x: 130, y: 80, k: 'f1' }), T(130, 320, 'h=1: 1', 'fuerte'), arbol([2, 1], { x: 320, y: 80, k: 'f2' }), T(320, 320, 'h=2: 2', 'fuerte'), arbol([3, [2, 1], 4], { x: 580, y: 80, k: 'f3', e: { 3: 'a', 4: 'v', 2: 'ok', 1: 'ok' } }), T(580, 320, 'h=3: 2 + 1 + 1 = 4', 'fuerte')),
];
Q['avl-idea:4'] = arbol(['n', null, ['n1', 'n2']], { e: { n: 'mal' }, tag: { n: '+2', n1: '−1' }, mal: ['n'], dx: 110 });
Q['avl-practica:4'] = arbol(['n', ['n1', 'a', 'b']], { e: { n: 'mal' }, tag: { n: '−2', n1: '0' }, mal: ['n'] });
Q['avl-practica:5'] = [arbol([1], { x: 130, y: 80, k: 'f1' }), T(130, 320, 'h=1: 1', 'fuerte'), arbol([2, 1], { x: 280, y: 80, k: 'f2' }), T(280, 320, 'h=2: 2', 'fuerte'), arbol([3, [2, 1], 4], { x: 500, y: 80, k: 'f3' }), T(500, 320, 'h=3: 4', 'fuerte'), T(690, 200, 'h=4: ?', 'fuerte')];

/* ListaDeListas */
const salas = (e = {}) => rango(3, (i) => R('s' + i, 170, 90 + i * 95, 150, 74, ['Aula 1', 'Aula 3', 'Aula 5'][i], { e: e[i] }));
A['ldl:0'] = [
  s('Una universidad tiene muchas <b>salas</b>...', salas(), T(470, 185, 'Y cada sala, muchas reservas', 'fuerte')),
  s('<b>Nivel 1, tabla hash</b>: con el código de la sala llegas directo.', salas({ 1: 'a' }), burbuja(440, 185, 'código 3'), L(380, 185, 252, 185, { d: 1, e: 'a' })),
  s('<b>Nivel 2, BST</b>: dentro de esa sala, las reservas están ordenadas por hora.', salas({ 1: 'a' }), L(248, 178, 562, 102, { d: 1, e: 'a', q: -30 }), arbol(['11:00', ['09:00', '08:00'], '15:00'], { x: 560, y: 100, r: 38, dx: 92, dy: 100, e: { '11:00': 'v' } })),
  s('¿Por qué no hash en los dos? El BST te las da <b>en orden</b> y deja buscar <b>por rango</b>.', fila(['08:00', '09:00', '11:00', '15:00'], { idx: false, w: 130, e: { 1: 'ok', 2: 'ok' } }), T(400, 110, 'de 09:00 a 12:00', 'fuerte ok')),
];
A['ldl:1'] = [
  s('Arriba hay un <b>MapaHash</b>. Cada clave lleva a un <b>ElementoLista</b>.', fila(['', '', '', '3', '', '5', ''], { y: 90, e: { 3: 'a', 5: 'v' } }), R('e3', 300, 250, 220, 70, 'ElementoLista', { e: 'a' }), R('e5', 570, 250, 220, 70, 'ElementoLista', { e: 'v' }), L(396, 152, 320, 212, { d: 1, e: 'a' }), L(556, 152, 566, 212, { d: 1 })),
  s('El ElementoLista junta dos cosas: el <b>valor</b> y <b>su propio árbol</b>.', R('el', 200, 180, 250, 220, '', { e: 'zona', rx: 20, tag: 'ElementoLista' }), R('va', 200, 130, 200, 62, 'Aula 3', { e: 'a' }), R('li', 200, 225, 200, 62, 'lista', { e: 'v' }), L(302, 225, 538, 118, { d: 1, q: -20 }), arbol(['11:00', '09:00', '15:00'], { x: 580, y: 110, r: 38, dx: 100, dy: 120 })),
];
C['ldl:3'] = [[salas({ 1: 'a' }), L(248, 185, 480, 185, { d: 1 }), R('ab', 570, 185, 170, 74, 'BST vacío', { e: 'h' })], [salas({ 1: 'a' }), L(248, 178, 528, 106, { d: 1, e: 'a', q: -20 }), arbol(['11:00', '09:00', '15:00'], { x: 570, y: 100, r: 38, dx: 100, dy: 120, e: { '15:00': 'ok' } })], [salas({ 1: 'ok' }), burbuja(440, 185, 'código 3'), L(380, 185, 252, 185, { d: 1, e: 'ok' })]];
Q['ldl:5'] = [fila(['9', ':', '0', '0'], { x: 230, y: 100, idx: false, w: 64, e: { 0: 'a' }, k: 'u' }), fila(['1', '5', ':', '0', '0'], { x: 560, y: 100, idx: false, w: 64, e: { 0: 'a' }, k: 'w' }), T(400, 220, 'Se compara letra por letra, desde la primera', 'fuerte')];

/* Heaps */
const H = [5, [25, 40, 80], [30, 130]];
const arr = (v, e, o) => fila(v, Object.assign({ y: 330, w: 72, h: 54, e, k: 'h' }, o));
A['heap-idea:0'] = [
  s('Piensa en una <b>sala de emergencias</b>: no pasa el que llegó primero, pasa el más urgente.', [['5', 'a'], ['25', ''], ['30', ''], ['40', '']].map(([p, e], i) => persona('u' + p, 230 + i * 120, 200, { e, tag: p })), T(400, 70, 'prioridad', 'sub'), L(195, 200, 110, 200, { d: 1, e: 'a' })),
  s('Regla 1, <b>completo</b>: se llena por niveles, de izquierda a derecha, sin huecos.', arbol(H, { tag: { 5: '1.º', 25: '2.º', 30: '3.º', 40: '4.º', 80: '5.º', 130: '6.º' }, todo: 'v' })),
  s('Regla 2: cada padre <b>les gana a sus hijos</b>. Entre hermanos no hay orden.', arbol(H, { e: { 5: 'a' }, l: ['5-25', '5-30'], tag: { 5: 'el menor' } })),
  s('<b>No es un BST.</b> Solo sabes seguro quién está arriba. Sirve para colas de prioridad y HeapSort.', arbol(H, { e: { 5: 'ok', 25: 'f', 30: 'f', 40: 'f', 80: 'f', 130: 'f' } })),
  s('Como no hay huecos, <b>cabe en un arreglo</b>, nivel por nivel.', arbol(H, { y: 45, dy: 78, e: { 5: 'a', 25: 'v', 30: 'v' } }), arr([5, 25, 30, 40, 80, 130], { 0: 'a', 1: 'v', 2: 'v' })),
  s('Los hijos de <code>i</code> están en <code>2i+1</code> y <code>2i+2</code>. El padre, en <code>(i−1)/2</code>.', arr([5, 25, 30, 40, 80, 130], { 1: 'a', 3: 'v', 4: 'v' }, { y: 180 }), L(290, 145, 434, 145, { d: 1, q: -50, e: 'a' }), L(290, 145, 506, 145, { d: 1, q: -80, e: 'a' }), T(400, 60, 'hijos de 1: 3 y 4', 'fuerte'), L(290, 238, 222, 238, { d: 1, q: -34 }), T(256, 290, 'padre: 0', 'fuerte')),
];
A['heap-desencolar:0'] = [
  s('Sale la <b>raíz</b> y queda un hueco arriba.', arbol(H, { e: { 5: 'x' } }), burbuja(150, 60, 'sale el 5', { e: 'a' })),
  s('El <b>último</b> ocupa ese lugar. Así no quedan huecos.', arbol([130, [25, 40, 80], 30], { e: { 130: 'mal' }, tag: { 130: 'no le toca' } })),
  s('Ahora <b>baja</b>: se cambia con su mejor hijo, el 25.', arbol([25, [130, 40, 80], 30], { e: { 130: 'a', 25: 'ok' }, l: ['25-130'] })),
  s('Y otra vez, hasta que nadie le gane. Bajar es <code>ajustar</code>.', arbol([25, [40, 130, 80], 30], { todo: 'ok' })),
];
A['heap-construir:0'] = [
  s('Tienes el arreglo <b>desordenado</b>. Míralo como árbol.', arbol([9, [7, 3, 1], [5, 8]], { y: 45, dy: 78 }), arr([9, 7, 5, 3, 1, 8])),
  s('Las <b>hojas ya son heaps</b>: no tienen hijos con quien pelear.', arbol([9, [7, 3, 1], [5, 8]], { y: 45, dy: 78, e: { 3: 'ok', 1: 'ok', 8: 'ok' } }), arr([9, 7, 5, 3, 1, 8], { 3: 'ok', 4: 'ok', 5: 'ok' })),
  s('Ajustas los demás <b>del último padre hacia atrás</b>: desde <code>n/2 − 1</code> hasta 0.', arbol([9, [7, 3, 1], [5, 8]], { y: 45, dy: 78, e: { 5: 'a', 7: 'a', 9: 'a' }, tag: { 5: '1.º', 7: '2.º', 9: '3.º' } }), arr([9, 7, 5, 3, 1, 8], { 0: 'a', 1: 'a', 2: 'a' })),
  s('<b>HeapSort</b>: construyes el heap y desencolas hasta vaciarlo. Salen en orden.', fila([1, 3, 5, 7, 8, 9], { idx: false, e: rango(6, () => 'ok') })),
];
const HI = (e, l, tag) => [arbol([5, [25, 40, 80], 30], { y: 45, dy: 78, e, l, tag }), arr([5, 25, 30, 40, 80], { 0: e[5], 1: e[25], 2: e[30], 3: e[40], 4: e[80] })];
C['heap-idea:1'] = [HI({ 25: 'a', 40: 'v' }, ['25-40'], { 25: 'i = 1', 40: '2·1+1 = 3' }), HI({ 25: 'a', 80: 'v' }, ['25-80'], { 25: 'i = 1', 80: '2·1+2 = 4' }), HI({ 40: 'a', 80: 'a', 25: 'ok' }, ['25-40', '25-80'], { 25: '(3−1)/2 = 1' })];
C['heap-encolar:2'] = [[arbol([25, [40, 30], 80], { e: { 30: 'a' }, tag: { 30: 'entra al final' } })], arbol([25, [30, 40], 80], { e: { 30: 'ok', 40: 'v' }, l: ['30-40'], tag: { 30: 'subió' } })];
C['heap-desencolar:2'] = [arbol([130, [25, 40, 80], 30], { e: { 130: 'a' }, tag: { 130: 'mejor' } }), arbol([130, [25, 40, 80], 30], { e: { 130: 'mal', 25: 'ok', 30: 'v' }, tag: { 25: 'mejor' }, l: ['130-25', '130-30'] }), arbol([25, [40, 130, 80], 30], { todo: 'ok' }), arbol([25, [130, 40, 80], 30], { e: { 130: 'a', 25: 'ok' }, l: ['25-130'] })];
C['heap-desencolar:4'] = [arbol(H, { e: { 5: 'a' }, tag: { 5: 'raiz' } }), arbol([130, [25, 40, 80], 30], { e: { 130: 'mal' }, tag: { 130: 'el último' } }), arbol([25, [40, 130, 80], 30], { todo: 'ok' })];
Q['heap-idea:3'] = [arbol([5, [10, 9, 20], 8], { y: 45, dy: 78 }), arr([5, 10, 8, 9, 20])];

/* Trie */
function trie(ls, o = {}) {
  const pos = { r: [400, 45], c: [400, 120], a: [400, 195], s: [300, 270], R: [520, 270], sa: [240, 350], so: [350, 350], Ro: [520, 350] };
  const pad = { c: 'r', a: 'c', s: 'a', R: 'a', sa: 's', so: 's', Ro: 'R' }, let_ = { r: '•', c: 'c', a: 'a', s: 's', R: 'r', sa: 'a', so: 'o', Ro: 'o' };
  const n = {}; ls.forEach((k) => { n[k] = N(let_[k], pos[k][0], pos[k][1], { k: 'tr' + k, r: 25, e: (o.e || {})[k], doble: (o.fin || []).includes(k), tag: '' }); });
  return [...ls.filter((k) => pad[k] && n[pad[k]]).map((k) => une(n[pad[k]], n[k], { e: (o.l || []).includes(k) ? 'a' : '' })), ...Object.values(n)];
}
A['trie-insertar:0'] = [
  s('«casa», «caso» y «caro» empiezan igual. ¿Para qué guardar <b>ca</b> tres veces?', ['casa', 'caso', 'caro'].map((p, j) => fila(p.split(''), { y: 90 + j * 85, idx: false, w: 74, h: 62, k: 'p' + j, e: { 0: 'a', 1: 'a' } }))),
  s('En un <b>Trie</b> las letras iguales se comparten. El <b>doble círculo</b> dice: aquí termina una palabra.', trie(['r', 'c', 'a', 's', 'R', 'sa', 'so', 'Ro'], { e: { c: 'a', a: 'a' }, fin: ['sa', 'so', 'Ro'] })),
  s('Cada nivel es un arreglo de <b>26 casillas</b>, una por letra. La posición es <code>letra − \'a\'</code>.', fila(['', '', 'c', '', '', '…', ''], { e: { 2: 'a', 5: 'f' }, sub: { 0: 'a = 0', 1: 'b = 1', 2: 'c = 2', 3: 'd = 3', 4: 'e = 4', 5: ' ', 6: 'z = 25' } }), T(400, 110, "'c' − 'a' = 2", 'fuerte')),
  s('Cada <b>NodoTrie</b> tiene la letra, un <b>estado</b> (¿termina una palabra?) y su <b>hijo</b>, que es otro Trie.', R('z', 230, 180, 250, 230, '', { e: 'zona', rx: 20, tag: 'NodoTrie' }), R('l', 230, 110, 200, 54, 'letra: c', { e: 'a' }), R('e', 230, 180, 200, 54, 'estado: false'), R('h', 230, 250, 200, 54, 'hijo', { e: 'v' }), L(332, 250, 480, 180, { d: 1, q: 20 }), R('t2', 590, 180, 200, 76, 'otro Trie', { e: 'v' })),
];
A['trie-buscar:0'] = [
  s('Guardaste «casa» y buscas <b>«cas»</b>. El camino existe...', trie(['r', 'c', 'a', 's', 'sa'], { e: { c: 'v', a: 'v', s: 'a' }, l: ['c', 'a', 's'], fin: ['sa'] }), burbuja(570, 120, '¿cas?')),
  s('...pero la <b>s</b> no tiene doble círculo: nadie guardó «cas». Respuesta: <b>false</b>.', trie(['r', 'c', 'a', 's', 'sa'], { e: { s: 'mal' }, l: ['c', 'a', 's'], fin: ['sa'] }), burbuja(570, 120, 'false', { e: 'mal' })),
  s('«casa» sí termina en un nodo marcado: <b>true</b>.', trie(['r', 'c', 'a', 's', 'sa'], { e: { c: 'v', a: 'v', s: 'v', sa: 'ok' }, l: ['c', 'a', 's', 'sa'], fin: ['sa'] }), burbuja(570, 120, 'true', { e: 'ok' })),
];
C['trie-insertar:2'] = [trie(['r'], { e: { r: 'a' } }), [burbuja(400, 160, "'c' − 'a' = 2", { e: 'a' })], trie(['r', 'c', 'a', 's', 'sa', 'so'], { e: { c: 'v', a: 'v', s: 'v', so: 'ok' } }), trie(['r', 'c', 'a', 's'], { e: { s: 'a' }, l: ['c', 'a', 's'] }), trie(['r', 'c', 'a', 's', 'sa'], { e: { sa: 'ok' }, fin: ['sa'] })];
C['trie-buscar:1'] = [[trie(['r', 'c', 'a', 's'], { l: ['c', 'a'], e: { a: 'mal' } }), burbuja(600, 195, '¿n? no existe', { e: 'mal' })], trie(['r', 'c', 'a', 's'], { e: { c: 'v', a: 'a' }, l: ['c', 'a'] }), trie(['r', 'c', 'a', 's', 'sa'], { e: { sa: 'ok' }, l: ['c', 'a', 's', 'sa'], fin: ['sa'] })];

/* Grafos */
const P4 = { A: [230, 90], B: [570, 90], C: [400, 280], D: [680, 270] };
A['g-idea:0'] = [
  s('En un árbol hay padres e hijos. En un <b>grafo</b> cualquiera se conecta con cualquiera.', grafo(P4, 'AB AC BC BD CD', { todo: 'v' })),
  s('Es como un mapa: las ciudades son <b>vértices</b> (V) y las carreteras, <b>arcos</b> (A). <code>G = (V, A)</code>', [['Quito', 230, 90], ['Cuenca', 400, 280], ['Manta', 570, 90]].map(([n, x, y]) => casa(n, x, y, { sub: n, e: 'v' })), L(270, 90, 530, 90), L(255, 130, 372, 240), L(545, 130, 428, 240)),
  s('<b>Dirigido</b>: la flecha va en un solo sentido. <b>No dirigido</b>: va en los dos, y se llama <b>arista</b>.', N('A', 200, 110, { e: 'a' }), N('B', 600, 110, { e: 'a' }), L(230, 110, 566, 110, { d: 1, e: 'a' }), T(400, 70, 'dirigido', 'sub'), N('C', 200, 260, { e: 'v' }), N('D', 600, 260, { e: 'v' }), L(230, 260, 570, 260), T(400, 225, 'no dirigido', 'sub')),
  s('<b>Valorado</b>: cada arco tiene un <b>peso</b>: kilómetros, costo, minutos.', grafo(P4, 'AB3 AC4 BC7 BD2 CD5', { todo: 'v' })),
];
A['g-idea:1'] = [
  s('<b>Grado</b>: cuántas aristas tocan el vértice. B toca 3.', grafo(P4, 'AB AC BC BD CD', { n: { B: 'a' }, a: { AB: 'a', BC: 'a', BD: 'a' }, tag: { B: 'grado 3' } })),
  s('Con flechas hay dos: las que <b>entran</b> y las que <b>salen</b>.', grafo(P4, 'AB CB BD', { dir: 1, n: { B: 'a' }, a: { AB: 'ok', CB: 'ok', BD: 'a' }, tag: { B: 'entran 2, sale 1' } })),
  s('<b>Camino simple</b>: no repite nodos. Su <b>longitud</b> son los arcos: A, B, D mide 2.', grafo(P4, 'AB AC BC BD CD', { n: { A: 'a', B: 'a', D: 'a' }, a: { AB: 'a', BD: 'a' } })),
  s('<b>Ciclo</b>: un camino simple que vuelve al inicio.', grafo(P4, 'AB BC CA BD', { dir: 1, n: { A: 'a', B: 'a', C: 'a' }, a: { AB: 'a', BC: 'a', CA: 'a' } })),
  s('<b>Conexo</b>: hay camino entre cualquier par. Aquí D quedó suelto: no es conexo.', grafo(P4, 'AB AC BC', { n: { D: 'mal' }, todo: 'v' })),
  s('<b>Fuertemente conexo</b>: lo mismo, pero respetando las flechas.', grafo(P4, 'AB BD DC CA', { dir: 1, todo: 'ok', todas: 'ok' })),
];
const P3 = { A: [110, 80], B: [290, 80], C: [200, 260] };
const g3 = (o = {}) => grafo(P3, 'AB AC CA CB', Object.assign({ dir: 1, q: { AC: 22, CA: 22 } }, o));
const matriz = (e) => [['A', 'B', 'C'].map((l, j) => [T(500 + j * 76, 55, l, 'fuerte'), T(440, 110 + j * 76, l, 'fuerte')]), [[0, 1, 1], [0, 0, 0], [1, 1, 0]].map((f, i) => f.map((v, j) => R('m' + i + j, 500 + j * 76, 110 + i * 76, 68, 68, String(v), { e: e && i === e[0] && j === e[1] ? 'a' : v ? 'v' : 'h' })))];
A['g-idea:2'] = [
  s('Este grafo hay que guardarlo en código. Hay <b>dos formas</b>.', grafo({ A: [290, 80], B: [510, 80], C: [400, 260] }, 'AB AC CA CB', { dir: 1, todo: 'v', q: { AC: 22, CA: 22 } })),
  s('<b>Matriz</b>: fila = de dónde sale, columna = a dónde llega. El 1 dice que hay arco.', g3({ n: { A: 'a' }, a: { AC: 'a' } }), matriz([0, 2])),
  s('Saber si son vecinos es <b>inmediato</b>, pero ocupa <b>n²</b> aunque haya pocos arcos. Con pesos, guardas el peso en vez de 1.', g3(), matriz()),
  s('<b>Lista</b>: cada vértice guarda solo sus arcos. Ocupa lo justo, y es <b>la que se usó en clase</b>.', g3({ n: { A: 'a', C: 'v' } }), [['A', ['B', 'C'], 'a'], ['B', [], ''], ['C', ['A', 'B'], 'v']].map(([v, l, e], i) => [R('v' + v, 450, 80 + i * 90, 66, 62, v, { e: e }), l.map((w, j) => [L(j ? 590 + 30 : 485, 80 + i * 90, j ? 655 : 548, 80 + i * 90, { d: 1 }), R('w' + v + w, 585 + j * 108, 80 + i * 90, 66, 54, w)])])),
];
const GR = { A: [80, 170], B: [280, 60], C: [280, 320], D: [280, 190], H: [530, 150], R: [530, 320], T: [710, 230] };
const gr = (o) => grafo(GR, 'DB DC BH AB CR HD HA HT RH', Object.assign({ dir: 1 }, o));
A['g-recorridos:0'] = [
  s('<b>Anchura</b>: como una onda en el agua. Primero los vecinos de D...', gr({ n: { D: 'a', B: 'ok', C: 'ok' }, tag: { D: '1.º', B: '2.º', C: '3.º' }, a: { DB: 'ok', DC: 'ok' } })),
  s('...luego los vecinos de ellos, y así. Orden: <b>D B C H R A T</b>.', gr({ n: { D: 'v', B: 'v', C: 'v', H: 'ok', R: 'ok', A: 'a', T: 'a' }, tag: { D: '1.º', B: '2.º', C: '3.º', H: '4.º', R: '5.º', A: '6.º', T: '7.º' } })),
  s('Usa una <b>cola</b>: sale el que llegó primero, como en el banco.', ['B', 'C', 'H'].map((v, i) => persona(v, 270 + i * 120, 200, { e: i ? '' : 'a', sub: v })), L(232, 200, 130, 200, { d: 1, e: 'a' }), T(180, 160, 'sale', 'sub'), L(660, 200, 560, 200, { d: 1 }), T(620, 160, 'entra', 'sub')),
  s('<b>Profundidad</b>: sigues un camino <b>hasta el fondo</b> y luego regresas. D, C, R, H...', gr({ n: { D: 'a', C: 'a', R: 'a', H: 'a' }, a: { DC: 'a', CR: 'a', RH: 'a' }, tag: { D: '1.º', C: '2.º', R: '3.º', H: '4.º' } })),
  s('Usa una <b>pila</b>: sale el último que entró, como los platos.', rango(3, (i) => R('pl' + i, 400, 270 - i * 52, 250, 42, ['B', 'A', 'T'][i], { e: i === 2 ? 'a' : '', rx: 21 })), L(540, 160, 620, 80, { d: 1, q: -20, e: 'a' }), T(660, 60, 'sale', 'sub')),
  s('El código es casi igual. Solo cambia <b>de dónde sacas</b>.', R('c', 250, 170, 250, 90, 'remove(0)', { e: 'a', sub: 'anchura: el primero' }), R('p', 560, 170, 250, 90, 'el último', { e: 'v', sub: 'profundidad' })),
];
const CX = { B: [300, 80], S: [480, 160], C: [300, 260], F: [130, 80], H: [60, 240] };
const cx = (a, o) => grafo(CX, a, Object.assign({ dir: 1 }, o));
A['g-conexas:0'] = [
  s('<b>No dirigido</b>: recorre desde cualquiera. Si visitaste a todos, es conexo.', grafo(P4, 'AB AC BD', { todo: 'ok', todas: 'ok' })),
  s('Si alguien quedó fuera, lo visitado es una <b>componente conexa</b>. Repites desde uno no visitado.', grafo({ A: [150, 90], B: [300, 90], C: [225, 250], D: [520, 100], E: [650, 220] }, 'AB AC DE', { n: { A: 'a', B: 'a', C: 'a', D: 'v', E: 'v' } }), T(225, 330, 'componente 1', 'sub'), T(590, 330, 'componente 2', 'sub')),
  s('<b>Dirigido</b>, desde B. Primero: ¿a quién <b>llego</b>? Son los <b>descendientes</b>.', cx('BS SC CB FB HF', { n: { B: 'a', S: 'ok', C: 'ok' }, a: { BS: 'ok', SC: 'ok' } }), T(640, 170, 'D = B, S, C', 'fuerte ok')),
  s('Luego <b>inviertes las flechas</b> y recorres otra vez: son los <b>ascendientes</b>, los que llegan a B.', cx('SB CS BC BF FH', { n: { B: 'a', S: 'v', C: 'v', F: 'v', H: 'v' }, todas: 'a' }), T(660, 170, 'A = B, C, S, F, H', 'fuerte')),
  s('Los que están <b>en los dos</b> forman la componente fuertemente conexa: <b>D ∩ A</b>.', cx('BS SC CB FB HF', { n: { B: 'ok', S: 'ok', C: 'ok', F: 'f', H: 'f' }, a: { BS: 'ok', SC: 'ok', CB: 'ok' } }), T(640, 170, 'D ∩ A = B, S, C', 'fuerte ok')),
];
C['g-idea:3'] = [[grafo({ A: [270, 150], B: [430, 150] }, '', {}), N('C', 590, 150, { e: 'ok', tag: 'nuevo' })], [N('A', 270, 150, { e: 'a', tag: 'ivo' }), N('B', 550, 150, { e: 'a', tag: 'ivd' })], grafo({ A: [270, 150], B: [550, 150] }, 'AB5', { dir: 1, n: { A: 'a' }, a: { AB: 'a' } }), grafo({ A: [270, 150], B: [550, 150] }, 'AB5 BA5', { dir: 1, q: { AB: 40, BA: 40 }, a: { AB: 'a', BA: 'ok' } })];
C['g-recorridos:2'] = [[gr({ n: { D: 'a' } })], gr({ n: { D: 'ok' }, tag: { D: '1.º' } }), gr({ n: { D: 'ok', B: 'a', C: 'a' }, a: { DB: 'a', DC: 'a' }, tag: { D: '1.º', B: 'a la cola', C: 'a la cola' } })];
Q['g-conexas:2'] = cx('BS SC CB FB HF', { n: { B: 'a' } });

/* Algoritmos de grafos */
const PG = { A: [70, 200], B: [270, 75], C: [270, 325], D: [500, 240], E: [530, 65], F: [730, 225] };
const AP = 'AB3 AC4 BD2 BE5 CD2 CE3 DE14 DF8', AD = 'AB3 AC4 BD5 BE5 CE3 CD10 CF6 ED7 FD2';
const pr = (o) => grafo(PG, AP, o), dj = (o) => grafo(PG, AD, Object.assign({ dir: 1, q: { CF: 50 } }, o));
const ok = (...x) => Object.fromEntries(x.map((k) => [k, 'ok']));
A['g-prim:0'] = [
  s('Quieres dar luz a todas las casas con <b>el menor cable posible</b>.', [['1', 160, 110], ['2', 380, 80], ['3', 620, 130], ['4', 260, 270], ['5', 520, 280]].map(([i, x, y]) => casa(i, x, y, { e: 'v' })), L(200, 105, 340, 85, { e: 'ok' }), L(420, 88, 582, 122, { e: 'ok' }), L(365, 125, 280, 228, { e: 'ok' }), L(305, 275, 480, 280, { e: 'ok' })),
  s('Eso es un <b>árbol de expansión mínima</b>: con n vértices usas <b>n − 1 arcos</b> y ningún ciclo.', pr({ n: ok('A', 'B', 'C', 'D', 'E', 'F'), a: Object.assign({ AC: 'f', BE: 'f', DE: 'f' }, ok('AB', 'BD', 'CD', 'CE', 'DF')) })),
  s('<b>Prim</b> crece como una mancha. W es lo que ya tienes: de los arcos que salen, tomas <b>el más barato</b>.', pr({ n: { A: 'a' }, a: { AB: 'ok', AC: 'a' }, tag: { A: 'W' } })),
  s('Ahora salen más arcos. El más barato es BD, con 2. Y así hasta tenerlos a todos.', pr({ n: { A: 'a', B: 'a', D: 'ok' }, a: { AB: 'a', BD: 'ok' } })),
  s('Solo sirve en grafos <b>no dirigidos</b>, <b>valorados</b> y sin pesos negativos.', grafo({ A: [270, 150], B: [530, 150] }, 'AB3', { todo: 'ok' })),
];
A['g-kruskal:0'] = [
  s('Prim elige vértices. <b>Kruskal elige arcos.</b> Todos empiezan sueltos: 6 componentes.', grafo(PG, '', { todo: 'v' })),
  s('Toma el arco <b>más barato de todos</b>, esté donde esté.', grafo(PG, 'BD2', { n: ok('B', 'D'), a: ok('BD') })),
  s('Si une dos grupos distintos, <b>se queda</b>.', grafo(PG, 'BD2 CD2 AB3 CE3', { n: ok('A', 'B', 'C', 'D', 'E'), todas: 'ok' })),
  s('Si los dos extremos ya están en el mismo grupo, <b>se descarta</b>: haría un ciclo.', grafo(PG, 'BD2 CD2 AB3 CE3 AC4', { n: Object.assign(ok('B', 'D', 'E'), { A: 'mal', C: 'mal' }), a: Object.assign(ok('BD', 'CD', 'AB', 'CE'), { AC: 'mal' }) })),
  s('Termina con <b>n − 1 arcos</b>. En clase fue solo con diapositivas: practícalo en papel.', grafo(PG, 'BD2 CD2 AB3 CE3 DF8', { todo: 'ok', todas: 'ok' })),
];
A['g-dijkstra:0'] = [
  s('Como el GPS: desde <b>A</b>, la distancia más corta a <b>todos</b>.', dj({ n: { A: 'a' } })),
  s('El inicio vale <b>0</b> y los demás, <b>infinito</b>: todavía no sabes llegar.', dj({ n: { A: 'a' }, tag: { A: '0', B: '∞', C: '∞', D: '∞', E: '∞', F: '∞' } })),
  s('Tomas <b>el menos lejos</b> y actualizas a sus vecinos. B queda en 3 y C en 4.', dj({ n: { A: 'ok', B: 'a', C: 'a' }, a: { AB: 'a', AC: 'a' }, tag: { A: '0', B: '3', C: '4', D: '∞', E: '∞', F: '∞' } })),
  s('A E se llega por B con 8. Pero por C cuesta 4 + 3 = <b>7</b>: <b>mejora</b>, y anotas que vienes de C.', dj({ n: { A: 'ok', B: 'ok', C: 'ok', E: 'a' }, a: { CE: 'ok', BE: 'f' }, tag: { A: '0', B: '3', C: '4', D: '8', E: '7', F: '10' } })),
  s('Para armar el camino sigues los <b>predecesores hacia atrás</b>: E viene de C, y C de A.', dj({ n: { A: 'ok', C: 'ok', E: 'ok' }, a: { CE: 'ok', AC: 'ok' }, tag: { A: '0', C: 'de A', E: 'de C' } })),
  s('Para <b>todos con todos</b> está Floyd-Warshall. En clase solo se mencionó.', dj({ todo: 'v' })),
];
C['g-prim:2'] = [grafo(PG, '', { n: { A: 'a' } }), pr({ n: { A: 'a' }, a: { AB: 'a', AC: 'a' } }), pr({ n: { A: 'a' }, a: { AB: 'ok' } }), pr({ n: { A: 'a', B: 'ok' }, a: { AB: 'ok' } })];
C['g-dijkstra:2'] = [dj({ n: { A: 'a' }, tag: { A: '0' } }), dj({ n: { A: 'ok', B: 'a' }, tag: { A: '0', B: '3', C: '4' } }), dj({ n: { A: 'ok', C: 'a' }, a: { CE: 'a' }, tag: { C: '4', E: '4 + 3' } }), dj({ n: { A: 'ok', C: 'ok', E: 'ok' }, a: { CE: 'ok' }, tag: { C: '4', E: '7, de C' } })];
Q['g-kruskal:2'] = grafo({ A: [180, 90], B: [360, 270], C: [540, 90], D: [720, 200] }, 'AB1 BC2 AC3 CD4', {});
Q['g-dijkstra:4'] = [R('p', 220, 70, 180, 60, 'Prim', { e: 'a' }), R('d', 580, 70, 220, 60, 'Dijkstra', { e: 'v' }), grafo({ A: [110, 210], B: [330, 210] }, 'AB3', {}), N('C', 470, 210, { tag: '4' }), N('E', 690, 210, { tag: '¿?' }), L(499, 210, 657, 210, { d: 1, p: '3' })];

const mini = {
  0: hash7(['', 7, '', 10], { 1: 'v', 3: 'a' }, { idx: false }), 1: arbol(['', 'a', 'b'].map((x, i) => ['•', '· ', ' ·'][i]), { e: { '•': 'a', '· ': 'v', ' ·': 'v' }, dx: 70 }),
  2: arbol([5, 3, 8], { e: { 5: 'a' }, dx: 70 }), 3: arbol([5, 3, 8], { todo: 'v', tag: { 5: '0' }, dx: 70 }),
  4: [rango(3, (i) => R('s' + i, 300, 110 + i * 62, 66, 54, '', { e: i === 1 ? 'a' : 'v' })), L(335, 172, 400, 172, { d: 1 }), N('1', 440, 172, { t: '', r: 24 })],
  5: arbol([1, 5, 3], { e: { 1: 'a' }, dx: 70 }), 6: [N('c', 400, 90, { e: 'a' }), N('a', 350, 180, { doble: 1 }), N('o', 450, 180, { doble: 1 }), L(386, 115, 364, 154), L(414, 115, 436, 154)],
  7: grafo({ A: [330, 90], B: [470, 90], C: [400, 200] }, 'AB BC CA', { e: 1, n: { A: 'a' }, todo: 'v' }), 8: grafo({ A: [320, 190], B: [400, 80], C: [480, 190] }, 'AB BC AC', { n: { A: 'a', C: 'ok' }, a: { AB: 'a', BC: 'a' } }),
};
/* Más láminas de teoría */
const va = (k, pos, ...d) => A[k].splice(pos, 0, s(...d));
va('hash-idea:0', 1, '¿Y si usas la <b>clave como posición</b>? Funcionaría, pero el arreglo sería gigante.', fila(['', '', '…', 'Ana', '…', ''], { w: 120, e: { 2: 'f', 3: 'a', 4: 'f' }, sub: { 0: '0', 1: '1', 2: ' ', 3: '912345678', 4: ' ', 5: '999999999' }, k: 'g' }), T(400, 100, 'Mil millones de casillas para 6 personas', 'fuerte mal'));
va('hash-idea:0', 4, '<b>Guardar, buscar y eliminar</b> usan la misma cuenta.', ['guardar 24', 'buscar 24', 'eliminar 24'].map((t, i) => [burbuja(150, 90 + i * 100, t), L(236, 90 + i * 100, 322, 174 + i * 16, { d: 1 })]), R('h', 400, 190, 140, 80, '24 % 7', { e: 'v' }), L(474, 190, 586, 190, { d: 1, e: 'a' }), R('k3', 640, 190, 92, 92, '24', { e: 'ok', sub: 'cubeta 3' }));
A['hash-idea:2'][0].c = '<b>Aritmética modular</b>: divides la clave para B y usas <b>lo que sobra</b>. Es la que más se usa.';
A['hash-idea:2'][0].d = [R('a', 190, 80, 130, 76, '24'), T(310, 80, '% 7', 'grande'), T(395, 80, '=', 'grande'), R('b', 500, 80, 110, 76, '3', { e: 'a', sub: 'cubeta' }), rango(24, (i) => R('p' + i, 62 + i * 27 + Math.floor(i / 7) * 18, 225, 21, 40, '', { e: i >= 21 ? 'a' : 'v', rx: 6 })), [0, 1, 2].map((i) => T(143 + i * 207, 275, '7', 'sub')), T(720, 275, 'sobran 3', 'fuerte')];
va('hash-idea:2', 1, 'El resto <b>siempre cabe en la tabla</b>: con B = 7 solo puede dar de 0 a 6.', fila([14, 15, 16, 17, 18, 19, 20], { y: 90, idx: false, k: 'x', e: { 3: 'v' } }), T(90, 156, '% 7', 'fuerte'), rango(7, (i) => L(166 + i * 78, 130, 166 + i * 78, 182, { d: 1, e: i === 3 ? 'a' : '' })), fila([0, 1, 2, 3, 4, 5, 6], { y: 222, idx: false, k: 'r', e: { 3: 'a' } }));
va('hash-idea:2', 2, 'Conviene que <b>B sea primo</b>: las claves se reparten mejor.', T(130, 80, 'B = 10', 'fuerte'), fila(['10 20 30', '', '', '', '', '', '', '', '', ''].slice(0, 1), { x: 270, y: 80, w: 140, k: 'm', e: { 0: 'mal' } }), fila(['', '', '', '', '', '', '', '', ''], { x: 535, y: 80, w: 44, k: 'mm', sub: rango(9, (i) => String(i + 1)) }), T(130, 220, 'B = 7', 'fuerte'), fila(['', '', 30, 10, '', '', 20], { x: 465, y: 220, w: 76, k: 'q', e: { 2: 'ok', 3: 'ok', 6: 'ok' } }));
va('hash-colision:0', 6, 'Si llegas al final, <b>das la vuelta</b> y sigues desde la 0.', hash7([13, '', '', '', '', '', 6], { 0: 'a', 6: 'v' }), burbuja(634, 60, '13 % 7 = 6'), L(634, 88, 634, 158, { d: 1, e: 'mal' }), L(630, 258, 168, 258, { d: 1, q: -70, e: 'a' }), T(400, 330, '(6 + 1) % 7 = 0', 'fuerte'));
va('hash-colision:0', 7, '¿Cuál es mejor? <b>Depende</b>: cada uno gana algo y pierde algo.', R('ha', 220, 90, 270, 70, 'Hashing abierto', { e: 'v' }), T(220, 165, 'Nunca se llena', 'fuerte ok'), T(220, 205, 'Usa listas aparte', 'sub'), R('hc', 570, 90, 270, 70, 'Hashing cerrado', { e: 'a' }), T(570, 165, 'Todo en un arreglo', 'fuerte ok'), T(570, 205, 'Caben máximo B datos', 'sub'));
va('hash-add:0', 3, 'Guardar es una sola pregunta que se repite: <b>¿está libre?</b>', R('pr', 400, 80, 300, 64, '¿Está libre la cubeta?', { e: 'a' }), L(320, 116, 200, 188, { d: 1, e: 'ok' }), L(400, 116, 400, 188, { d: 1 }), L(480, 116, 600, 188, { d: 1 }), T(215, 145, 'sí', 'fuerte ok'), T(650, 135, 'no, es otra clave', 'fuerte'), R('si', 170, 225, 180, 64, 'guarda, n++', { e: 'ok' }), R('mi', 395, 225, 230, 64, 'misma clave: sal'), R('no', 630, 225, 200, 64, 'i++ y otra vez', { e: 'v' }));
va('hash-buscar:0', 2, '¿Y si <b>no está</b>? Necesitas saber cuándo rendirte.', hash7(['', '', '', 10, 3, 17, ''], { 3: 'v', 4: 'v', 5: 'v', 6: 'mal' }), burbuja(240, 70, '¿24?'), L(276, 82, 392, 158, { d: 1 }), rango(3, (i) => L(404 + i * 78, 160, 474 + i * 78, 160, { d: 1, q: -40, e: i === 2 ? 'mal' : 'a' })), T(634, 90, 'vacía: no está', 'fuerte mal'));
A['heap-encolar:0'] = [
  s('Llega el <b>5</b>. Entra <b>al final</b>, en el primer lugar libre.', arbol([25, [40, 5], 30], { y: 45, dy: 78, e: { 5: 'a' }, tag: { 5: 'nuevo' } }), arr([25, 40, 30, 5], { 3: 'a' })),
  s('¿Le gana a su padre? Sí: <b>cambian de lugar</b>.', arbol([25, [5, 40], 30], { y: 45, dy: 78, e: { 5: 'a', 40: 'v' }, l: ['5-40'] }), arr([25, 5, 30, 40], { 1: 'a', 3: 'v' })),
  s('Vuelve a comparar. También le gana al 25: <b>llegó arriba</b>.', arbol([5, [25, 40], 30], { y: 45, dy: 78, e: { 5: 'ok', 25: 'v' }, l: ['5-25'] }), arr([5, 25, 30, 40], { 0: 'ok', 1: 'v' })),
];
window.LAMINAS = A; window.DIB_CODIGO = C; window.DIB_QUIZ = Q; window.MINI = mini;
})();
