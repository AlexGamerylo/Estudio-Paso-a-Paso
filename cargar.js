const fs = require('fs');
const path = require('path');
const vm = require('vm');

function cargar() {
  const dir = path.join(__dirname, 'publico', 'lecciones');
  const ctx = {};
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
    vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });
  }
  return { EJ: ctx.window.EJ, LECCIONES: ctx.window.LECCIONES, UNIDADES: ctx.window.UNIDADES };
}

module.exports = { cargar };
