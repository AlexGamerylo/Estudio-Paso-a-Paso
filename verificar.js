const fs = require('fs');
const path = require('path');
const { cargar } = require('./cargar');
const { conJava } = require('./servidor');

(async () => {
  const { EJ, LECCIONES } = cargar();
  const fallas = [];
  const usados = new Set();
  for (const l of LECCIONES) for (const p of l.pasos) {
    if (!p.ej) continue;
    usados.add(p.ej);
    if (!EJ[p.ej]) { fallas.push(`${l.id}: no existe ${p.ej}`); continue; }
    const lineas = EJ[p.ej].solucion.split('\n');
    for (const [busca] of p.partes || []) if (!lineas.some((x) => x.includes(busca))) fallas.push(`${l.id}: no encuentro "${busca}" en ${p.ej}`);
  }
  for (const id of Object.keys(EJ)) if (!usados.has(id)) fallas.push(`${id}: no se usa en ninguna lección`);
  const esperado = {};
  const cola = Object.entries(EJ);
  const total = cola.length;
  await Promise.all([1, 2, 3, 4].map(async () => {
    while (cola.length) {
      const [id, e] = cola.shift();
      for (const [re, consejo] of e.claves) if (!re.test(e.solucion)) fallas.push(`${id}: la solución no cumple "${consejo}"`);
      const r = await conJava(e, e.solucion, true);
      if (!r.compila || r.aviso) fallas.push(`${id}: ${JSON.stringify(r)}`);
      else esperado[id] = r.salida;
      const h = await conJava(e, e.sol.replace(/«[^»]*»/g, '____'), false);
      if (h.compila) fallas.push(`${id}: la versión con huecos compila sin llenarla`);
      else if (!h.errores.some((x) => x.dentro)) fallas.push(`${id}: los errores no caen en el código del estudiante`);
    }
  }));
  const orden = Object.fromEntries(Object.keys(EJ).filter((k) => k in esperado).map((k) => [k, esperado[k]]));
  if (!fallas.length) fs.writeFileSync(path.join(__dirname, 'publico', 'esperado.js'), 'window.ESPERADO = ' + JSON.stringify(orden, null, 1) + ';\n');
  if (process.argv.includes('--ver')) for (const k in orden) console.log(`== ${k}\n${orden[k]}`);
  console.log(`${LECCIONES.length} lecciones, ${total} ejercicios, ${fallas.length} fallas`);
  fallas.forEach((f) => console.log('- ' + f));
  process.exit(fallas.length ? 1 : 0);
})();
