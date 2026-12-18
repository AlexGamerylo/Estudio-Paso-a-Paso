(function () {
const NODO = `class BSTNode<E,K>{
    private E contenido;
    private K clave;
    private BST<E,K> izq, der;
    public BSTNode(K clave, E contenido){ this.contenido=contenido; this.clave=clave; izq=der=null; }
    public E getValor(){ return contenido; }
    public K getClave(){ return clave; }
    public BST<E,K> getIzq(){ return izq; }
    public BST<E,K> getDer(){ return der; }
    public void setIzq(BST<E,K> izq){ this.izq=izq; }
    public void setDer(BST<E,K> der){ this.der=der; }
    public void setClave(K clave){ this.clave=clave; }
    public void setValor(E valor){ this.contenido=valor; }
}
`;
const BST = `class BST<E,K>{
    private BSTNode<E,K> root;
    private Comparator<K> cmp;
    public BST(Comparator<K> cmp){ root=null; this.cmp=cmp; }
    public boolean estaVacio(){ return root==null; }
`;
const INSERTAR = `    public void insertar(BSTNode<E,K> hijo){
        if(«estaVacio()»){
            this.root = «hijo»;
            this.root.setIzq(«new BST<>(cmp)»);
            this.root.setDer(«new BST<>(cmp)»);
            return;
        }
        int r = cmp.compare(«hijo.getClave(), root.getClave()»);
        if(r == 0) «return»;
        if(r > 0) «root.getDer().insertar(hijo)»;
        else «root.getIzq().insertar(hijo)»;
    }`;
const MAYMEN = `    BST<E,K> getMayorMenores(){
        BST<E,K> menores = «this.root.getIzq()»;
        while(«!menores.root.getDer().estaVacio()»){
            menores = «menores.root.getDer()»;
        }
        return menores;
    }
    BST<E,K> getMenorMayores(){
        BST<E,K> mayores = «this.root.getDer()»;
        while(«!mayores.root.getIzq().estaVacio()»){
            mayores = «mayores.root.getIzq()»;
        }
        return mayores;
    }`;
const sin = (s) => s.replace(/[«»]/g, '') + '\n';
const PRE = `    public void recorrer(){
        if(estaVacio()) return;
        System.out.print(root.getClave() + " ");
        root.getIzq().recorrer();
        root.getDer().recorrer();
    }
`;
const MAIN = `}
class Main {
    static BST<String,Integer> armar(int... v){
        Comparator<Integer> comparador = Integer::compare;
        BST<String,Integer> t = new BST<>(comparador);
        for(int x : v) t.insertar(new BSTNode<>(x, "est" + x));
        return t;
    }
    public static void main(String[] args){
        BST<String,Integer> arbol = armar(3,1,0,2,5,7,6,8);
`;
const vacio = [/estaVacio\s*\(/, 'Caso base: ¿qué pasa si <code>estaVacio()</code>?'];
const comp = [/cmp\.compare/, 'Compara claves con <code>cmp.compare(...)</code>, nunca con <code>&lt;</code> o <code>&gt;</code>.'];

ej('bst-insertar', {
  t: 'BST: insertar',
  pide: 'Escribe <code>insertar(BSTNode&lt;E,K&gt; hijo)</code> como en el video: si está vacío, el hijo es la raíz y se le ponen dos <code>BST</code> vacíos. Si no, baja al lado que toca.',
  antes: NODO + BST + PRE, sol: INSERTAR,
  despues: MAIN + `        arbol.recorrer(); System.out.println();
        BST<String,Integer> rep = armar(5,5,2);
        rep.recorrer(); System.out.println();
    }
}`,
  claves: [[/void\s+insertar\s*\(/, 'Firma: <code>public void insertar(BSTNode&lt;E,K&gt; hijo)</code>.'], vacio, [/root\s*=\s*hijo/, 'Árbol vacío: el hijo pasa a ser la raíz.'], [/setIzq\s*\(\s*new\s+BST/, 'Dale a la raíz un izquierdo vacío: <code>setIzq(new BST&lt;&gt;(cmp))</code>.'], [/setDer\s*\(\s*new\s+BST/, 'Y un derecho vacío.'], comp, [/hijo\.getClave/, 'La clave nueva es <code>hijo.getClave()</code>. (La profe se equivocó aquí con <code>hijo.root</code>.)'], [/==\s*0/, 'Si <code>r == 0</code>, está repetida: return.'], [/getDer\s*\(\s*\)\.insertar/, 'Mayor: <code>root.getDer().insertar(hijo)</code>.'], [/getIzq\s*\(\s*\)\.insertar/, 'Menor: <code>root.getIzq().insertar(hijo)</code>.']],
  pistas: ['Los hijos de un nodo son otros BST. Por eso puedes llamar a insertar sobre ellos.', 'No olvides el <code>return</code> después de crear la raíz.'],
});
ej('bst-buscar', {
  t: 'BST: buscar',
  pide: 'Escribe <code>buscar(K clave)</code>: devuelve el <code>BSTNode</code> o <code>null</code>.',
  antes: NODO + BST + sin(INSERTAR),
  sol: `    public BSTNode<E,K> buscar(K clave){
        if(«estaVacio()») return «null»;
        int r = cmp.compare(«clave, root.getClave()»);
        if(r == 0) return «root»;
        if(r > 0) return «root.getDer().buscar(clave)»;
        return «root.getIzq().buscar(clave)»;
    }`,
  despues: MAIN + `        System.out.println("buscar 6 = " + arbol.buscar(6).getValor());
        System.out.println("buscar 0 = " + arbol.buscar(0).getValor());
        System.out.println("buscar 9 = " + arbol.buscar(9));
    }
}`,
  claves: [[/BSTNode\s*<\s*E\s*,\s*K\s*>\s+buscar\s*\(/, 'Firma: <code>public BSTNode&lt;E,K&gt; buscar(K clave)</code>.'], vacio, [/return\s+null/, 'Árbol vacío: no está, devuelve <code>null</code>.'], comp, [/return\s+root\s*;/, 'Si la comparación da 0, devuelve <code>root</code>.'], [/getDer\s*\(\s*\)\.buscar/, 'Mayor: busca a la derecha.'], [/getIzq\s*\(\s*\)\.buscar/, 'Menor: busca a la izquierda.'], [/return\s+root\.get(Der|Izq)/, 'No olvides el <code>return</code> delante de la llamada recursiva.']],
  pistas: ['El orden de compare importa: primero la clave buscada, luego la de la raíz.'],
});
ej('bst-minimo', {
  t: 'Reto: mínimo',
  pide: 'Escribe <code>minimo()</code> <b>sin recorrer todo el árbol</b>: devuelve el nodo con la clave más pequeña, o <code>null</code> si está vacío.',
  antes: NODO + BST + sin(INSERTAR),
  sol: `    public BSTNode<E,K> minimo(){
        if(estaVacio()) return null;
        if(«root.getIzq().estaVacio()») return «root»;
        return «root.getIzq().minimo()»;
    }`,
  despues: MAIN + `        System.out.println("minimo = " + arbol.minimo().getClave());
        System.out.println("minimo sin lado izquierdo = " + armar(4,9).minimo().getClave());
        System.out.println("minimo vacio = " + armar().minimo());
    }
}`,
  claves: [[/minimo\s*\(\s*\)\s*\{/, 'Firma: <code>public BSTNode&lt;E,K&gt; minimo()</code>.'], vacio, [/getIzq/, 'Los menores están siempre a la izquierda.'], [/getIzq\s*\(\s*\)\.estaVacio/, 'Si ya no hay nada a la izquierda, tú eres el mínimo.'], [/getIzq\s*\(\s*\)\.minimo|while/, 'Si hay izquierda, pregúntale a ella.']],
  pistas: ['No hace falta comparar nada.'],
});
ej('bst-rango', {
  t: 'Reto: contar en rango',
  pide: 'Escribe <code>contarEnRango(K min, K max)</code>: cuántas claves están entre min y max, incluidos. Descarta ramas que no sirven. Sirve para "reservas por rango" del proyecto.',
  antes: NODO + BST + sin(INSERTAR),
  sol: `    public int contarEnRango(K min, K max){
        if(estaVacio()) return «0»;
        int rMin = cmp.compare(root.getClave(), «min»);
        int rMax = cmp.compare(root.getClave(), «max»);
        int total = 0;
        if(«rMin >= 0 && rMax <= 0») total = 1;
        if(«rMin > 0») total += root.getIzq().contarEnRango(min, max);
        if(«rMax < 0») total += root.getDer().contarEnRango(min, max);
        return total;
    }`,
  despues: MAIN + `        System.out.println("entre 2 y 6 = " + arbol.contarEnRango(2,6));
        System.out.println("entre 0 y 8 = " + arbol.contarEnRango(0,8));
        System.out.println("entre 20 y 30 = " + arbol.contarEnRango(20,30));
    }
}`,
  claves: [[/int\s+contarEnRango\s*\(/, 'Firma: <code>public int contarEnRango(K min, K max)</code>.'], vacio, comp, [/&&/, 'La raíz cuenta si es mayor o igual a min <b>y</b> menor o igual a max.'], [/getIzq\s*\(\s*\)\.contarEnRango/, 'A la izquierda solo se va si la raíz es mayor que min.'], [/getDer\s*\(\s*\)\.contarEnRango/, 'A la derecha solo si la raíz es menor que max.'], [/return\s+\w+\s*;/, 'Devuelve el total.']],
  pistas: ['Haz dos comparaciones: una contra min y otra contra max.'],
});
ej('bst-reemplazo', {
  t: 'BST: los reemplazos',
  pide: 'Escribe <code>getMayorMenores()</code> y <code>getMenorMayores()</code>. Devuelven un <code>BST</code>, no un nodo.',
  antes: NODO + BST + sin(INSERTAR), sol: MAYMEN,
  despues: `    K claveRaiz(){ return root.getClave(); }
` + MAIN + `        System.out.println("mayor de los menores de 3 = " + arbol.getMayorMenores().claveRaiz());
        System.out.println("menor de los mayores de 3 = " + arbol.getMenorMayores().claveRaiz());
        BST<String,Integer> b = armar(50,20,10,40,30,80,60,70);
        System.out.println("mayor de los menores de 50 = " + b.getMayorMenores().claveRaiz());
        System.out.println("menor de los mayores de 50 = " + b.getMenorMayores().claveRaiz());
    }
}`,
  claves: [[/getMayorMenores\s*\(\s*\)\s*\{/, 'Firma: <code>BST&lt;E,K&gt; getMayorMenores()</code>.'], [/=\s*(this\.)?root\.getIzq/, 'Mayor de los menores: una vez a la izquierda...'], [/while/, '...y luego todo a la derecha con un <code>while</code>.'], [/root\.getDer\s*\(\s*\)\.estaVacio/, 'El while sigue mientras el derecho <b>no</b> esté vacío.'], [/getMenorMayores\s*\(\s*\)\s*\{/, 'Ahora <code>BST&lt;E,K&gt; getMenorMayores()</code>, en espejo.'], [/=\s*(this\.)?root\.getDer/, 'Una vez a la derecha...'], [/root\.getIzq\s*\(\s*\)\.estaVacio/, '...y luego todo a la izquierda.'], [/return/, 'Devuelve el BST donde te quedaste.']],
  pistas: ['Escribe la primera y la segunda es igual cambiando Izq por Der.'],
});
ej('bst-eliminar', {
  t: 'BST: eliminar',
  pide: 'Escribe <code>eliminar(K clave)</code>. Ya tienes <code>getMayorMenores()</code> y <code>getMenorMayores()</code>. Tres casos: hoja, hay izquierdo, solo hay derecho.',
  antes: NODO + BST + PRE + sin(INSERTAR) + sin(MAYMEN),
  sol: `    public void eliminar(K clave){
        if(estaVacio()) return;
        int r = cmp.compare(clave, root.getClave());
        if(r == 0){
            if(«root.getIzq().estaVacio() && root.getDer().estaVacio()»){
                «root = null»;
                return;
            }
            BST<E,K> reemplazo;
            if(!root.getIzq().estaVacio()){
                reemplazo = «getMayorMenores()»;
                root.setClave(reemplazo.root.getClave());
                root.setValor(reemplazo.root.getValor());
                reemplazo.root = «reemplazo.root.getIzq().root»;
            } else {
                reemplazo = «getMenorMayores()»;
                root.setClave(reemplazo.root.getClave());
                root.setValor(reemplazo.root.getValor());
                reemplazo.root = «reemplazo.root.getDer().root»;
            }
            return;
        }
        if(r > 0) «root.getDer().eliminar(clave)»;
        else «root.getIzq().eliminar(clave)»;
    }`,
  despues: MAIN + `        arbol.eliminar(0); arbol.recorrer(); System.out.println("<- sin 0 (hoja)");
        arbol.eliminar(3); arbol.recorrer(); System.out.println("<- sin 3 (raiz)");
        arbol.eliminar(5); arbol.recorrer(); System.out.println("<- sin 5 (solo derecho)");
        arbol.eliminar(99); arbol.recorrer(); System.out.println("<- 99 no estaba");
        BST<String,Integer> b = armar(50,20,10,40,30);
        b.eliminar(50); b.recorrer(); System.out.println("<- el reemplazo tenia hijo");
    }
}`,
  claves: [[/void\s+eliminar\s*\(/, 'Firma: <code>public void eliminar(K clave)</code>.'], vacio, comp, [/getIzq\s*\(\s*\)\.estaVacio\s*\(\s*\)\s*&&/, 'Caso 1, hoja: los dos lados están vacíos.'], [/root\s*=\s*null/, 'Si es hoja: <code>root = null</code> y return.'], [/getMayorMenores/, 'Caso 2, hay izquierdo: el reemplazo es <code>getMayorMenores()</code>.'], [/setClave/, 'Copia la clave del reemplazo a la raíz.'], [/setValor/, 'Copia también el valor.'], [/\.root\s*=\s*\w+\.root\.getIzq\s*\(\s*\)\.root/, 'Sáltate el reemplazo: <code>reemplazo.root = reemplazo.root.getIzq().root</code>.'], [/getMenorMayores/, 'Caso 3, solo derecho: el reemplazo es <code>getMenorMayores()</code>.'], [/\.root\s*=\s*\w+\.root\.getDer\s*\(\s*\)\.root/, 'Aquí se salta hacia <code>getDer()</code>, no hacia getIzq.'], [/getDer\s*\(\s*\)\.eliminar/, 'Si la clave es mayor, sigue a la derecha.'], [/getIzq\s*\(\s*\)\.eliminar/, 'Si es menor, sigue a la izquierda.']],
  pistas: ['No borras el nodo: le copias los datos del reemplazo y borras el reemplazo.', 'El mayor de los menores nunca tiene derecho; solo puede tener izquierdo. Por eso se salta hacia ahí.', 'Ese último paso es distinto en cada caso. Fue el error que la profe corrigió en la parte 2.'],
});

const C = [3, 1, 0, 2, 5, 7, 6, 8];
leccion(2, 'bst-insertar', 'BST: menores a un lado, mayores al otro', [
  texto('La regla', '<p>En un <b>árbol binario de búsqueda</b>, para <b>cualquier</b> nodo: todo lo de la izquierda es menor y todo lo de la derecha es mayor.</p><p>Así, en cada paso descartas un lado entero.</p><p>En clase el nodo guarda <b>clave</b> y <b>contenido</b> (<code>BSTNode&lt;E,K&gt;</code>), y sus hijos son <b>otros BST</b>. Por eso verás <code>root.getIzq().insertar(...)</code>.</p>'),
  visual('Inserta 3, 1, 0, 2, 5, 7, 6, 8', 'Son las claves del video. Prueba a agregar la tuya.', { tipo: 'arbol', claves: C, modo: 'insertar' }),
  codigo('El código, parte por parte', 'bst-insertar', [['if(estaVacio())', 6, 'Caso base: aquí va. El hijo es la raíz y nace con dos árboles vacíos.'], ['int r =', 1, 'Positivo: la clave nueva es mayor. Negativo: es menor. Cero: igual.'], ['if(r == 0)', 1, 'No se aceptan claves repetidas.'], ['if(r > 0)', 2, 'Se le pasa el trabajo al lado que toca.']]),
  replica('bst-insertar'),
]);
leccion(2, 'bst-buscar', 'BST: buscar', [
  texto('Igual que adivinar un número', '<p>"¿Es 5?" "Más alto." Y ya no miras los menores. Cada comparación elimina un lado completo.</p>'),
  visual('Buscando el 6', 'Cuenta cuántas comparaciones hace.', { tipo: 'arbol', claves: C, modo: 'buscar', objetivo: 6 }),
  codigo('El código, parte por parte', 'bst-buscar', [['if(estaVacio())', 1, 'Llegaste a un lugar vacío: no está.'], ['if(r == 0)', 1, 'Encontrado: se devuelve el nodo.'], ['if(r > 0)', 2, 'A la derecha si es mayor; si no, a la izquierda. El <code>return</code> trae la respuesta de vuelta.']]),
  replica('bst-buscar'),
  reto('bst-minimo'),
  reto('bst-rango'),
]);
leccion(2, 'bst-reemplazo', 'Eliminar (1): quién reemplaza', [
  texto('El problema de borrar', '<p>Si borras un nodo con hijos, alguien debe ocupar su lugar sin romper el orden. Solo hay dos candidatos:</p><ul><li><b>Mayor de los menores</b>: una vez a la izquierda y todo a la derecha.</li><li><b>Menor de los mayores</b>: una vez a la derecha y todo a la izquierda.</li></ul>'),
  codigo('Los dos buscadores', 'bst-reemplazo', [['menores = this.root.getIzq()', 1, 'Una vez a la izquierda.'], ['while(!menores', 3, 'Mientras haya algo a la derecha, se avanza.'], ['mayores = this.root.getDer()', 4, 'El espejo: una a la derecha y luego todo a la izquierda.']]),
  replica('bst-reemplazo'),
]);
leccion(2, 'bst-eliminar', 'Eliminar (2): los tres casos', [
  texto('Los casos de clase', '<ol><li><b>Hoja</b>: <code>root = null</code>.</li><li><b>Hay izquierdo</b>: copia el mayor de los menores y salta hacia su <code>getIzq()</code>.</li><li><b>Solo derecho</b>: copia el menor de los mayores y salta hacia su <code>getDer()</code>.</li></ol>'),
  visual('Eliminar la raíz (3)', 'El 2 sube porque es el mayor de los menores.', { tipo: 'arbol', claves: C, modo: 'eliminar', objetivo: 3 }),
  codigo('El código, parte por parte', 'bst-eliminar', [['if(root.getIzq().estaVacio() &&', 4, 'Caso 1: es hoja, se quita.'], ['if(!root.getIzq().estaVacio())', 5, 'Caso 2: copia clave y valor del reemplazo, y lo desconecta saltando a su izquierdo.'], ['} else {', 6, 'Caso 3: lo mismo con el menor de los mayores, saltando a su <b>derecho</b>.'], ['if(r > 0)', 2, 'Todavía no es este nodo: sigue bajando.']]),
  replica('bst-eliminar'),
  quiz('¿Por qué el mayor de los menores no tiene hijo derecho?', ['Porque siempre es hoja', 'Porque si lo tuviera, ese hijo sería mayor y sería él el reemplazo', 'Porque se borra antes'], 1, 'Avanzas a la derecha hasta que ya no hay más. Pero sí puede tener izquierdo.'),
]);

leccion(3, 'avl-idea', 'AVL: el factor de equilibrio', [
  texto('Cuando el BST se vuelve lista', '<p>Si insertas 12, 18, 27, 35 en orden, todo cae a la derecha y buscar vuelve a ser O(n).</p><p>Un <b>AVL</b> se mantiene equilibrado. Para cada nodo:</p><p><code>FE = altura(derecho) − altura(izquierdo)</code></p><p>Debe ser <b>−1, 0 o 1</b>. Con 2 o −2 hay que <b>rotar</b>. En clase se trabajó solo en papel.</p><p class="nota">La diapositiva con código Java calcula el balance al revés (izquierdo − derecho). Para el papel usa derecho − izquierdo.</p>'),
  texto('Cómo elegir la rotación', '<p>n es el nodo con ±2 y n1 es su hijo de ese lado.</p><table><tr><th>FE de n</th><th>FE de n1</th><th>Rotación</th><th>Sube</th></tr><tr><td>−2</td><td>−1</td><td>II</td><td>n1</td></tr><tr><td>+2</td><td>+1</td><td>DD</td><td>n1</td></tr><tr><td>−2</td><td>+1</td><td>ID</td><td>n2 (el nieto)</td></tr><tr><td>+2</td><td>−1</td><td>DI</td><td>n2 (el nieto)</td></tr></table><p><b>Truco:</b> mismo signo, rotación simple. Signos contrarios, rotación doble.</p>'),
  visual('II: 68, 45, 29', 'El ejemplo con el que la profe mostró el visualizador.', { tipo: 'avl', claves: [68, 45, 29] }),
  visual('ID: 30, 10, 20', 'Signos contrarios: sube el nieto.', { tipo: 'avl', claves: [30, 10, 20] }),
  quiz('n tiene FE +2 y su hijo derecho tiene FE −1. ¿Qué rotación es?', ['DD', 'ID', 'DI', 'II'], 2, 'Positivo: pesa a la derecha. Signo contrario en el hijo: derecha-izquierda.'),
]);
leccion(3, 'avl-practica', 'AVL: práctica de lección', [
  texto('Método para el papel', '<ol><li>Inserta como en un BST.</li><li>Recalcula el FE desde el nodo nuevo <b>hacia arriba</b>.</li><li>Detente en el primer ±2. Mira el signo del hijo.</li><li>Rota. Los nodos bajan con todo lo que tienen debajo; los hijos que estorban pasan al hueco que quedó.</li></ol>'),
  visual('68-45-29-75-90-70-34', 'Hazlo primero en papel y después compara paso a paso.', { tipo: 'avl', claves: [68, 45, 29, 75, 90, 70, 34] }),
  visual('El largo de la tarea', 'El 36 se repite: se ignora.', { tipo: 'avl', claves: [48, 36, 85, 96, 47, 23, 54, 44, 15, 74, 36, 65] }),
  texto('Al eliminar', '<p>Se elimina como en el BST y se recalcula hacia arriba. Cambia un detalle: el hijo puede tener FE <b>0</b>.</p><ul><li>FE de n = 2 y n1 <b>≥ 0</b>: DD. Si no, DI.</li><li>FE de n = −2 y n1 <b>≤ 0</b>: II. Si no, ID.</li></ul><p>Con ID y DI la altura siempre baja, así que hay que <b>seguir subiendo</b>. Con II y DD, si n1 tenía 0, la altura no cambia y terminas.</p><p><b>Árbol de Fibonacci</b>: AVL con los mínimos nodos para su altura. <code>N(h) = N(h−1) + 1 + N(h−2)</code>, con N(0)=0 y N(1)=1. Da 0, 1, 2, 4, 7, 12...</p>'),
  quiz('Al eliminar, n queda con FE −2 y su hijo izquierdo tiene FE 0. ¿Qué haces?', ['II', 'ID', 'Nada'], 0, 'Con 0 también va la simple. La altura no cambia, así que ahí terminas.'),
  quiz('¿Cuántos nodos tiene un árbol de Fibonacci de altura 4?', ['5', '7', '8', '15'], 1, 'N(4) = N(3) + 1 + N(2) = 4 + 1 + 2 = 7.'),
]);
})();
