(function (raiz) {
  'use strict';

  /* ========================================================================
   * Utilidades puras (sin DOM)
   * ====================================================================== */

  function clonarBin(nodo) {
    if (!nodo) return null;
    const copia = { clave: nodo.clave, izq: clonarBin(nodo.izq), der: clonarBin(nodo.der) };
    if (nodo.etiqueta !== undefined) copia.etiqueta = nodo.etiqueta;
    if (nodo.fe !== undefined) copia.fe = nodo.fe;
    return copia;
  }

  function preordenBin(nodo, acc) {
    const out = acc || [];
    if (!nodo) return out;
    out.push(nodo.clave);
    preordenBin(nodo.izq, out);
    preordenBin(nodo.der, out);
    return out;
  }

  function inordenBin(nodo, acc) {
    const out = acc || [];
    if (!nodo) return out;
    inordenBin(nodo.izq, out);
    out.push(nodo.clave);
    inordenBin(nodo.der, out);
    return out;
  }

  function postordenBin(nodo, acc) {
    const out = acc || [];
    if (!nodo) return out;
    postordenBin(nodo.izq, out);
    postordenBin(nodo.der, out);
    out.push(nodo.clave);
    return out;
  }

  function alturaBin(nodo) {
    if (!nodo) return 0;
    return 1 + Math.max(alturaBin(nodo.izq), alturaBin(nodo.der));
  }

  function feBin(nodo) {
    if (!nodo) return 0;
    return alturaBin(nodo.der) - alturaBin(nodo.izq);
  }

  function anotarFe(nodo) {
    if (!nodo) return null;
    const copia = {
      clave: nodo.clave,
      fe: feBin(nodo),
      izq: anotarFe(nodo.izq),
      der: anotarFe(nodo.der)
    };
    return copia;
  }

  function insertarBstDirecto(raizNodo, clave) {
    if (!raizNodo) return { clave: clave, izq: null, der: null };
    let actual = raizNodo;
    while (true) {
      if (clave === actual.clave) return raizNodo;
      if (clave < actual.clave) {
        if (!actual.izq) {
          actual.izq = { clave: clave, izq: null, der: null };
          return raizNodo;
        }
        actual = actual.izq;
      } else {
        if (!actual.der) {
          actual.der = { clave: clave, izq: null, der: null };
          return raizNodo;
        }
        actual = actual.der;
      }
    }
  }

  function construirBst(claves) {
    let r = null;
    for (let i = 0; i < claves.length; i++) {
      r = insertarBstDirecto(r, claves[i]);
    }
    return r;
  }

  function clonarTrie(nodo) {
    const hijos = {};
    const letras = Object.keys(nodo.hijos).sort();
    for (let i = 0; i < letras.length; i++) {
      hijos[letras[i]] = clonarTrie(nodo.hijos[letras[i]]);
    }
    return {
      id: nodo.id,
      letra: nodo.letra,
      fin: nodo.fin,
      hijos: hijos
    };
  }

  function palabrasTrie(nodo, prefijo, acc) {
    const out = acc || [];
    if (nodo.fin) out.push(prefijo);
    const letras = Object.keys(nodo.hijos).sort();
    for (let i = 0; i < letras.length; i++) {
      palabrasTrie(nodo.hijos[letras[i]], prefijo + letras[i], out);
    }
    return out;
  }

  function infijaExpr(nodo) {
    if (!nodo) return '';
    if (!nodo.izq && !nodo.der) return String(nodo.clave);
    return '(' + infijaExpr(nodo.izq) + nodo.clave + infijaExpr(nodo.der) + ')';
  }

  function asegurarFinal(cuadros, resultado) {
    if (!cuadros.length) {
      cuadros.push({ tipo: 'vacio', texto: 'Sin pasos para mostrar.', resultado: resultado });
    } else {
      cuadros[cuadros.length - 1].resultado = resultado;
    }
    return cuadros;
  }

  /* ========================================================================
   * 1. Árbol Binario de Búsqueda (BST)
   * ====================================================================== */

  function pasosArbol(spec) {
    const claves = Array.isArray(spec.claves) ? spec.claves.slice() : [];
    const modo = spec.modo || 'preorden';
    const cuadros = [];

    if (modo === 'insertar') {
      let arbol = null;
      if (claves.length === 0) {
        cuadros.push({
          tipo: 'arbol',
          arbol: null,
          actual: null,
          visitados: [],
          texto: 'El árbol está vacío. Agrega una clave para comenzar.'
        });
        return asegurarFinal(cuadros, []);
      }

      for (let i = 0; i < claves.length; i++) {
        const c = claves[i];
        if (!arbol) {
          arbol = { clave: c, izq: null, der: null };
          cuadros.push({
            tipo: 'arbol',
            arbol: clonarBin(arbol),
            actual: c,
            visitados: [],
            texto: 'Insertar ' + c + ': el árbol está vacío, así que ' + c + ' pasa a ser la raíz.'
          });
          continue;
        }
        let actual = arbol;
        const visitados = [];
        let insertado = false;
        while (actual) {
          if (c === actual.clave) {
            cuadros.push({
              tipo: 'arbol',
              arbol: clonarBin(arbol),
              actual: actual.clave,
              visitados: visitados.slice(),
              texto: 'Insertar ' + c + ': ya existe en el árbol, se ignora.'
            });
            insertado = true;
            break;
          }
          if (c < actual.clave) {
            cuadros.push({
              tipo: 'arbol',
              arbol: clonarBin(arbol),
              actual: actual.clave,
              visitados: visitados.slice(),
              texto: 'Insertar ' + c + ': ' + c + ' < ' + actual.clave + ', baja a la izquierda.'
            });
            visitados.push(actual.clave);
            if (!actual.izq) {
              actual.izq = { clave: c, izq: null, der: null };
              cuadros.push({
                tipo: 'arbol',
                arbol: clonarBin(arbol),
                actual: c,
                visitados: visitados.slice(),
                texto: 'Se inserta ' + c + ' como hijo izquierdo de ' + actual.clave + '.'
              });
              insertado = true;
              break;
            }
            actual = actual.izq;
          } else {
            cuadros.push({
              tipo: 'arbol',
              arbol: clonarBin(arbol),
              actual: actual.clave,
              visitados: visitados.slice(),
              texto: 'Insertar ' + c + ': ' + c + ' > ' + actual.clave + ', baja a la derecha.'
            });
            visitados.push(actual.clave);
            if (!actual.der) {
              actual.der = { clave: c, izq: null, der: null };
              cuadros.push({
                tipo: 'arbol',
                arbol: clonarBin(arbol),
                actual: c,
                visitados: visitados.slice(),
                texto: 'Se inserta ' + c + ' como hijo derecho de ' + actual.clave + '.'
              });
              insertado = true;
              break;
            }
            actual = actual.der;
          }
        }
        if (!insertado) {
          cuadros.push({
            tipo: 'arbol',
            arbol: clonarBin(arbol),
            actual: null,
            visitados: [],
            texto: 'No se pudo insertar ' + c + '.'
          });
        }
      }
      return asegurarFinal(cuadros, preordenBin(arbol));
    }

    const arbol = construirBst(claves);

    if (modo === 'preorden' || modo === 'inorden' || modo === 'postorden') {
      if (!arbol) {
        cuadros.push({
          tipo: 'arbol',
          arbol: null,
          actual: null,
          visitados: [],
          orden: [],
          texto: 'El árbol está vacío.'
        });
        return asegurarFinal(cuadros, []);
      }
      const orden = [];
      const etiquetasModo = {
        preorden: 'Preorden (raíz, izquierda, derecha)',
        inorden: 'Inorden (izquierda, raíz, derecha)',
        postorden: 'Postorden (izquierda, derecha, raíz)'
      };
      const recorrer = function (nodo) {
        if (!nodo) return;
        const visitar = function () {
          orden.push(nodo.clave);
          cuadros.push({
            tipo: 'arbol',
            arbol: clonarBin(arbol),
            actual: nodo.clave,
            visitados: orden.slice(0, -1),
            orden: orden.slice(),
            texto: etiquetasModo[modo] + ': se visita ' + nodo.clave + '. Recorrido: [' + orden.join(', ') + '].'
          });
        };
        if (modo === 'preorden') {
          visitar();
          recorrer(nodo.izq);
          recorrer(nodo.der);
        } else if (modo === 'inorden') {
          recorrer(nodo.izq);
          visitar();
          recorrer(nodo.der);
        } else {
          recorrer(nodo.izq);
          recorrer(nodo.der);
          visitar();
        }
      };
      recorrer(arbol);
      return asegurarFinal(cuadros, orden);
    }

    if (modo === 'buscar') {
      const objetivo = spec.objetivo;
      const camino = [];
      if (!arbol) {
        cuadros.push({
          tipo: 'arbol',
          arbol: null,
          actual: null,
          visitados: [],
          texto: 'El árbol está vacío. No se encontró ' + objetivo + '.'
        });
        return asegurarFinal(cuadros, { encontrado: false, camino: [] });
      }
      let actual = arbol;
      let encontrado = false;
      while (actual) {
        camino.push(actual.clave);
        if (objetivo === actual.clave) {
          encontrado = true;
          cuadros.push({
            tipo: 'arbol',
            arbol: clonarBin(arbol),
            actual: actual.clave,
            visitados: camino.slice(0, -1),
            encontrado: true,
            texto: 'Compara ' + objetivo + ' con ' + actual.clave + ': coinciden. Clave encontrada.'
          });
          break;
        } else if (objetivo < actual.clave) {
          cuadros.push({
            tipo: 'arbol',
            arbol: clonarBin(arbol),
            actual: actual.clave,
            visitados: camino.slice(0, -1),
            texto: 'Compara ' + objetivo + ' con ' + actual.clave + ': ' + objetivo + ' < ' + actual.clave + ', va a la izquierda.'
          });
          actual = actual.izq;
        } else {
          cuadros.push({
            tipo: 'arbol',
            arbol: clonarBin(arbol),
            actual: actual.clave,
            visitados: camino.slice(0, -1),
            texto: 'Compara ' + objetivo + ' con ' + actual.clave + ': ' + objetivo + ' > ' + actual.clave + ', va a la derecha.'
          });
          actual = actual.der;
        }
      }
      if (!encontrado) {
        cuadros.push({
          tipo: 'arbol',
          arbol: clonarBin(arbol),
          actual: null,
          visitados: camino.slice(),
          encontrado: false,
          texto: 'Se llegó a una rama vacía. ' + objetivo + ' no está en el árbol.'
        });
      }
      return asegurarFinal(cuadros, { encontrado: encontrado, camino: camino });
    }

    if (modo === 'eliminar') {
      const objetivo = spec.objetivo;
      let raizElim = clonarBin(arbol);
      if (!raizElim) {
        cuadros.push({
          tipo: 'arbol',
          arbol: null,
          actual: null,
          visitados: [],
          texto: 'El árbol está vacío. No se puede eliminar ' + objetivo + '.'
        });
        return asegurarFinal(cuadros, []);
      }

      let padre = null;
      let actual = raizElim;
      let esIzq = false;
      const camino = [];

      while (actual && actual.clave !== objetivo) {
        camino.push(actual.clave);
        if (objetivo < actual.clave) {
          cuadros.push({
            tipo: 'arbol',
            arbol: clonarBin(raizElim),
            actual: actual.clave,
            visitados: camino.slice(0, -1),
            texto: 'Buscando ' + objetivo + ': ' + objetivo + ' < ' + actual.clave + ', baja a la izquierda.'
          });
          padre = actual;
          actual = actual.izq;
          esIzq = true;
        } else {
          cuadros.push({
            tipo: 'arbol',
            arbol: clonarBin(raizElim),
            actual: actual.clave,
            visitados: camino.slice(0, -1),
            texto: 'Buscando ' + objetivo + ': ' + objetivo + ' > ' + actual.clave + ', baja a la derecha.'
          });
          padre = actual;
          actual = actual.der;
          esIzq = false;
        }
      }

      if (!actual) {
        cuadros.push({
          tipo: 'arbol',
          arbol: clonarBin(raizElim),
          actual: null,
          visitados: camino.slice(),
          texto: 'No se encontró ' + objetivo + ' en el árbol. No hay cambios.'
        });
        return asegurarFinal(cuadros, preordenBin(raizElim));
      }

      cuadros.push({
        tipo: 'arbol',
        arbol: clonarBin(raizElim),
        actual: actual.clave,
        visitados: camino.slice(),
        texto: 'Se encontró ' + objetivo + '.'
      });

      if (!actual.izq && !actual.der) {
        if (!padre) {
          raizElim = null;
        } else if (esIzq) {
          padre.izq = null;
        } else {
          padre.der = null;
        }
        cuadros.push({
          tipo: 'arbol',
          arbol: clonarBin(raizElim),
          actual: null,
          visitados: camino.slice(),
          texto: objetivo + ' es una hoja, así que se quita directamente.'
        });
      } else if (actual.izq) {
        let padrePred = actual;
        let pred = actual.izq;
        const rutaPred = camino.concat([actual.clave]);
        cuadros.push({
          tipo: 'arbol',
          arbol: clonarBin(raizElim),
          actual: pred.clave,
          visitados: rutaPred.slice(),
          texto: objetivo + ' tiene subárbol izquierdo: busca el mayor de los menores (uno a la izquierda y todo a la derecha).'
        });
        while (pred.der) {
          rutaPred.push(pred.clave);
          padrePred = pred;
          pred = pred.der;
          cuadros.push({
            tipo: 'arbol',
            arbol: clonarBin(raizElim),
            actual: pred.clave,
            visitados: rutaPred.slice(),
            texto: 'Avanza a la derecha hasta ' + pred.clave + '.'
          });
        }
        const claveCopiada = pred.clave;
        actual.clave = claveCopiada;
        if (padrePred === actual) {
          actual.izq = pred.izq;
        } else {
          padrePred.der = pred.izq;
        }
        cuadros.push({
          tipo: 'arbol',
          arbol: clonarBin(raizElim),
          actual: claveCopiada,
          visitados: camino.slice(),
          texto: 'Se copia el mayor de los menores (' + claveCopiada + ') en el lugar de ' + objetivo + ' y su nodo anterior se reemplaza por su hijo izquierdo.'
        });
      } else {
        let padreSucc = actual;
        let succ = actual.der;
        const rutaSucc = camino.concat([actual.clave]);
        cuadros.push({
          tipo: 'arbol',
          arbol: clonarBin(raizElim),
          actual: succ.clave,
          visitados: rutaSucc.slice(),
          texto: objetivo + ' solo tiene subárbol derecho: busca el menor de los mayores (uno a la derecha y todo a la izquierda).'
        });
        while (succ.izq) {
          rutaSucc.push(succ.clave);
          padreSucc = succ;
          succ = succ.izq;
          cuadros.push({
            tipo: 'arbol',
            arbol: clonarBin(raizElim),
            actual: succ.clave,
            visitados: rutaSucc.slice(),
            texto: 'Avanza a la izquierda hasta ' + succ.clave + '.'
          });
        }
        const claveCopiada = succ.clave;
        actual.clave = claveCopiada;
        if (padreSucc === actual) {
          actual.der = succ.der;
        } else {
          padreSucc.izq = succ.der;
        }
        cuadros.push({
          tipo: 'arbol',
          arbol: clonarBin(raizElim),
          actual: claveCopiada,
          visitados: camino.slice(),
          texto: 'Se copia el menor de los mayores (' + claveCopiada + ') en el lugar de ' + objetivo + ' y su nodo anterior se reemplaza por su hijo derecho.'
        });
      }

      return asegurarFinal(cuadros, preordenBin(raizElim));
    }

    if (modo === 'altura') {
      if (!arbol) {
        cuadros.push({
          tipo: 'arbol',
          arbol: null,
          actual: null,
          visitados: [],
          texto: 'El árbol está vacío. Su altura es 0.'
        });
        return asegurarFinal(cuadros, 0);
      }
      const alturas = {};
      const visitados = [];
      const anotarAlturas = function (nodo) {
        if (!nodo) return null;
        return {
          clave: nodo.clave,
          etiqueta: alturas[nodo.clave] !== undefined ? 'h=' + alturas[nodo.clave] : '',
          izq: anotarAlturas(nodo.izq),
          der: anotarAlturas(nodo.der)
        };
      };
      const calcular = function (nodo) {
        if (!nodo) return 0;
        const hIzq = calcular(nodo.izq);
        const hDer = calcular(nodo.der);
        const h = 1 + Math.max(hIzq, hDer);
        alturas[nodo.clave] = h;
        cuadros.push({
          tipo: 'arbol',
          arbol: anotarAlturas(arbol),
          actual: nodo.clave,
          visitados: visitados.slice(),
          texto: 'Nodo ' + nodo.clave + ': altura = 1 + max(' + hIzq + ', ' + hDer + ') = ' + h + '.'
        });
        visitados.push(nodo.clave);
        return h;
      };
      const total = calcular(arbol);
      return asegurarFinal(cuadros, total);
    }

    cuadros.push({
      tipo: 'arbol',
      arbol: clonarBin(arbol),
      actual: null,
      visitados: [],
      texto: 'Modo no reconocido: ' + modo + '.'
    });
    return asegurarFinal(cuadros, preordenBin(arbol));
  }

  /* ========================================================================
   * 2. Árbol AVL
   * ====================================================================== */

  function rotarDerecha(y) {
    const x = y.izq;
    const t2 = x.der;
    x.der = y;
    y.izq = t2;
    return x;
  }

  function rotarIzquierda(x) {
    const y = x.der;
    const t2 = y.izq;
    y.izq = x;
    x.der = t2;
    return y;
  }

  function pasosAvl(spec) {
    const claves = Array.isArray(spec.claves) ? spec.claves.slice() : [];
    const cuadros = [];
    const rotaciones = [];
    let raizAvl = null;

    if (claves.length === 0) {
      cuadros.push({
        tipo: 'avl',
        arbol: null,
        actual: null,
        visitados: [],
        rotaciones: [],
        texto: 'El árbol AVL está vacío.'
      });
      return asegurarFinal(cuadros, { preorden: [], rotaciones: [] });
    }

    for (let i = 0; i < claves.length; i++) {
      const c = claves[i];
      if (!raizAvl) {
        raizAvl = { clave: c, izq: null, der: null };
        cuadros.push({
          tipo: 'avl',
          arbol: anotarFe(raizAvl),
          actual: c,
          visitados: [],
          rotaciones: rotaciones.slice(),
          texto: 'Insertar ' + c + ': pasa a ser la raíz (FE = 0).'
        });
        continue;
      }

      const camino = [];
      let actual = raizAvl;
      let repetida = false;
      while (actual) {
        camino.push(actual);
        if (c === actual.clave) {
          repetida = true;
          break;
        }
        if (c < actual.clave) {
          if (!actual.izq) {
            actual.izq = { clave: c, izq: null, der: null };
            break;
          }
          actual = actual.izq;
        } else {
          if (!actual.der) {
            actual.der = { clave: c, izq: null, der: null };
            break;
          }
          actual = actual.der;
        }
      }

      if (repetida) {
        cuadros.push({
          tipo: 'avl',
          arbol: anotarFe(raizAvl),
          actual: c,
          visitados: [],
          rotaciones: rotaciones.slice(),
          texto: 'La clave ' + c + ' ya existe en el árbol AVL y se ignora.'
        });
        continue;
      }

      cuadros.push({
        tipo: 'avl',
        arbol: anotarFe(raizAvl),
        actual: c,
        visitados: camino.map(function (n) { return n.clave; }),
        rotaciones: rotaciones.slice(),
        texto: 'Se inserta ' + c + ' y se recalculan los factores de equilibrio (FE = der - izq).'
      });

      for (let k = camino.length - 1; k >= 0; k--) {
        const nodo = camino[k];
        const fe = feBin(nodo);
        if (fe === -2 || fe === 2) {
          const padre = k > 0 ? camino[k - 1] : null;
          const esHijoIzq = padre ? padre.izq === nodo : false;
          let nombre = '';
          let motivo = '';
          let nuevoSub = nodo;

          if (fe === -2) {
            const feHijo = feBin(nodo.izq);
            if (feHijo <= 0) {
              nombre = 'II';
              motivo = 'El nodo ' + nodo.clave + ' tiene FE = -2 y su hijo izquierdo ' + nodo.izq.clave + ' tiene FE = ' + feHijo + '. Se aplica rotación II (simple a la derecha).';
            } else {
              nombre = 'ID';
              motivo = 'El nodo ' + nodo.clave + ' tiene FE = -2 y su hijo izquierdo ' + nodo.izq.clave + ' tiene FE = +' + feHijo + '. Se aplica rotación ID (doble izquierda-derecha).';
            }
          } else {
            const feHijo = feBin(nodo.der);
            if (feHijo >= 0) {
              nombre = 'DD';
              motivo = 'El nodo ' + nodo.clave + ' tiene FE = +2 y su hijo derecho ' + nodo.der.clave + ' tiene FE = +' + feHijo + '. Se aplica rotación DD (simple a la izquierda).';
            } else {
              nombre = 'DI';
              motivo = 'El nodo ' + nodo.clave + ' tiene FE = +2 y su hijo derecho ' + nodo.der.clave + ' tiene FE = ' + feHijo + '. Se aplica rotación DI (doble derecha-izquierda).';
            }
          }

          rotaciones.push(nombre);
          cuadros.push({
            tipo: 'avl',
            arbol: anotarFe(raizAvl),
            actual: nodo.clave,
            visitados: [],
            rotaciones: rotaciones.slice(),
            texto: motivo
          });

          if (nombre === 'II') {
            nuevoSub = rotarDerecha(nodo);
          } else if (nombre === 'DD') {
            nuevoSub = rotarIzquierda(nodo);
          } else if (nombre === 'ID') {
            nodo.izq = rotarIzquierda(nodo.izq);
            nuevoSub = rotarDerecha(nodo);
          } else if (nombre === 'DI') {
            nodo.der = rotarDerecha(nodo.der);
            nuevoSub = rotarIzquierda(nodo);
          }

          if (!padre) {
            raizAvl = nuevoSub;
          } else if (esHijoIzq) {
            padre.izq = nuevoSub;
          } else {
            padre.der = nuevoSub;
          }

          cuadros.push({
            tipo: 'avl',
            arbol: anotarFe(raizAvl),
            actual: nuevoSub.clave,
            visitados: [],
            rotaciones: rotaciones.slice(),
            texto: 'Árbol tras la rotación ' + nombre + ': el equilibrio queda restaurado.'
          });
          break;
        }
      }
    }

    return asegurarFinal(cuadros, {
      preorden: preordenBin(raizAvl),
      rotaciones: rotaciones
    });
  }

  /* ========================================================================
   * 3. Tablas Hash
   * ====================================================================== */

  function pasosHash(spec) {
    const B = Math.max(1, Math.floor(Number(spec.B) || 7));
    const metodo = spec.metodo || 'lineal';
    const claves = Array.isArray(spec.claves) ? spec.claves.slice() : [];
    const operaciones = Array.isArray(spec.operaciones) ? spec.operaciones.slice() : [];
    const cuadros = [];

    const hashBase = function (k) {
      return ((k % B) + B) % B;
    };

    const indiceSondeo = function (h, i) {
      if (metodo === 'cuadratico') return (h + i * i) % B;
      return (h + i) % B;
    };

    const formulaSondeo = function (h, i) {
      if (metodo === 'cuadratico') return '(' + h + ' + ' + i + '*' + i + ') % ' + B;
      return '(' + h + ' + ' + i + ') % ' + B;
    };

    if (metodo === 'abierto') {
      const tabla = [];
      for (let i = 0; i < B; i++) tabla.push([]);

      const snapshotAbierto = function () {
        return tabla.map(function (lista) { return lista.slice(); });
      };

      const ejecutarOpAbierto = function (op, clave) {
        const h = hashBase(clave);
        if (op === 'insertar') {
          tabla[h].push(clave);
          cuadros.push({
            tipo: 'hash',
            metodo: metodo,
            B: B,
            tabla: snapshotAbierto(),
            cubetaActual: h,
            probadas: [h],
            texto: 'Insertar ' + clave + ': h = ' + clave + ' % ' + B + ' = ' + h + '. Se agrega al final de la cubeta ' + h + '.'
          });
        } else if (op === 'buscar') {
          const lista = tabla[h];
          const pos = lista.indexOf(clave);
          cuadros.push({
            tipo: 'hash',
            metodo: metodo,
            B: B,
            tabla: snapshotAbierto(),
            cubetaActual: h,
            probadas: [h],
            texto: 'Buscar ' + clave + ': h = ' + clave + ' % ' + B + ' = ' + h + '. ' +
              (pos >= 0 ? 'Encontrado en la posición ' + pos + ' de la cubeta ' + h + '.' : 'No está en la cubeta ' + h + '.')
          });
        } else if (op === 'eliminar') {
          const lista = tabla[h];
          const pos = lista.indexOf(clave);
          if (pos >= 0) {
            lista.splice(pos, 1);
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              tabla: snapshotAbierto(),
              cubetaActual: h,
              probadas: [h],
              texto: 'Eliminar ' + clave + ': h = ' + clave + ' % ' + B + ' = ' + h + '. Se quita de la cubeta ' + h + '.'
            });
          } else {
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              tabla: snapshotAbierto(),
              cubetaActual: h,
              probadas: [h],
              texto: 'Eliminar ' + clave + ': h = ' + clave + ' % ' + B + ' = ' + h + '. No se encontró en la cubeta ' + h + '.'
            });
          }
        }
      };

      for (let i = 0; i < claves.length; i++) {
        ejecutarOpAbierto('insertar', claves[i]);
      }
      for (let i = 0; i < operaciones.length; i++) {
        ejecutarOpAbierto(operaciones[i].op, operaciones[i].clave);
      }

      if (cuadros.length === 0) {
        cuadros.push({
          tipo: 'hash',
          metodo: metodo,
          B: B,
          tabla: snapshotAbierto(),
          cubetaActual: null,
          probadas: [],
          texto: 'Tabla hash abierta vacía con ' + B + ' cubetas.'
        });
      }
      return asegurarFinal(cuadros, snapshotAbierto());
    }

    // Cerrado: lineal o cuadrático
    const celdas = [];
    for (let i = 0; i < B; i++) {
      celdas.push({ estado: 'vacia', valor: null });
    }

    const snapshotCerrado = function () {
      return celdas.map(function (c) { return { estado: c.estado, valor: c.valor }; });
    };

    const resultadoCerrado = function () {
      return celdas.map(function (c) { return c.estado === 'llena' ? c.valor : null; });
    };

    const ejecutarOpCerrado = function (op, clave) {
      const h = hashBase(clave);
      const probadas = [];

      if (op === 'insertar') {
        let primerEliminada = -1;
        let colocado = false;
        for (let i = 0; i < B; i++) {
          const idx = indiceSondeo(h, i);
          const cuenta = 'h = ' + clave + ' % ' + B + ' = ' + h + ', intento ' + i + ': ' + formulaSondeo(h, i) + ' = ' + idx;
          const celda = celdas[idx];

          if (celda.estado === 'vacia') {
            const destino = primerEliminada >= 0 ? primerEliminada : idx;
            celdas[destino] = { estado: 'llena', valor: clave };
            probadas.push(idx);
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: destino,
              probadas: probadas.slice(),
              texto: 'Insertar ' + clave + ' (' + cuenta + '): cubeta ' + idx + ' vacía. ' +
                (primerEliminada >= 0
                  ? 'Se reutiliza la cubeta eliminada ' + destino + ' para guardar ' + clave + '.'
                  : 'Se guarda ' + clave + ' en la cubeta ' + destino + '.')
            });
            colocado = true;
            break;
          } else if (celda.estado === 'eliminada') {
            if (primerEliminada < 0) primerEliminada = idx;
            probadas.push(idx);
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Insertar ' + clave + ' (' + cuenta + '): cubeta ' + idx + ' está eliminada (se recuerda para reutilizar).'
            });
          } else if (celda.valor === clave) {
            probadas.push(idx);
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Insertar ' + clave + ' (' + cuenta + '): la clave ya está en la cubeta ' + idx + '.'
            });
            colocado = true;
            break;
          } else {
            probadas.push(idx);
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Insertar ' + clave + ' (' + cuenta + '): colisión en cubeta ' + idx + ' (ocupa ' + celda.valor + ').'
            });
          }
        }
        if (!colocado) {
          if (primerEliminada >= 0) {
            celdas[primerEliminada] = { estado: 'llena', valor: clave };
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: primerEliminada,
              probadas: probadas.slice(),
              texto: 'Insertar ' + clave + ': se reutiliza la cubeta eliminada ' + primerEliminada + '.'
            });
          } else {
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: null,
              probadas: probadas.slice(),
              texto: 'Insertar ' + clave + ': tras ' + B + ' intentos no entra en la tabla.'
            });
          }
        }
      } else if (op === 'buscar') {
        let encontrado = false;
        for (let i = 0; i < B; i++) {
          const idx = indiceSondeo(h, i);
          const cuenta = 'h = ' + clave + ' % ' + B + ' = ' + h + ', intento ' + i + ': ' + formulaSondeo(h, i) + ' = ' + idx;
          const celda = celdas[idx];
          probadas.push(idx);
          if (celda.estado === 'vacia') {
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Buscar ' + clave + ' (' + cuenta + '): cubeta ' + idx + ' vacía. La búsqueda termina: no encontrado.'
            });
            encontrado = true; // terminó
            break;
          } else if (celda.estado === 'eliminada') {
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Buscar ' + clave + ' (' + cuenta + '): cubeta ' + idx + ' eliminada, no corta la búsqueda y continúa.'
            });
          } else if (celda.valor === clave) {
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Buscar ' + clave + ' (' + cuenta + '): encontrado en la cubeta ' + idx + '.'
            });
            encontrado = true;
            break;
          } else {
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Buscar ' + clave + ' (' + cuenta + '): cubeta ' + idx + ' tiene ' + celda.valor + ', sigue buscando.'
            });
          }
        }
        if (!encontrado) {
          cuadros.push({
            tipo: 'hash',
            metodo: metodo,
            B: B,
            celdas: snapshotCerrado(),
            cubetaActual: null,
            probadas: probadas.slice(),
            texto: 'Buscar ' + clave + ': se completaron ' + B + ' intentos y no se encontró.'
          });
        }
      } else if (op === 'eliminar') {
        let resuelto = false;
        for (let i = 0; i < B; i++) {
          const idx = indiceSondeo(h, i);
          const cuenta = 'h = ' + clave + ' % ' + B + ' = ' + h + ', intento ' + i + ': ' + formulaSondeo(h, i) + ' = ' + idx;
          const celda = celdas[idx];
          probadas.push(idx);
          if (celda.estado === 'vacia') {
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Eliminar ' + clave + ' (' + cuenta + '): cubeta ' + idx + ' vacía. No existe en la tabla.'
            });
            resuelto = true;
            break;
          } else if (celda.estado === 'eliminada') {
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Eliminar ' + clave + ' (' + cuenta + '): cubeta ' + idx + ' ya estaba eliminada, continúa.'
            });
          } else if (celda.valor === clave) {
            celdas[idx] = { estado: 'eliminada', valor: null };
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Eliminar ' + clave + ' (' + cuenta + '): encontrado en cubeta ' + idx + ' y marcado como Eliminada.'
            });
            resuelto = true;
            break;
          } else {
            cuadros.push({
              tipo: 'hash',
              metodo: metodo,
              B: B,
              celdas: snapshotCerrado(),
              cubetaActual: idx,
              probadas: probadas.slice(),
              texto: 'Eliminar ' + clave + ' (' + cuenta + '): cubeta ' + idx + ' tiene ' + celda.valor + ', sigue buscando.'
            });
          }
        }
        if (!resuelto) {
          cuadros.push({
            tipo: 'hash',
            metodo: metodo,
            B: B,
            celdas: snapshotCerrado(),
            cubetaActual: null,
            probadas: probadas.slice(),
            texto: 'Eliminar ' + clave + ': tras ' + B + ' intentos no se encontró.'
          });
        }
      }
    };

    for (let i = 0; i < claves.length; i++) {
      ejecutarOpCerrado('insertar', claves[i]);
    }
    for (let i = 0; i < operaciones.length; i++) {
      ejecutarOpCerrado(operaciones[i].op, operaciones[i].clave);
    }

    if (cuadros.length === 0) {
      cuadros.push({
        tipo: 'hash',
        metodo: metodo,
        B: B,
        celdas: snapshotCerrado(),
        cubetaActual: null,
        probadas: [],
        texto: 'Tabla hash vacía con ' + B + ' cubetas.'
      });
    }

    return asegurarFinal(cuadros, resultadoCerrado());
  }

  /* ========================================================================
   * 4. Montículo (Heap)
   * ====================================================================== */

  function pasosHeap(spec) {
    const valores = Array.isArray(spec.valores) ? spec.valores.slice() : [];
    const esMin = spec.min !== false;
    const modo = spec.modo || 'encolar';
    const operaciones = Array.isArray(spec.operaciones) ? spec.operaciones.slice() : [];
    const cuadros = [];
    const arr = [];

    const gana = function (a, b) {
      return esMin ? a < b : a > b;
    };
    const tipoNombre = esMin ? 'min-heap' : 'max-heap';

    const flotar = function (indice, registrar) {
      let i = indice;
      while (i > 0) {
        const p = Math.floor((i - 1) / 2);
        if (gana(arr[i], arr[p])) {
          const vHijo = arr[i];
          const vPadre = arr[p];
          const tmp = arr[i];
          arr[i] = arr[p];
          arr[p] = tmp;
          if (registrar) {
            cuadros.push({
              tipo: 'heap',
              arreglo: arr.slice(),
              min: esMin,
              actual: p,
              visitados: [i],
              texto: vHijo + (esMin ? ' < ' : ' > ') + vPadre + ' (padre en ' + p + '): se intercambian.'
            });
          }
          i = p;
        } else {
          if (registrar) {
            cuadros.push({
              tipo: 'heap',
              arreglo: arr.slice(),
              min: esMin,
              actual: i,
              visitados: [p],
              texto: arr[i] + ' no supera a su padre ' + arr[p] + ' (índice ' + p + '): queda en posición ' + i + '.'
            });
          }
          break;
        }
      }
    };

    const hundir = function (indice, registrar) {
      let i = indice;
      const n = arr.length;
      while (true) {
        const izq = 2 * i + 1;
        const der = 2 * i + 2;
        let mejor = i;
        if (izq < n && gana(arr[izq], arr[mejor])) mejor = izq;
        if (der < n && gana(arr[der], arr[mejor])) mejor = der;
        if (mejor !== i) {
          const vPadre = arr[i];
          const vHijo = arr[mejor];
          const tmp = arr[i];
          arr[i] = arr[mejor];
          arr[mejor] = tmp;
          if (registrar) {
            cuadros.push({
              tipo: 'heap',
              arreglo: arr.slice(),
              min: esMin,
              actual: mejor,
              visitados: [i],
              texto: 'Ajuste hacia abajo: ' + vHijo + ' (índice ' + mejor + ') supera a ' + vPadre + ' (índice ' + i + '), se intercambian.'
            });
          }
          i = mejor;
        } else {
          if (registrar) {
            cuadros.push({
              tipo: 'heap',
              arreglo: arr.slice(),
              min: esMin,
              actual: i,
              visitados: [],
              texto: 'El elemento ' + arr[i] + ' en índice ' + i + ' cumple la propiedad de ' + tipoNombre + '.'
            });
          }
          break;
        }
      }
    };

    const encolarUno = function (v, registrar) {
      arr.push(v);
      const idx = arr.length - 1;
      if (registrar) {
        cuadros.push({
          tipo: 'heap',
          arreglo: arr.slice(),
          min: esMin,
          actual: idx,
          visitados: [],
          texto: 'Encolar ' + v + ': se coloca al final en el índice ' + idx + '.'
        });
      }
      flotar(idx, registrar);
    };

    const desencolarUno = function (registrar) {
      if (arr.length === 0) {
        if (registrar) {
          cuadros.push({
            tipo: 'heap',
            arreglo: [],
            min: esMin,
            actual: null,
            visitados: [],
            texto: 'El montículo está vacío, no hay nada para desencolar.'
          });
        }
        return;
      }
      const sacado = arr[0];
      if (arr.length === 1) {
        arr.pop();
        if (registrar) {
          cuadros.push({
            tipo: 'heap',
            arreglo: [],
            min: esMin,
            actual: null,
            visitados: [],
            texto: 'Se saca la raíz ' + sacado + '. El montículo queda vacío.'
          });
        }
        return;
      }
      const ultimo = arr.pop();
      arr[0] = ultimo;
      if (registrar) {
        cuadros.push({
          tipo: 'heap',
          arreglo: arr.slice(),
          min: esMin,
          actual: 0,
          visitados: [],
          texto: 'Se saca la raíz ' + sacado + ' y se sube el último elemento (' + ultimo + ') al índice 0.'
        });
      }
      hundir(0, registrar);
    };

    if (modo === 'encolar') {
      for (let i = 0; i < valores.length; i++) {
        encolarUno(valores[i], true);
      }
    } else if (modo === 'desencolar') {
      for (let i = 0; i < valores.length; i++) {
        encolarUno(valores[i], false);
      }
      if (arr.length > 0) {
        cuadros.push({
          tipo: 'heap',
          arreglo: arr.slice(),
          min: esMin,
          actual: 0,
          visitados: [],
          texto: 'Montículo inicial listo (' + tipoNombre + '). Se desencolará la raíz ' + arr[0] + '.'
        });
      }
      desencolarUno(true);
    } else if (modo === 'construir') {
      for (let i = 0; i < valores.length; i++) arr.push(valores[i]);
      if (arr.length === 1) {
        cuadros.push({
          tipo: 'heap',
          arreglo: arr.slice(),
          min: esMin,
          actual: 0,
          visitados: [],
          texto: 'Con un solo elemento, el arreglo ya cumple la propiedad de ' + tipoNombre + '.'
        });
      } else if (arr.length > 1) {
        cuadros.push({
          tipo: 'heap',
          arreglo: arr.slice(),
          min: esMin,
          actual: null,
          visitados: [],
          texto: 'Arreglo inicial sin ordenar. Se ajustará desde índice ' + (Math.floor(arr.length / 2) - 1) + ' hasta 0.'
        });
        for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
          cuadros.push({
            tipo: 'heap',
            arreglo: arr.slice(),
            min: esMin,
            actual: i,
            visitados: [],
            texto: 'Ajustando subárbol con raíz en índice ' + i + ' (valor ' + arr[i] + ').'
          });
          hundir(i, true);
        }
      }
    }

    for (let i = 0; i < operaciones.length; i++) {
      if (operaciones[i].op === 'encolar') {
        encolarUno(operaciones[i].valor, true);
      } else if (operaciones[i].op === 'desencolar') {
        desencolarUno(true);
      }
    }

    if (cuadros.length === 0) {
      cuadros.push({
        tipo: 'heap',
        arreglo: arr.slice(),
        min: esMin,
        actual: null,
        visitados: [],
        texto: 'El montículo está vacío.'
      });
    }

    return asegurarFinal(cuadros, arr.slice());
  }

  /* ========================================================================
   * 5. Trie (Árbol de prefijos)
   * ====================================================================== */

  function pasosTrie(spec) {
    const palabras = Array.isArray(spec.palabras) ? spec.palabras.slice() : [];
    const operaciones = Array.isArray(spec.operaciones) ? spec.operaciones.slice() : [];
    const cuadros = [];
    let siguienteId = 1;
    const raizTrie = { id: 0, letra: '', fin: false, hijos: {} };

    const insertarPalabra = function (raw) {
      const palabra = String(raw || '').trim().toLowerCase();
      if (!/^[a-z]+$/.test(palabra)) return;
      let actual = raizTrie;
      const visitados = [0];
      for (let i = 0; i < palabra.length; i++) {
        const ch = palabra[i];
        let reutilizado = false;
        if (!actual.hijos[ch]) {
          actual.hijos[ch] = { id: siguienteId++, letra: ch, fin: false, hijos: {} };
        } else {
          reutilizado = true;
        }
        actual = actual.hijos[ch];
        const esUltima = i === palabra.length - 1;
        if (esUltima) actual.fin = true;
        cuadros.push({
          tipo: 'trie',
          raiz: clonarTrie(raizTrie),
          actual: actual.id,
          visitados: visitados.slice(),
          texto: 'Insertar "' + palabra + '" — letra "' + ch + '": ' +
            (reutilizado ? 'se reutiliza el nodo existente' : 'se crea un nuevo nodo') +
            (esUltima ? ' y se marca como fin de palabra.' : '.')
        });
        visitados.push(actual.id);
      }
    };

    const buscarPalabra = function (raw) {
      const palabra = String(raw || '').trim().toLowerCase();
      if (!/^[a-z]+$/.test(palabra)) return;
      let actual = raizTrie;
      const visitados = [0];
      for (let i = 0; i < palabra.length; i++) {
        const ch = palabra[i];
        if (!actual.hijos[ch]) {
          cuadros.push({
            tipo: 'trie',
            raiz: clonarTrie(raizTrie),
            actual: actual.id,
            visitados: visitados.slice(),
            texto: 'Buscar "' + palabra + '": no existe hijo para la letra "' + ch + '". Palabra no encontrada.'
          });
          return;
        }
        actual = actual.hijos[ch];
        const esUltima = i === palabra.length - 1;
        cuadros.push({
          tipo: 'trie',
          raiz: clonarTrie(raizTrie),
          actual: actual.id,
          visitados: visitados.slice(),
          texto: 'Buscar "' + palabra + '" — letra "' + ch + '": ' +
            (esUltima
              ? (actual.fin ? 'coincide y está marcada como fin de palabra. Encontrada.' : 'coincide como prefijo, pero no es fin de palabra.')
              : 'coincide, continúa con la siguiente letra.')
        });
        visitados.push(actual.id);
      }
    };

    for (let i = 0; i < palabras.length; i++) {
      insertarPalabra(palabras[i]);
    }
    for (let i = 0; i < operaciones.length; i++) {
      if (operaciones[i].op === 'insertar') insertarPalabra(operaciones[i].palabra);
      else if (operaciones[i].op === 'buscar') buscarPalabra(operaciones[i].palabra);
    }

    if (cuadros.length === 0) {
      cuadros.push({
        tipo: 'trie',
        raiz: clonarTrie(raizTrie),
        actual: 0,
        visitados: [],
        texto: 'Trie vacío. Inserta palabras con letras de la a a la z.'
      });
    }

    return asegurarFinal(cuadros, palabrasTrie(raizTrie, ''));
  }

  /* ========================================================================
   * 6. Árbol de Expresión (Posfija)
   * ====================================================================== */

  function pasosExpresion(spec) {
    const posfija = String(spec.posfija || '').trim();
    const cuadros = [];
    if (!posfija) {
      cuadros.push({
        tipo: 'expresion',
        pila: [],
        tokenActual: null,
        tokens: [],
        indiceToken: -1,
        texto: 'Expresión posfija vacía.'
      });
      return asegurarFinal(cuadros, '');
    }

    const tokens = posfija.indexOf(' ') >= 0
      ? posfija.split(/\s+/).filter(Boolean)
      : posfija.split('');
    const operadores = { '+': true, '-': true, '*': true, '/': true, '^': true };
    const pila = [];

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (!operadores[tok]) {
        pila.push({ clave: tok, izq: null, der: null });
        cuadros.push({
          tipo: 'expresion',
          pila: pila.map(clonarBin),
          tokenActual: tok,
          tokens: tokens.slice(),
          indiceToken: i,
          texto: 'Lee operando "' + tok + '": se crea una hoja y se apila.'
        });
      } else {
        const der = pila.pop() || null;
        const izq = pila.pop() || null;
        const nuevo = { clave: tok, izq: izq, der: der };
        pila.push(nuevo);
        cuadros.push({
          tipo: 'expresion',
          pila: pila.map(clonarBin),
          tokenActual: tok,
          tokens: tokens.slice(),
          indiceToken: i,
          texto: 'Lee operador "' + tok + '": saca ' +
            (der ? infijaExpr(der) : '?') + ' (derecho) y ' +
            (izq ? infijaExpr(izq) : '?') + ' (izquierdo), los une y apila ' + infijaExpr(nuevo) + '.'
        });
      }
    }

    const res = pila.length > 0 ? infijaExpr(pila[pila.length - 1]) : '';
    return asegurarFinal(cuadros, res);
  }

  /* ========================================================================
   * 7. Grafos (BFS, DFS, Prim, Kruskal, Dijkstra)
   * ====================================================================== */

  function pasosGrafo(spec) {
    const algoritmo = spec.algoritmo || 'bfs';
    const dirigido = Boolean(spec.dirigido);
    const nodos = Array.isArray(spec.nodos) ? spec.nodos.map(function (n) {
      return { id: n.id, x: Number(n.x), y: Number(n.y) };
    }) : [];
    const arcos = Array.isArray(spec.arcos) ? spec.arcos.map(function (a) {
      return [a[0], a[1], a.length > 2 ? Number(a[2]) : 1];
    }) : [];
    const inicio = spec.inicio !== undefined ? spec.inicio : (nodos.length ? nodos[0].id : null);
    const cuadros = [];

    const adj = {};
    for (let i = 0; i < nodos.length; i++) {
      adj[nodos[i].id] = [];
    }
    for (let i = 0; i < arcos.length; i++) {
      const a = arcos[i][0];
      const b = arcos[i][1];
      const p = arcos[i][2];
      if (!adj[a]) adj[a] = [];
      if (!adj[b]) adj[b] = [];
      adj[a].push({ destino: b, peso: p, idx: i });
      if (!dirigido) {
        adj[b].push({ destino: a, peso: p, idx: i });
      }
    }

    const baseCuadro = function (extra) {
      return Object.assign({
        tipo: 'grafo',
        algoritmo: algoritmo,
        dirigido: dirigido,
        nodos: nodos,
        arcos: arcos,
        actual: null,
        visitados: [],
        arcosActivos: [],
        arcosCandidatos: [],
        arcosDescartados: []
      }, extra);
    };

    if (nodos.length === 0) {
      const resVacio = (algoritmo === 'prim' || algoritmo === 'kruskal')
        ? { arcos: [], costo: 0 }
        : (algoritmo === 'dijkstra' ? { D: {}, pred: {} } : []);
      cuadros.push(baseCuadro({ texto: 'El grafo no tiene nodos.' }));
      return asegurarFinal(cuadros, resVacio);
    }

    if (algoritmo === 'bfs') {
      const visitado = {};
      const cola = [];
      const orden = [];
      visitado[inicio] = true;
      cola.push(inicio);
      cuadros.push(baseCuadro({
        actual: inicio,
        visitados: [inicio],
        estructuraNombre: 'Cola',
        estructura: cola.slice(),
        orden: orden.slice(),
        texto: 'BFS desde ' + inicio + ': se marca visitado y se encola.'
      }));

      while (cola.length > 0) {
        const u = cola.shift();
        orden.push(u);
        cuadros.push(baseCuadro({
          actual: u,
          visitados: orden.slice(),
          estructuraNombre: 'Cola',
          estructura: cola.slice(),
          orden: orden.slice(),
          texto: 'Se desencola ' + u + ' y se agrega al recorrido.'
        }));
        const vecinos = adj[u] || [];
        for (let i = 0; i < vecinos.length; i++) {
          const v = vecinos[i].destino;
          if (!visitado[v]) {
            visitado[v] = true;
            cola.push(v);
            cuadros.push(baseCuadro({
              actual: v,
              visitados: orden.slice(),
              arcosCandidatos: [vecinos[i].idx],
              estructuraNombre: 'Cola',
              estructura: cola.slice(),
              orden: orden.slice(),
              texto: 'Vecino ' + v + ' de ' + u + ' no visitado: se marca visitado y se encola.'
            }));
          }
        }
      }
      return asegurarFinal(cuadros, orden);
    }

    if (algoritmo === 'dfs') {
      const visitado = {};
      const pila = [];
      const orden = [];
      visitado[inicio] = true;
      pila.push(inicio);
      cuadros.push(baseCuadro({
        actual: inicio,
        visitados: [inicio],
        estructuraNombre: 'Pila',
        estructura: pila.slice(),
        orden: orden.slice(),
        texto: 'DFS desde ' + inicio + ': se marca visitado al apilar.'
      }));

      while (pila.length > 0) {
        const u = pila.pop();
        orden.push(u);
        cuadros.push(baseCuadro({
          actual: u,
          visitados: orden.slice(),
          estructuraNombre: 'Pila',
          estructura: pila.slice(),
          orden: orden.slice(),
          texto: 'Se saca el último de la pila (' + u + ') y se agrega al recorrido.'
        }));
        const vecinos = adj[u] || [];
        for (let i = 0; i < vecinos.length; i++) {
          const v = vecinos[i].destino;
          if (!visitado[v]) {
            visitado[v] = true;
            pila.push(v);
            cuadros.push(baseCuadro({
              actual: v,
              visitados: orden.slice(),
              arcosCandidatos: [vecinos[i].idx],
              estructuraNombre: 'Pila',
              estructura: pila.slice(),
              orden: orden.slice(),
              texto: 'Vecino ' + v + ' de ' + u + ' no visitado: se marca visitado y se apila.'
            }));
          }
        }
      }
      return asegurarFinal(cuadros, orden);
    }

    if (algoritmo === 'prim') {
      const enW = {};
      const listaW = [inicio];
      enW[inicio] = true;
      const mstArcos = [];
      const mstIndices = [];
      let costo = 0;

      cuadros.push(baseCuadro({
        actual: inicio,
        visitados: listaW.slice(),
        arcosActivos: [],
        estructuraNombre: 'W',
        estructura: listaW.slice(),
        texto: 'Prim inicia con W = {' + listaW.join(', ') + '}.'
      }));

      while (listaW.length < nodos.length) {
        const candidatos = [];
        for (let i = 0; i < arcos.length; i++) {
          const a = arcos[i][0];
          const b = arcos[i][1];
          const p = arcos[i][2];
          if (enW[a] && !enW[b]) {
            candidatos.push({ u: a, v: b, peso: p, idx: i });
          } else if (!dirigido && enW[b] && !enW[a]) {
            candidatos.push({ u: b, v: a, peso: p, idx: i });
          }
        }
        if (candidatos.length === 0) break;

        let mejor = candidatos[0];
        for (let i = 1; i < candidatos.length; i++) {
          if (candidatos[i].peso < mejor.peso) {
            mejor = candidatos[i];
          }
        }

        cuadros.push(baseCuadro({
          actual: mejor.v,
          visitados: listaW.slice(),
          arcosActivos: mstIndices.slice(),
          arcosCandidatos: candidatos.map(function (c) { return c.idx; }),
          estructuraNombre: 'W',
          estructura: listaW.slice(),
          texto: 'Candidatos desde W: ' + candidatos.map(function (c) { return c.u + '-' + c.v + '(' + c.peso + ')'; }).join(', ') +
            '. Se elige ' + mejor.u + '-' + mejor.v + ' con peso ' + mejor.peso + '.'
        }));

        enW[mejor.v] = true;
        listaW.push(mejor.v);
        mstArcos.push([mejor.u, mejor.v, mejor.peso]);
        mstIndices.push(mejor.idx);
        costo += mejor.peso;

        cuadros.push(baseCuadro({
          actual: mejor.v,
          visitados: listaW.slice(),
          arcosActivos: mstIndices.slice(),
          estructuraNombre: 'W',
          estructura: listaW.slice(),
          texto: 'Se incorpora ' + mejor.v + ' a W y el arco (' + mejor.u + ', ' + mejor.v + ', ' + mejor.peso + '). Costo acumulado: ' + costo + '.'
        }));
      }

      return asegurarFinal(cuadros, { arcos: mstArcos, costo: costo });
    }

    if (algoritmo === 'kruskal') {
      const ordenados = arcos.map(function (a, idx) {
        return { u: a[0], v: a[1], peso: a[2], idx: idx };
      });
      ordenados.sort(function (x, y) {
        if (x.peso !== y.peso) return x.peso - y.peso;
        return x.idx - y.idx;
      });

      const padre = {};
      for (let i = 0; i < nodos.length; i++) padre[nodos[i].id] = nodos[i].id;
      const buscarComp = function (x) {
        while (padre[x] !== x) x = padre[x];
        return x;
      };
      const unirComp = function (x, y) {
        const rx = buscarComp(x);
        const ry = buscarComp(y);
        if (rx !== ry) padre[ry] = rx;
      };

      const mstArcos = [];
      const mstIndices = [];
      const descartados = [];
      const nodosEnMst = {};
      const listaNodosMst = [];
      let costo = 0;

      cuadros.push(baseCuadro({
        texto: 'Kruskal ordena los arcos por peso ascendente: ' +
          ordenados.map(function (e) { return e.u + '-' + e.v + '(' + e.peso + ')'; }).join(', ') + '.'
      }));

      for (let i = 0; i < ordenados.length; i++) {
        if (mstArcos.length >= nodos.length - 1) break;
        const e = ordenados[i];
        const ru = buscarComp(e.u);
        const rv = buscarComp(e.v);
        if (ru === rv) {
          descartados.push(e.idx);
          cuadros.push(baseCuadro({
            visitados: listaNodosMst.slice(),
            arcosActivos: mstIndices.slice(),
            arcosDescartados: [e.idx],
            texto: 'Arco ' + e.u + '-' + e.v + ' (peso ' + e.peso + '): ambos pertenecen a la misma componente, se descarta para evitar ciclo.'
          }));
        } else {
          unirComp(e.u, e.v);
          mstArcos.push([e.u, e.v, e.peso]);
          mstIndices.push(e.idx);
          if (!nodosEnMst[e.u]) { nodosEnMst[e.u] = true; listaNodosMst.push(e.u); }
          if (!nodosEnMst[e.v]) { nodosEnMst[e.v] = true; listaNodosMst.push(e.v); }
          costo += e.peso;
          cuadros.push(baseCuadro({
            actual: e.v,
            visitados: listaNodosMst.slice(),
            arcosActivos: mstIndices.slice(),
            texto: 'Arco ' + e.u + '-' + e.v + ' (peso ' + e.peso + '): une dos componentes distintas, se agrega al árbol. Costo: ' + costo + '.'
          }));
        }
      }

      return asegurarFinal(cuadros, { arcos: mstArcos, costo: costo });
    }

    if (algoritmo === 'dijkstra') {
      const D = {};
      const pred = {};
      const fijados = {};
      const listaFijados = [];

      for (let i = 0; i < nodos.length; i++) {
        D[nodos[i].id] = Infinity;
        pred[nodos[i].id] = null;
      }
      D[inicio] = 0;

      const copiarD = function () {
        const c = {};
        for (let i = 0; i < nodos.length; i++) c[nodos[i].id] = D[nodos[i].id];
        return c;
      };
      const copiarPred = function () {
        const c = {};
        for (let i = 0; i < nodos.length; i++) c[nodos[i].id] = pred[nodos[i].id];
        return c;
      };

      cuadros.push(baseCuadro({
        actual: inicio,
        visitados: [],
        tablaD: copiarD(),
        tablaPred: copiarPred(),
        texto: 'Dijkstra desde ' + inicio + ': D[' + inicio + '] = 0 y el resto inicia en ∞.'
      }));

      while (listaFijados.length < nodos.length) {
        let u = null;
        let mejorDist = Infinity;
        for (let i = 0; i < nodos.length; i++) {
          const id = nodos[i].id;
          if (!fijados[id] && D[id] < mejorDist) {
            mejorDist = D[id];
            u = id;
          }
        }
        if (u === null) break;

        fijados[u] = true;
        listaFijados.push(u);

        cuadros.push(baseCuadro({
          actual: u,
          visitados: listaFijados.slice(),
          tablaD: copiarD(),
          tablaPred: copiarPred(),
          texto: 'Se selecciona ' + u + ' con la menor distancia provisional (D[' + u + '] = ' + D[u] + ').'
        }));

        const vecinos = adj[u] || [];
        for (let i = 0; i < vecinos.length; i++) {
          const v = vecinos[i].destino;
          const p = vecinos[i].peso;
          if (fijados[v]) continue;
          const nuevaDist = D[u] + p;
          if (nuevaDist < D[v]) {
            const anterior = D[v] === Infinity ? '∞' : D[v];
            D[v] = nuevaDist;
            pred[v] = u;
            cuadros.push(baseCuadro({
              actual: v,
              visitados: listaFijados.slice(),
              arcosCandidatos: [vecinos[i].idx],
              tablaD: copiarD(),
              tablaPred: copiarPred(),
              texto: 'Relaja arco ' + u + '-' + v + ': ' + D[u] + ' + ' + p + ' = ' + nuevaDist + ' < ' + anterior + '. Se actualiza D[' + v + '] = ' + nuevaDist + ', pred[' + v + '] = ' + u + '.'
            }));
          }
        }
      }

      return asegurarFinal(cuadros, { D: copiarD(), pred: copiarPred() });
    }

    cuadros.push(baseCuadro({ texto: 'Algoritmo no reconocido: ' + algoritmo + '.' }));
    return asegurarFinal(cuadros, []);
  }

  /* ========================================================================
   * Función pública Visual.pasos(spec)
   * ====================================================================== */

  function pasos(spec) {
    if (!spec || typeof spec !== 'object') {
      return [{ tipo: 'vacio', texto: 'Especificación inválida.', resultado: null }];
    }
    switch (spec.tipo) {
      case 'arbol': return pasosArbol(spec);
      case 'avl': return pasosAvl(spec);
      case 'hash': return pasosHash(spec);
      case 'heap': return pasosHeap(spec);
      case 'trie': return pasosTrie(spec);
      case 'expresion': return pasosExpresion(spec);
      case 'grafo': return pasosGrafo(spec);
      default:
        return [{ tipo: 'vacio', texto: 'Tipo de visualización no soportado: ' + spec.tipo + '.', resultado: null }];
    }
  }

  /* ========================================================================
   * Estilos CSS inyectados una sola vez
   * ====================================================================== */

  function inyectarEstilos() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('vz-estilos')) return;
    const style = document.createElement('style');
    style.id = 'vz-estilos';
    style.textContent = [
      '.vz-caja{background:var(--panel);border:1px solid var(--linea);border-radius:8px;padding:12px;color:var(--texto);font-family:inherit;box-sizing:border-box;width:100%;max-width:100%;}',
      '.vz-caja *{box-sizing:border-box;}',
      '.vz-barra-extra{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px;}',
      '.vz-input{background:var(--fondo);color:var(--texto);border:1px solid var(--linea);border-radius:6px;padding:6px 8px;font:inherit;font-size:14px;min-width:90px;max-width:100%;}',
      '.vz-input-ancho{flex:1 1 160px;}',
      '.vz-select{background:var(--fondo);color:var(--texto);border:1px solid var(--linea);border-radius:6px;padding:6px 8px;font:inherit;font-size:14px;}',
      '.vz-btn{background:var(--fondo);color:var(--texto);border:1px solid var(--linea);border-radius:6px;padding:6px 10px;font:inherit;font-size:13px;cursor:pointer;line-height:1.2;}',
      '.vz-btn:hover:not(:disabled){border-color:var(--acento);color:var(--acento);}',
      '.vz-btn:disabled{opacity:0.45;cursor:not-allowed;}',
      '.vz-btn-activo{background:var(--acento);color:var(--fondo);border-color:var(--acento);}',
      '.vz-btn-activo:hover:not(:disabled){color:var(--fondo);}',
      '.vz-error{color:var(--error);font-size:13px;margin:4px 0 8px 0;min-height:18px;}',
      '.vz-escenario{background:var(--fondo);border:1px solid var(--linea);border-radius:6px;width:100%;overflow-x:auto;padding:6px;}',
      '.vz-svg{display:block;width:100%;height:auto;max-height:380px;}',
      '.vz-nodo{fill:var(--panel);stroke:var(--linea);stroke-width:2;transition:fill 180ms ease,stroke 180ms ease;}',
      '.vz-nodo-actual{fill:var(--acento);stroke:var(--acento);stroke-width:2;}',
      '.vz-nodo-visitado{stroke:var(--ok);stroke-width:3;}',
      '.vz-nodo-texto{fill:var(--texto);font-size:14px;font-weight:600;text-anchor:middle;dominant-baseline:central;user-select:none;}',
      '.vz-nodo-texto-actual{fill:var(--fondo);}',
      '.vz-etiqueta{fill:var(--suave);font-size:11px;font-weight:600;text-anchor:middle;user-select:none;}',
      '.vz-etiqueta-alerta{fill:var(--error);}',
      '.vz-arista{stroke:var(--linea);stroke-width:2;fill:none;}',
      '.vz-arista-activa{stroke:var(--ok);stroke-width:3;}',
      '.vz-arista-candidata{stroke:var(--acento);stroke-width:2.5;stroke-dasharray:5 3;}',
      '.vz-arista-descartada{stroke:var(--error);stroke-width:2;stroke-dasharray:4 4;}',
      '.vz-peso{fill:var(--texto);font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central;}',
      '.vz-peso-fondo{fill:var(--fondo);stroke:var(--linea);stroke-width:1;}',
      '.vz-celda{fill:var(--panel);stroke:var(--linea);stroke-width:1.5;}',
      '.vz-celda-actual{fill:var(--acento);stroke:var(--acento);stroke-width:2;}',
      '.vz-celda-visitada{stroke:var(--ok);stroke-width:3;}',
      '.vz-celda-eliminada{fill:var(--panel);stroke:var(--aviso);stroke-width:2;stroke-dasharray:4 3;}',
      '.vz-texto{margin:10px 0;padding:8px 10px;background:var(--fondo);border-left:3px solid var(--acento);border-radius:4px;font-size:14px;line-height:1.4;min-height:40px;}',
      '.vz-aux{margin-top:8px;overflow-x:auto;font-size:13px;color:var(--texto);}',
      '.vz-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}',
      '.vz-chip-titulo{color:var(--suave);font-weight:600;margin-right:2px;}',
      '.vz-chip{background:var(--fondo);border:1px solid var(--linea);border-radius:4px;padding:2px 8px;font-size:13px;}',
      '.vz-tabla{width:100%;border-collapse:collapse;font-size:13px;margin-top:4px;}',
      '.vz-tabla th,.vz-tabla td{border:1px solid var(--linea);padding:4px 8px;text-align:center;}',
      '.vz-tabla th{background:var(--fondo);color:var(--suave);font-weight:600;}',
      '.vz-controles{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;margin-top:8px;}',
      '.vz-grupo-botones{display:flex;flex-wrap:wrap;gap:6px;}',
      '.vz-contador{font-size:13px;color:var(--suave);margin-left:auto;}',
      '@media (prefers-reduced-motion:reduce){.vz-nodo{transition:none;}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* ========================================================================
   * Helpers de DOM y SVG
   * ====================================================================== */

  const NS_SVG = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs, texto) {
    const el = document.createElementNS(NS_SVG, tag);
    if (attrs) {
      const keys = Object.keys(attrs);
      for (let i = 0; i < keys.length; i++) {
        el.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    if (texto !== undefined) el.textContent = String(texto);
    return el;
  }

  function htmlEl(tag, clase, texto) {
    const el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = String(texto);
    return el;
  }

  function dibujarCirculoNodo(svg, x, y, etiquetaCentro, estado, extraTexto, dobleCirculo) {
    const g = svgEl('g', { 'data-k': etiquetaCentro, 'data-x': x, 'data-y': y });
    let clase = 'vz-nodo';
    if (estado === 'actual') clase += ' vz-nodo-actual';
    else if (estado === 'visitado') clase += ' vz-nodo-visitado';

    g.appendChild(svgEl('circle', { cx: x, cy: y, r: 20, class: clase }));
    if (dobleCirculo) {
      g.appendChild(svgEl('circle', {
        cx: x,
        cy: y,
        r: 15,
        fill: 'none',
        stroke: estado === 'actual' ? 'var(--fondo)' : 'var(--ok)',
        'stroke-width': 2
      }));
    }
    const claseTxt = 'vz-nodo-texto' + (estado === 'actual' ? ' vz-nodo-texto-actual' : '');
    g.appendChild(svgEl('text', { x: x, y: y, class: claseTxt }, etiquetaCentro));

    if (extraTexto !== undefined && extraTexto !== '') {
      const esAlerta = extraTexto === 'FE=-2' || extraTexto === 'FE=+2';
      g.appendChild(svgEl('text', {
        x: x,
        y: y - 26,
        class: 'vz-etiqueta' + (esAlerta ? ' vz-etiqueta-alerta' : '')
      }, extraTexto));
    }
    svg.appendChild(g);
  }

  /* ========================================================================
   * Dibujadores por tipo
   * ====================================================================== */

  function layoutBinario(raizNodo) {
    const nodos = [];
    const aristas = [];
    let col = 0;
    let maxProf = 0;

    const asignar = function (nodo, prof) {
      if (!nodo) return null;
      if (prof > maxProf) maxProf = prof;
      const izq = asignar(nodo.izq, prof + 1);
      const item = { nodo: nodo, col: col++, prof: prof };
      nodos.push(item);
      const der = asignar(nodo.der, prof + 1);
      if (izq) aristas.push([item, izq]);
      if (der) aristas.push([item, der]);
      return item;
    };
    asignar(raizNodo, 0);
    return { nodos: nodos, aristas: aristas, cols: col, maxProf: maxProf };
  }

  function dibujarArbolBinario(svg, cuadro) {
    if (!cuadro.arbol) {
      svg.setAttribute('viewBox', '0 0 400 120');
      svg.appendChild(svgEl('text', { x: 200, y: 60, class: 'vz-etiqueta' }, 'Árbol vacío'));
      return;
    }

    const layout = layoutBinario(cuadro.arbol);
    const pasoX = Math.max(46, Math.min(68, 520 / Math.max(1, layout.cols)));
    const pasoY = 66;
    const margenX = 40;
    const margenY = 44;
    const ancho = Math.max(320, (layout.cols - 1) * pasoX + margenX * 2);
    const alto = Math.max(150, layout.maxProf * pasoY + margenY * 2);

    svg.setAttribute('viewBox', '0 0 ' + ancho + ' ' + alto);

    const offsetX = (ancho - (layout.cols - 1) * pasoX) / 2;
    const coord = function (item) {
      return { x: offsetX + item.col * pasoX, y: margenY + item.prof * pasoY };
    };

    for (let i = 0; i < layout.aristas.length; i++) {
      const a = coord(layout.aristas[i][0]);
      const b = coord(layout.aristas[i][1]);
      svg.appendChild(svgEl('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'vz-arista' }));
    }

    const visitados = cuadro.visitados || [];
    for (let i = 0; i < layout.nodos.length; i++) {
      const item = layout.nodos[i];
      const p = coord(item);
      const clave = item.nodo.clave;
      let estado = 'normal';
      if (cuadro.actual === clave) estado = 'actual';
      else if (visitados.indexOf(clave) >= 0) estado = 'visitado';

      let extra = '';
      if (cuadro.tipo === 'avl' && item.nodo.fe !== undefined) {
        extra = 'FE=' + (item.nodo.fe > 0 ? '+' + item.nodo.fe : item.nodo.fe);
      } else if (item.nodo.etiqueta) {
        extra = item.nodo.etiqueta;
      }
      dibujarCirculoNodo(svg, p.x, p.y, clave, estado, extra, false);
    }
  }

  function dibujarHash(svg, cuadro) {
    const B = cuadro.B;
    const probadas = cuadro.probadas || [];

    if (cuadro.metodo === 'abierto') {
      const tabla = cuadro.tabla || [];
      const maxLista = tabla.reduce(function (m, l) { return Math.max(m, l.length); }, 0);
      const filaAlto = 44;
      const ancho = Math.max(360, 120 + Math.max(1, maxLista) * 68 + 30);
      const alto = Math.max(120, B * filaAlto + 24);
      svg.setAttribute('viewBox', '0 0 ' + ancho + ' ' + alto);

      for (let i = 0; i < B; i++) {
        const y = 16 + i * filaAlto;
        const esActual = cuadro.cubetaActual === i;
        svg.appendChild(svgEl('rect', {
          x: 16, y: y, width: 54, height: 32, rx: 4,
          class: esActual ? 'vz-celda vz-celda-actual' : 'vz-celda'
        }));
        svg.appendChild(svgEl('text', {
          x: 43, y: y + 16,
          class: 'vz-nodo-texto' + (esActual ? ' vz-nodo-texto-actual' : '')
        }, '[' + i + ']'));

        const lista = tabla[i] || [];
        if (lista.length === 0) {
          svg.appendChild(svgEl('text', { x: 96, y: y + 16, class: 'vz-etiqueta' }, 'vacía'));
        } else {
          for (let j = 0; j < lista.length; j++) {
            const x = 96 + j * 68;
            svg.appendChild(svgEl('line', {
              x1: j === 0 ? 70 : x - 18,
              y1: y + 16,
              x2: x,
              y2: y + 16,
              class: 'vz-arista'
            }));
            svg.appendChild(svgEl('rect', {
              x: x, y: y, width: 50, height: 32, rx: 4,
              class: esActual && j === lista.length - 1 ? 'vz-celda vz-celda-visitada' : 'vz-celda'
            }));
            svg.appendChild(svgEl('text', { x: x + 25, y: y + 16, class: 'vz-nodo-texto' }, lista[j]));
          }
        }
      }
      return;
    }

    // Cerrado
    const celdas = cuadro.celdas || [];
    const celdaW = 68;
    const celdaH = 44;
    const margen = 20;
    const ancho = Math.max(340, B * celdaW + margen * 2);
    const alto = 128;
    svg.setAttribute('viewBox', '0 0 ' + ancho + ' ' + alto);
    const startX = (ancho - B * celdaW) / 2;

    for (let i = 0; i < B; i++) {
      const c = celdas[i] || { estado: 'vacia', valor: null };
      const x = startX + i * celdaW;
      const y = 36;
      const esActual = cuadro.cubetaActual === i;
      const fueProbada = probadas.indexOf(i) >= 0;

      let clase = 'vz-celda';
      if (esActual) clase += ' vz-celda-actual';
      else if (c.estado === 'eliminada') clase += ' vz-celda-eliminada';
      else if (fueProbada) clase += ' vz-celda-visitada';

      svg.appendChild(svgEl('text', { x: x + celdaW / 2, y: 22, class: 'vz-etiqueta' }, i));
      svg.appendChild(svgEl('rect', { x: x + 3, y: y, width: celdaW - 6, height: celdaH, rx: 5, class: clase }));

      const txt = c.estado === 'llena' ? String(c.valor) : (c.estado === 'eliminada' ? '×' : '—');
      svg.appendChild(svgEl('text', {
        x: x + celdaW / 2,
        y: y + celdaH / 2,
        class: 'vz-nodo-texto' + (esActual ? ' vz-nodo-texto-actual' : '')
      }, txt));

      const estLabel = c.estado === 'llena' ? 'Llena' : (c.estado === 'eliminada' ? 'Eliminada' : 'Vacía');
      svg.appendChild(svgEl('text', { x: x + celdaW / 2, y: y + celdaH + 18, class: 'vz-etiqueta' }, estLabel));
    }
  }

  function dibujarHeap(svg, cuadro) {
    const arr = cuadro.arreglo || [];
    if (arr.length === 0) {
      svg.setAttribute('viewBox', '0 0 400 120');
      svg.appendChild(svgEl('text', { x: 200, y: 60, class: 'vz-etiqueta' }, 'Montículo vacío'));
      return;
    }

    const n = arr.length;
    const niveles = Math.floor(Math.log2(n)) + 1;
    const maxHojas = Math.pow(2, niveles - 1);
    const ancho = Math.max(360, Math.max(maxHojas * 56, n * 54) + 40);
    const pasoY = 62;
    const altoArbol = Math.max(90, (niveles - 1) * pasoY + 70);
    const alto = altoArbol + 86;
    svg.setAttribute('viewBox', '0 0 ' + ancho + ' ' + alto);

    const pos = [];
    for (let i = 0; i < n; i++) {
      const nivel = Math.floor(Math.log2(i + 1));
      const idxEnNivel = i - (Math.pow(2, nivel) - 1);
      const totalNivel = Math.pow(2, nivel);
      const x = ((idxEnNivel + 0.5) / totalNivel) * (ancho - 40) + 20;
      const y = 36 + nivel * pasoY;
      pos.push({ x: x, y: y });
    }

    for (let i = 1; i < n; i++) {
      const p = Math.floor((i - 1) / 2);
      svg.appendChild(svgEl('line', {
        x1: pos[p].x, y1: pos[p].y,
        x2: pos[i].x, y2: pos[i].y,
        class: 'vz-arista'
      }));
    }

    const visitados = cuadro.visitados || [];
    for (let i = 0; i < n; i++) {
      let estado = 'normal';
      if (cuadro.actual === i) estado = 'actual';
      else if (visitados.indexOf(i) >= 0) estado = 'visitado';
      dibujarCirculoNodo(svg, pos[i].x, pos[i].y, arr[i], estado, '', false);
    }

    // Arreglo sincronizado abajo
    const celdaW = Math.min(54, (ancho - 40) / n);
    const startX = (ancho - n * celdaW) / 2;
    const baseY = altoArbol + 24;
    for (let i = 0; i < n; i++) {
      const x = startX + i * celdaW;
      let clase = 'vz-celda';
      const esActual = cuadro.actual === i;
      if (esActual) clase += ' vz-celda-actual';
      else if (visitados.indexOf(i) >= 0) clase += ' vz-celda-visitada';

      svg.appendChild(svgEl('rect', { x: x + 2, y: baseY, width: celdaW - 4, height: 34, rx: 4, class: clase }));
      svg.appendChild(svgEl('text', {
        x: x + celdaW / 2,
        y: baseY + 17,
        class: 'vz-nodo-texto' + (esActual ? ' vz-nodo-texto-actual' : '')
      }, arr[i]));
      svg.appendChild(svgEl('text', { x: x + celdaW / 2, y: baseY + 48, class: 'vz-etiqueta' }, i));
    }
  }

  function dibujarTrie(svg, cuadro) {
    const raiz = cuadro.raiz;
    const nodos = [];
    const aristas = [];
    let hojaX = 0;
    let maxProf = 0;

    const asignar = function (nodo, prof) {
      if (prof > maxProf) maxProf = prof;
      const letras = Object.keys(nodo.hijos).sort();
      const item = { nodo: nodo, x: 0, prof: prof };
      if (letras.length === 0) {
        item.x = hojaX++;
      } else {
        const hijosItems = [];
        for (let i = 0; i < letras.length; i++) {
          const hItem = asignar(nodo.hijos[letras[i]], prof + 1);
          hijosItems.push(hItem);
          aristas.push([item, hItem]);
        }
        item.x = (hijosItems[0].x + hijosItems[hijosItems.length - 1].x) / 2;
      }
      nodos.push(item);
      return item;
    };

    asignar(raiz, 0);
    const totalHojas = Math.max(1, hojaX);
    const pasoX = 56;
    const pasoY = 66;
    const ancho = Math.max(320, (totalHojas - 1) * pasoX + 90);
    const alto = Math.max(140, maxProf * pasoY + 86);
    svg.setAttribute('viewBox', '0 0 ' + ancho + ' ' + alto);

    const offsetX = (ancho - (totalHojas - 1) * pasoX) / 2;
    const coord = function (item) {
      return { x: offsetX + item.x * pasoX, y: 38 + item.prof * pasoY };
    };

    for (let i = 0; i < aristas.length; i++) {
      const a = coord(aristas[i][0]);
      const b = coord(aristas[i][1]);
      svg.appendChild(svgEl('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'vz-arista' }));
    }

    const visitados = cuadro.visitados || [];
    for (let i = 0; i < nodos.length; i++) {
      const item = nodos[i];
      const p = coord(item);
      let estado = 'normal';
      if (cuadro.actual === item.nodo.id) estado = 'actual';
      else if (visitados.indexOf(item.nodo.id) >= 0) estado = 'visitado';
      const label = item.nodo.id === 0 ? 'raíz' : item.nodo.letra;
      dibujarCirculoNodo(svg, p.x, p.y, label, estado, '', Boolean(item.nodo.fin));
    }
  }

  function dibujarExpresion(svg, cuadro) {
    const pila = cuadro.pila || [];
    if (pila.length === 0) {
      svg.setAttribute('viewBox', '0 0 400 120');
      svg.appendChild(svgEl('text', { x: 200, y: 60, class: 'vz-etiqueta' }, 'Pila vacía'));
      return;
    }

    const layouts = pila.map(function (arbol) { return layoutBinario(arbol); });
    const pasoX = 48;
    const pasoY = 58;
    let maxProf = 0;
    const anchos = layouts.map(function (l) {
      if (l.maxProf > maxProf) maxProf = l.maxProf;
      return Math.max(66, (l.cols - 1) * pasoX + 56);
    });

    const gap = 18;
    const totalAncho = anchos.reduce(function (s, w) { return s + w; }, 0) + gap * (pila.length - 1) + 32;
    const ancho = Math.max(360, totalAncho);
    const alto = Math.max(150, maxProf * pasoY + 104);
    svg.setAttribute('viewBox', '0 0 ' + ancho + ' ' + alto);

    let cursorX = (ancho - (totalAncho - 32)) / 2;
    for (let idx = 0; idx < pila.length; idx++) {
      const l = layouts[idx];
      const boxW = anchos[idx];
      const esTope = idx === pila.length - 1;

      svg.appendChild(svgEl('rect', {
        x: cursorX,
        y: 12,
        width: boxW,
        height: alto - 34,
        rx: 6,
        class: esTope ? 'vz-celda vz-celda-visitada' : 'vz-celda'
      }));
      svg.appendChild(svgEl('text', {
        x: cursorX + boxW / 2,
        y: alto - 8,
        class: 'vz-etiqueta'
      }, esTope ? 'Tope (' + idx + ')' : 'Pila[' + idx + ']'));

      const offsetX = cursorX + (boxW - (l.cols - 1) * pasoX) / 2;
      const coord = function (item) {
        return { x: offsetX + item.col * pasoX, y: 42 + item.prof * pasoY };
      };

      for (let i = 0; i < l.aristas.length; i++) {
        const a = coord(l.aristas[i][0]);
        const b = coord(l.aristas[i][1]);
        svg.appendChild(svgEl('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'vz-arista' }));
      }
      for (let i = 0; i < l.nodos.length; i++) {
        const item = l.nodos[i];
        const p = coord(item);
        const estado = esTope && item.prof === 0 ? 'actual' : 'normal';
        dibujarCirculoNodo(svg, p.x, p.y, item.nodo.clave, estado, '', false);
      }
      cursorX += boxW + gap;
    }
  }

  let contadorFlechas = 0;

  function dibujarGrafo(svg, cuadro) {
    const ancho = 560;
    const alto = 320;
    svg.setAttribute('viewBox', '0 0 ' + ancho + ' ' + alto);

    const nodos = cuadro.nodos || [];
    const arcos = cuadro.arcos || [];
    const mostrarPesos = cuadro.algoritmo !== 'bfs' && cuadro.algoritmo !== 'dfs';
    const prefijo = 'vz-f-' + (++contadorFlechas) + '-';

    if (cuadro.dirigido) {
      const defs = svgEl('defs');
      const crearFlecha = function (id, color) {
        const m = svgEl('marker', {
          id: id,
          viewBox: '0 0 10 10',
          refX: 9,
          refY: 5,
          markerWidth: 7,
          markerHeight: 7,
          orient: 'auto-start-reverse'
        });
        m.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: color }));
        defs.appendChild(m);
      };
      crearFlecha(prefijo + 'base', 'var(--linea)');
      crearFlecha(prefijo + 'ok', 'var(--ok)');
      crearFlecha(prefijo + 'acento', 'var(--acento)');
      crearFlecha(prefijo + 'error', 'var(--error)');
      svg.appendChild(defs);
    }

    const pos = {};
    for (let i = 0; i < nodos.length; i++) {
      const n = nodos[i];
      pos[n.id] = {
        x: 44 + (n.x / 100) * (ancho - 88),
        y: 38 + (n.y / 100) * (alto - 76)
      };
    }

    const activos = cuadro.arcosActivos || [];
    const candidatos = cuadro.arcosCandidatos || [];
    const descartados = cuadro.arcosDescartados || [];

    for (let i = 0; i < arcos.length; i++) {
      const a = pos[arcos[i][0]];
      const b = pos[arcos[i][1]];
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const x1 = a.x + ux * 20;
      const y1 = a.y + uy * 20;
      const x2 = b.x - ux * (cuadro.dirigido ? 23 : 20);
      const y2 = b.y - uy * (cuadro.dirigido ? 23 : 20);

      let clase = 'vz-arista';
      let marker = 'url(#' + prefijo + 'base)';
      if (activos.indexOf(i) >= 0) {
        clase += ' vz-arista-activa';
        marker = 'url(#' + prefijo + 'ok)';
      } else if (descartados.indexOf(i) >= 0) {
        clase += ' vz-arista-descartada';
        marker = 'url(#' + prefijo + 'error)';
      } else if (candidatos.indexOf(i) >= 0) {
        clase += ' vz-arista-candidata';
        marker = 'url(#' + prefijo + 'acento)';
      }

      const attrs = { x1: x1, y1: y1, x2: x2, y2: y2, class: clase };
      if (cuadro.dirigido) attrs['marker-end'] = marker;
      svg.appendChild(svgEl('line', attrs));

      if (mostrarPesos) {
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        svg.appendChild(svgEl('rect', {
          x: mx - 12, y: my - 9, width: 24, height: 18, rx: 4,
          class: 'vz-peso-fondo'
        }));
        svg.appendChild(svgEl('text', { x: mx, y: my, class: 'vz-peso' }, arcos[i][2]));
      }
    }

    const visitados = cuadro.visitados || [];
    for (let i = 0; i < nodos.length; i++) {
      const id = nodos[i].id;
      const p = pos[id];
      let estado = 'normal';
      if (cuadro.actual === id) estado = 'actual';
      else if (visitados.indexOf(id) >= 0) estado = 'visitado';
      dibujarCirculoNodo(svg, p.x, p.y, id, estado, '', false);
    }
  }

  function renderizarAuxiliar(contenedor, cuadro) {
    contenedor.innerHTML = '';

    if (cuadro.tipo === 'arbol' && Array.isArray(cuadro.orden) && cuadro.orden.length > 0) {
      const fila = htmlEl('div', 'vz-chips');
      fila.appendChild(htmlEl('span', 'vz-chip-titulo', 'Orden:'));
      for (let i = 0; i < cuadro.orden.length; i++) {
        fila.appendChild(htmlEl('span', 'vz-chip', cuadro.orden[i]));
      }
      contenedor.appendChild(fila);
    }

    if (cuadro.tipo === 'avl' && Array.isArray(cuadro.rotaciones) && cuadro.rotaciones.length > 0) {
      const fila = htmlEl('div', 'vz-chips');
      fila.appendChild(htmlEl('span', 'vz-chip-titulo', 'Rotaciones:'));
      for (let i = 0; i < cuadro.rotaciones.length; i++) {
        fila.appendChild(htmlEl('span', 'vz-chip', cuadro.rotaciones[i]));
      }
      contenedor.appendChild(fila);
    }

    if (cuadro.tipo === 'expresion' && Array.isArray(cuadro.tokens) && cuadro.tokens.length > 0) {
      const fila = htmlEl('div', 'vz-chips');
      fila.appendChild(htmlEl('span', 'vz-chip-titulo', 'Posfija:'));
      for (let i = 0; i < cuadro.tokens.length; i++) {
        const chip = htmlEl('span', 'vz-chip', cuadro.tokens[i]);
        if (i === cuadro.indiceToken) {
          chip.style.borderColor = 'var(--acento)';
          chip.style.fontWeight = '700';
        }
        fila.appendChild(chip);
      }
      contenedor.appendChild(fila);
    }

    if (cuadro.tipo === 'grafo') {
      if (cuadro.estructuraNombre && Array.isArray(cuadro.estructura)) {
        const fila = htmlEl('div', 'vz-chips');
        fila.appendChild(htmlEl('span', 'vz-chip-titulo', cuadro.estructuraNombre + ':'));
        if (cuadro.estructura.length === 0) {
          fila.appendChild(htmlEl('span', 'vz-chip', 'vacía'));
        } else {
          for (let i = 0; i < cuadro.estructura.length; i++) {
            fila.appendChild(htmlEl('span', 'vz-chip', cuadro.estructura[i]));
          }
        }
        if (Array.isArray(cuadro.orden) && cuadro.orden.length > 0) {
          fila.appendChild(htmlEl('span', 'vz-chip-titulo', 'Recorrido:'));
          for (let i = 0; i < cuadro.orden.length; i++) {
            fila.appendChild(htmlEl('span', 'vz-chip', cuadro.orden[i]));
          }
        }
        contenedor.appendChild(fila);
      }

      if (cuadro.tablaD && cuadro.tablaPred) {
        const tabla = htmlEl('table', 'vz-tabla');
        const thead = document.createElement('thead');
        const trH = document.createElement('tr');
        trH.appendChild(htmlEl('th', '', 'Vértice'));
        trH.appendChild(htmlEl('th', '', 'D'));
        trH.appendChild(htmlEl('th', '', 'Predecesor'));
        thead.appendChild(trH);
        tabla.appendChild(thead);

        const tbody = document.createElement('tbody');
        for (let i = 0; i < cuadro.nodos.length; i++) {
          const id = cuadro.nodos[i].id;
          const tr = document.createElement('tr');
          tr.appendChild(htmlEl('td', '', id));
          const dVal = cuadro.tablaD[id];
          tr.appendChild(htmlEl('td', '', dVal === Infinity ? '∞' : dVal));
          const pVal = cuadro.tablaPred[id];
          tr.appendChild(htmlEl('td', '', pVal === null ? '—' : pVal));
          tbody.appendChild(tr);
        }
        tabla.appendChild(tbody);
        contenedor.appendChild(tabla);
      }
    }
  }

  /* ========================================================================
   * Función pública Visual.montar(elemento, spec)
   * ====================================================================== */

  const montajesActivos = typeof WeakMap !== 'undefined' ? new WeakMap() : null;

  function clonarSpec(spec) {
    return JSON.parse(JSON.stringify(spec));
  }

  function montar(elemento, spec) {
    if (!elemento || typeof document === 'undefined') return;
    inyectarEstilos();

    if (montajesActivos && montajesActivos.has(elemento)) {
      const limpiarAnterior = montajesActivos.get(elemento);
      limpiarAnterior();
    }
    elemento.innerHTML = '';

    let specActual = clonarSpec(spec || {});
    let listaPasos = pasos(specActual);
    let indice = 0;
    let timer = null;

    const caja = htmlEl('div', 'vz-caja');
    const barraExtra = htmlEl('div', 'vz-barra-extra');
    const msgError = htmlEl('div', 'vz-error');
    const escenario = htmlEl('div', 'vz-escenario');
    const svg = svgEl('svg', { class: 'vz-svg', role: 'img', 'aria-label': 'Visualización paso a paso' });
    escenario.appendChild(svg);
    const aux = htmlEl('div', 'vz-aux');
    const textoEl = htmlEl('div', 'vz-texto');
    textoEl.setAttribute('aria-live', 'polite');

    const controles = htmlEl('div', 'vz-controles');
    const grupoBotones = htmlEl('div', 'vz-grupo-botones');
    const btnAnt = htmlEl('button', 'vz-btn', 'Retroceder');
    const btnSig = htmlEl('button', 'vz-btn', 'Avanzar');
    const btnAuto = htmlEl('button', 'vz-btn', 'Automático');
    const btnReiniciar = htmlEl('button', 'vz-btn', 'Reiniciar');
    btnAnt.type = 'button';
    btnSig.type = 'button';
    btnAuto.type = 'button';
    btnReiniciar.type = 'button';
    grupoBotones.appendChild(btnAnt);
    grupoBotones.appendChild(btnSig);
    grupoBotones.appendChild(btnAuto);
    grupoBotones.appendChild(btnReiniciar);

    const contador = htmlEl('span', 'vz-contador', '');
    controles.appendChild(grupoBotones);
    controles.appendChild(contador);

    const detenerAuto = function () {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
      btnAuto.textContent = 'Automático';
      btnAuto.classList.remove('vz-btn-activo');
    };

    const dibujarActual = function () {
      const cuadro = listaPasos[indice] || { tipo: 'vacio', texto: '' };
      const antes = new Map();
      svg.querySelectorAll('[data-k]').forEach(function (g) { antes.set(g.dataset.k, antes.has(g.dataset.k) ? null : g.dataset); });
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      if (cuadro.tipo === 'arbol' || cuadro.tipo === 'avl') {
        dibujarArbolBinario(svg, cuadro);
      } else if (cuadro.tipo === 'hash') {
        dibujarHash(svg, cuadro);
      } else if (cuadro.tipo === 'heap') {
        dibujarHeap(svg, cuadro);
      } else if (cuadro.tipo === 'trie') {
        dibujarTrie(svg, cuadro);
      } else if (cuadro.tipo === 'expresion') {
        dibujarExpresion(svg, cuadro);
      } else if (cuadro.tipo === 'grafo') {
        dibujarGrafo(svg, cuadro);
      } else {
        svg.setAttribute('viewBox', '0 0 400 100');
        svg.appendChild(svgEl('text', { x: 200, y: 50, class: 'vz-etiqueta' }, cuadro.texto || ''));
      }

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) svg.querySelectorAll('[data-k]').forEach(function (g) {
        const a = antes.get(g.dataset.k);
        if (a && (a.x !== g.dataset.x || a.y !== g.dataset.y)) g.animate([{ transform: 'translate(' + (a.x - g.dataset.x) + 'px,' + (a.y - g.dataset.y) + 'px)' }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.2,0,0,1)' });
      });
      renderizarAuxiliar(aux, cuadro);
      textoEl.textContent = cuadro.texto || '';
      contador.textContent = 'Paso ' + (indice + 1) + ' de ' + listaPasos.length;
      btnAnt.disabled = indice <= 0;
      btnSig.disabled = indice >= listaPasos.length - 1;
    };

    const recalcular = function (nuevoIndice) {
      detenerAuto();
      listaPasos = pasos(specActual);
      indice = Math.max(0, Math.min(nuevoIndice || 0, listaPasos.length - 1));
      dibujarActual();
    };

    const parsearNumero = function (raw) {
      const limpio = String(raw || '').trim();
      if (limpio === '' || isNaN(Number(limpio))) return null;
      return Number(limpio);
    };

    // Controles interactivos y selectores según el tipo
    let tieneBarraExtra = false;

    if (specActual.tipo === 'arbol') {
      const m = specActual.modo || 'preorden';
      if (m === 'preorden' || m === 'inorden' || m === 'postorden') {
        tieneBarraExtra = true;
        const modos = [
          { id: 'preorden', texto: 'Preorden' },
          { id: 'inorden', texto: 'Inorden' },
          { id: 'postorden', texto: 'Postorden' }
        ];
        const botonesModo = [];
        const actualizarActivos = function () {
          for (let i = 0; i < botonesModo.length; i++) {
            const b = botonesModo[i];
            if (b.dataset.modo === specActual.modo) b.classList.add('vz-btn-activo');
            else b.classList.remove('vz-btn-activo');
          }
        };
        for (let i = 0; i < modos.length; i++) {
          const btn = htmlEl('button', 'vz-btn', modos[i].texto);
          btn.type = 'button';
          btn.dataset.modo = modos[i].id;
          btn.addEventListener('click', function () {
            specActual.modo = btn.dataset.modo;
            actualizarActivos();
            recalcular(0);
          });
          botonesModo.push(btn);
          barraExtra.appendChild(btn);
        }
        actualizarActivos();
      } else if (m === 'buscar' || m === 'insertar' || m === 'eliminar') {
        tieneBarraExtra = true;
        const input = htmlEl('input', 'vz-input');
        input.type = 'text';
        input.placeholder = m === 'insertar' ? 'Nueva clave' : 'Clave objetivo';
        if (m !== 'insertar' && specActual.objetivo !== undefined) {
          input.value = String(specActual.objetivo);
        }
        const textoBtn = m === 'buscar' ? 'Buscar' : (m === 'insertar' ? 'Agregar clave' : 'Eliminar');
        const btn = htmlEl('button', 'vz-btn', textoBtn);
        btn.type = 'button';
        btn.addEventListener('click', function () {
          const num = parsearNumero(input.value);
          if (num === null) {
            msgError.textContent = 'Ingresa un número válido.';
            return;
          }
          msgError.textContent = '';
          if (m === 'insertar') {
            if (!Array.isArray(specActual.claves)) specActual.claves = [];
            const pasosAntes = listaPasos.length;
            specActual.claves.push(num);
            input.value = '';
            recalcular(pasosAntes > 0 ? pasosAntes : 0);
          } else {
            specActual.objetivo = num;
            recalcular(0);
          }
        });
        barraExtra.appendChild(input);
        barraExtra.appendChild(btn);
      }
    } else if (specActual.tipo === 'avl') {
      tieneBarraExtra = true;
      const input = htmlEl('input', 'vz-input vz-input-ancho');
      input.type = 'text';
      input.placeholder = 'Claves separadas por coma (ej: 68, 45, 29)';
      input.value = Array.isArray(specActual.claves) ? specActual.claves.join(', ') : '';
      const btn = htmlEl('button', 'vz-btn', 'Aplicar claves');
      btn.type = 'button';
      btn.addEventListener('click', function () {
        const partes = input.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
        if (partes.length === 0) {
          msgError.textContent = 'Ingresa al menos un número separado por coma.';
          return;
        }
        const nums = [];
        for (let i = 0; i < partes.length; i++) {
          const n = parsearNumero(partes[i]);
          if (n === null) {
            msgError.textContent = 'Valor inválido: "' + partes[i] + '". Usa solo números separados por coma.';
            return;
          }
          nums.push(n);
        }
        msgError.textContent = '';
        specActual.claves = nums;
        recalcular(0);
      });
      barraExtra.appendChild(input);
      barraExtra.appendChild(btn);
    } else if (specActual.tipo === 'hash') {
      tieneBarraExtra = true;
      const input = htmlEl('input', 'vz-input');
      input.type = 'text';
      input.placeholder = 'Clave numérica';
      const agregarOp = function (op) {
        const num = parsearNumero(input.value);
        if (num === null) {
          msgError.textContent = 'Ingresa un número entero válido.';
          return;
        }
        msgError.textContent = '';
        if (!Array.isArray(specActual.operaciones)) specActual.operaciones = [];
        const pasosAntes = listaPasos.length;
        specActual.operaciones.push({ op: op, clave: Math.trunc(num) });
        input.value = '';
        recalcular(pasosAntes);
      };
      const btnIns = htmlEl('button', 'vz-btn', 'Insertar');
      const btnBus = htmlEl('button', 'vz-btn', 'Buscar');
      const btnEli = htmlEl('button', 'vz-btn', 'Eliminar');
      btnIns.type = 'button';
      btnBus.type = 'button';
      btnEli.type = 'button';
      btnIns.addEventListener('click', function () { agregarOp('insertar'); });
      btnBus.addEventListener('click', function () { agregarOp('buscar'); });
      btnEli.addEventListener('click', function () { agregarOp('eliminar'); });
      barraExtra.appendChild(input);
      barraExtra.appendChild(btnIns);
      barraExtra.appendChild(btnBus);
      barraExtra.appendChild(btnEli);
    } else if (specActual.tipo === 'heap') {
      tieneBarraExtra = true;
      const input = htmlEl('input', 'vz-input');
      input.type = 'text';
      input.placeholder = 'Valor numérico';
      const btnEnc = htmlEl('button', 'vz-btn', 'Encolar');
      const btnDes = htmlEl('button', 'vz-btn', 'Desencolar');
      btnEnc.type = 'button';
      btnDes.type = 'button';
      btnEnc.addEventListener('click', function () {
        const num = parsearNumero(input.value);
        if (num === null) {
          msgError.textContent = 'Ingresa un número válido para encolar.';
          return;
        }
        msgError.textContent = '';
        if (!Array.isArray(specActual.operaciones)) specActual.operaciones = [];
        const pasosAntes = listaPasos.length;
        specActual.operaciones.push({ op: 'encolar', valor: num });
        input.value = '';
        recalcular(pasosAntes);
      });
      btnDes.addEventListener('click', function () {
        msgError.textContent = '';
        if (!Array.isArray(specActual.operaciones)) specActual.operaciones = [];
        const pasosAntes = listaPasos.length;
        specActual.operaciones.push({ op: 'desencolar' });
        recalcular(pasosAntes);
      });
      barraExtra.appendChild(input);
      barraExtra.appendChild(btnEnc);
      barraExtra.appendChild(btnDes);
    } else if (specActual.tipo === 'trie') {
      tieneBarraExtra = true;
      const input = htmlEl('input', 'vz-input');
      input.type = 'text';
      input.placeholder = 'Palabra (solo a-z)';
      const ejecutarTrie = function (op) {
        const pal = String(input.value || '').trim().toLowerCase();
        if (!/^[a-z]+$/.test(pal)) {
          msgError.textContent = 'Usa solo letras de la a a la z (sin espacios ni tildes).';
          return;
        }
        msgError.textContent = '';
        if (!Array.isArray(specActual.operaciones)) specActual.operaciones = [];
        const pasosAntes = listaPasos.length;
        specActual.operaciones.push({ op: op, palabra: pal });
        input.value = '';
        recalcular(pasosAntes);
      };
      const btnIns = htmlEl('button', 'vz-btn', 'Insertar');
      const btnBus = htmlEl('button', 'vz-btn', 'Buscar');
      btnIns.type = 'button';
      btnBus.type = 'button';
      btnIns.addEventListener('click', function () { ejecutarTrie('insertar'); });
      btnBus.addEventListener('click', function () { ejecutarTrie('buscar'); });
      barraExtra.appendChild(input);
      barraExtra.appendChild(btnIns);
      barraExtra.appendChild(btnBus);
    }

    if (tieneBarraExtra) {
      caja.appendChild(barraExtra);
      caja.appendChild(msgError);
    }
    caja.appendChild(escenario);
    caja.appendChild(aux);
    caja.appendChild(textoEl);
    caja.appendChild(controles);
    elemento.appendChild(caja);

    btnAnt.addEventListener('click', function () {
      detenerAuto();
      if (indice > 0) {
        indice--;
        dibujarActual();
      }
    });

    btnSig.addEventListener('click', function () {
      detenerAuto();
      if (indice < listaPasos.length - 1) {
        indice++;
        dibujarActual();
      }
    });

    btnReiniciar.addEventListener('click', function () {
      detenerAuto();
      indice = 0;
      dibujarActual();
    });

    btnAuto.addEventListener('click', function () {
      if (timer !== null) {
        detenerAuto();
        return;
      }
      if (indice >= listaPasos.length - 1) {
        indice = 0;
        dibujarActual();
      }
      btnAuto.textContent = 'Pausar';
      btnAuto.classList.add('vz-btn-activo');
      timer = setInterval(function () {
        if (!elemento.isConnected) {
          detenerAuto();
          return;
        }
        if (indice < listaPasos.length - 1) {
          indice++;
          dibujarActual();
        } else {
          detenerAuto();
        }
      }, 1100);
    });

    if (montajesActivos) {
      montajesActivos.set(elemento, detenerAuto);
    }

    dibujarActual();
  }

  raiz.Visual = { pasos: pasos, montar: montar };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = raiz.Visual;
  }
})(typeof window !== 'undefined' ? window : globalThis);
