(function () {
const APOYO = `class ClaveValor<E,K>{
    E valor; K clave;
    ClaveValor(K clave, E valor){ this.clave=clave; this.valor=valor; }
}
class MapaHash<E,K>{
    private ClaveValor<E,K> A[];
    private ToIntFunction<K> funcionHash; private Comparator<K> cmp;
    private int max=100;
    public MapaHash(ToIntFunction<K> f, Comparator<K> cmp){ A=new ClaveValor[max]; funcionHash=f; this.cmp=cmp; }
    public void add(K clave, E valor){
        for(int i=0; i<max; i++){
            int x = Math.abs((funcionHash.applyAsInt(clave)+i) % max);
            if(A[x]==null){ A[x]=new ClaveValor<>(clave, valor); return; }
            if(cmp.compare(A[x].clave, clave)==0) return;
        }
    }
    public E buscar(K clave){
        for(int i=0; i<max; i++){
            int x = Math.abs((funcionHash.applyAsInt(clave)+i) % max);
            if(A[x]==null) return null;
            if(cmp.compare(A[x].clave, clave)==0) return A[x].valor;
        }
        return null;
    }
}
class BSTNode<E,K>{
    private E contenido; private K clave; private BST<E,K> izq, der;
    public BSTNode(K clave, E contenido){ this.clave=clave; this.contenido=contenido; }
    public E getValor(){ return contenido; }
    public K getClave(){ return clave; }
    public BST<E,K> getIzq(){ return izq; }
    public BST<E,K> getDer(){ return der; }
    public void setIzq(BST<E,K> b){ izq=b; }
    public void setDer(BST<E,K> b){ der=b; }
}
class BST<E,K>{
    private BSTNode<E,K> root; private Comparator<K> cmp;
    public BST(Comparator<K> cmp){ this.cmp=cmp; }
    public boolean estaVacio(){ return root==null; }
    public void insertar(BSTNode<E,K> hijo){
        if(estaVacio()){ root=hijo; root.setIzq(new BST<>(cmp)); root.setDer(new BST<>(cmp)); return; }
        int r=cmp.compare(hijo.getClave(), root.getClave());
        if(r>0) root.getDer().insertar(hijo); else if(r<0) root.getIzq().insertar(hijo);
    }
    public void enOrden(){
        if(estaVacio()) return;
        root.getIzq().enOrden();
        System.out.println("   " + root.getClave() + " " + root.getValor());
        root.getDer().enOrden();
    }
}
class ElementoLista<E,V>{
    private E valor; private BST<V,String> lista;
    public ElementoLista(E valor, BST<V,String> lista){ this.valor=valor; this.lista=lista; }
    public E getValor(){ return valor; }
    public BST<V,String> getLista(){ return lista; }
}
class ListaDeListas<E,V>{
    private MapaHash<ElementoLista<E,V>,Integer> elementos = new MapaHash<>(Object::hashCode, Integer::compare);
`;
ej('ldl', {
  t: 'ListaDeListas',
  pide: 'Escribe las tres operaciones: <code>add(Integer clave, E valor)</code>, <code>addToList(Integer clave, String claveValor, V valor)</code> y <code>buscarLista(Integer clave)</code>. Ya existe el atributo <code>elementos</code>, un <code>MapaHash</code>.',
  antes: APOYO,
  sol: `    public void add(Integer clave, E valor){
        Comparator<String> comparador = String::compareTo;
        elementos.add(clave, «new ElementoLista<>(valor, new BST<>(comparador))»);
    }
    public void addToList(Integer clave, String claveValor, V valor){
        ElementoLista<E,V> elemento = «elementos.buscar(clave)»;
        if(«elemento != null»)
            elemento.«getLista()».insertar(«new BSTNode<>(claveValor, valor)»);
    }
    public ElementoLista<E,V> buscarLista(Integer clave){
        return «elementos.buscar(clave)»;
    }`,
  despues: `}
class Main { public static void main(String[] args){
        ListaDeListas<String,String> L = new ListaDeListas<>();
        L.add(3, "Aula 3"); L.add(5, "Aula 5");
        L.addToList(3, "15:00", "Estructura de Datos");
        L.addToList(3, "09:00", "Calculo");
        L.addToList(3, "11:00", "Fisica");
        L.addToList(5, "08:00", "Algebra");
        L.addToList(99, "08:00", "No existe");
        System.out.println(L.buscarLista(3).getValor()); L.buscarLista(3).getLista().enOrden();
        System.out.println(L.buscarLista(5).getValor()); L.buscarLista(5).getLista().enOrden();
        System.out.println("aula 99 = " + L.buscarLista(99));
} }`,
  claves: [[/void\s+add\s*\(/, 'Empieza por <code>public void add(Integer clave, E valor)</code>.'], [/new\s+BST/, 'Cada elemento nace con su lista vacía: un <code>new BST&lt;&gt;(comparador)</code>.'], [/new\s+ElementoLista/, 'Une el valor y su BST en un <code>ElementoLista</code>.'], [/elementos\.add/, 'Guárdalo en la tabla: <code>elementos.add(clave, ...)</code>.'], [/void\s+addToList\s*\(/, 'Sigue <code>addToList(Integer clave, String claveValor, V valor)</code>.'], [/elementos\.buscar/, 'Primer nivel: busca el elemento en la tabla hash.'], [/!=\s*null|==\s*null/, 'Puede no existir: revisa que no sea null.'], [/getLista\s*\(\s*\)/, 'Segundo nivel: su árbol es <code>getLista()</code>.'], [/new\s+BSTNode/, 'Al BST se le inserta un <code>new BSTNode&lt;&gt;(claveValor, valor)</code>.'], [/buscarLista\s*\(/, 'Falta <code>buscarLista(Integer clave)</code>.']],
  pistas: ['Ninguna función tiene ciclos: todo el trabajo lo hacen la tabla hash y el BST.', 'buscarLista es una sola línea.'],
});

const HEAP = `class Heap<E>{
    private E[] arreglo;
    private Comparator<E> cmp;
    private int MAX=100;
    private int n;
    private boolean Asc;
    public Heap(Comparator<E> cmp, boolean Asc){ this.cmp=cmp; this.Asc=Asc; arreglo=(E[]) new Object[MAX]; n=0; }
    public boolean estaVacio(){ return n==0; }
    private void intercambiar(int i, int j){ E t=arreglo[i]; arreglo[i]=arreglo[j]; arreglo[j]=t; }
    private boolean vaArriba(int i, int j){
        int resultado = cmp.compare(arreglo[i], arreglo[j]);
        return Asc ? resultado < 0 : resultado > 0;
    }
    public void imprimir(){
        for(int i=0; i<n; i++) System.out.print(arreglo[i] + " ");
        System.out.println();
    }
`;
const IND = `    public int getIndIzq(int i){
        return «2*i + 1»;
    }
    public int getIndDer(int i){
        return «2*i + 2»;
    }
    public int getIndPadre(int i){
        return «(i - 1) / 2»;
    }`;
const ENC = `    public void encolar(E valor){
        if(«n == MAX») return;
        arreglo[«n»] = valor;
        int i = n;
        «n++»;
        while(«i > 0 && vaArriba(i, getIndPadre(i))»){
            intercambiar(i, «getIndPadre(i)»);
            i = «getIndPadre(i)»;
        }
    }`;
const AJU = `    private void ajustar(int i){
        int mejor = i;
        int izq = getIndIzq(i);
        int der = getIndDer(i);
        if(«izq < n» && vaArriba(izq, mejor)) mejor = «izq»;
        if(«der < n» && vaArriba(der, mejor)) mejor = «der»;
        if(«mejor == i») return;
        intercambiar(«i, mejor»);
        «ajustar(mejor)»;
    }`;
const sin = (s) => s.replace(/[«»]/g, '') + '\n';
ej('heap-indices', {
  t: 'Heap: índices',
  pide: 'Escribe <code>getIndIzq</code>, <code>getIndDer</code> y <code>getIndPadre</code>. Reciben un <code>int i</code> y devuelven la posición en el arreglo.',
  antes: 'class Heap {\n', sol: IND,
  despues: `}
class Main { public static void main(String[] args){
        Heap H = new Heap();
        System.out.println("hijos de 0 = " + H.getIndIzq(0) + " y " + H.getIndDer(0));
        System.out.println("hijos de 3 = " + H.getIndIzq(3) + " y " + H.getIndDer(3));
        System.out.println("padre de 7 = " + H.getIndPadre(7));
        System.out.println("padre de 8 = " + H.getIndPadre(8));
} }`,
  claves: [[/getIndIzq\s*\(/, 'Empieza con <code>public int getIndIzq(int i)</code>.'], [/\+\s*1/, 'Hijo izquierdo: <code>2*i + 1</code>.'], [/getIndDer\s*\(/, 'Sigue <code>getIndDer(int i)</code>.'], [/\+\s*2/, 'Hijo derecho: <code>2*i + 2</code>.'], [/getIndPadre\s*\(/, 'Falta <code>getIndPadre(int i)</code>.'], [/-\s*1\s*\)\s*\/\s*2/, 'Padre: <code>(i - 1) / 2</code>, con paréntesis.']],
  pistas: ['Dibuja el arreglo 0..6 como árbol y comprueba.'],
});
ej('heap-encolar', {
  t: 'Heap: encolar',
  pide: 'Escribe <code>encolar(E valor)</code>: lo pone al final y lo sube mientras <code>vaArriba(i, padre)</code>. Ya existen <code>intercambiar</code>, <code>vaArriba</code> y los índices.',
  antes: HEAP + sin(IND), sol: ENC,
  despues: `}
class Main { public static void main(String[] args){
        Heap<Integer> H = new Heap<>(Integer::compare, true);
        for(int x : new int[]{30,40,25,5,80,130}) H.encolar(x);
        System.out.print("minimo: "); H.imprimir();
        Heap<Integer> M = new Heap<>(Integer::compare, false);
        for(int x : new int[]{30,40,25,5,80,130}) M.encolar(x);
        System.out.print("maximo: "); M.imprimir();
} }`,
  claves: [[/void\s+encolar\s*\(/, 'Firma: <code>public void encolar(E valor)</code>.'], [/n\s*==\s*MAX|n\s*>=\s*MAX/, 'Si el arreglo está lleno, no se puede.'], [/arreglo\s*\[\s*n(\+\+)?\s*\]\s*=/, 'Ponlo en el primer espacio libre: <code>arreglo[n]</code>.'], [/n\s*\+\+|n\s*=\s*n\s*\+\s*1|n\s*\+=\s*1/, 'Hay uno más: <code>n++</code>.'], [/while/, 'Ahora súbelo con un <code>while</code>.'], [/i\s*>\s*0/, 'La raíz no tiene padre: el while necesita <code>i &gt; 0</code>.'], [/vaArriba/, 'Sube solo si le gana a su padre: <code>vaArriba(i, getIndPadre(i))</code>.'], [/intercambiar/, 'Cámbialo con su padre.'], [/i\s*=\s*getIndPadre/, 'Ahora estás en la posición del padre: actualiza <code>i</code>.']],
  pistas: ['Guarda la posición en <code>i</code> antes de aumentar n.'],
});
ej('heap-ajustar', {
  t: 'Heap: ajustar',
  pide: 'Escribe <code>ajustar(int i)</code>: baja el nodo hasta su lugar. Elige el hijo que debe ir arriba, intercambia y repite.',
  antes: HEAP + sin(IND), sol: AJU,
  despues: `    public void probar(E[] v){
        n = v.length;
        for(int k=0; k<n; k++) arreglo[k]=v[k];
        ajustar(0);
        imprimir();
    }
}
class Main { public static void main(String[] args){
        new Heap<Integer>(Integer::compare, true).probar(new Integer[]{90,5,25,40,10});
        new Heap<Integer>(Integer::compare, true).probar(new Integer[]{9,3});
        new Heap<Integer>(Integer::compare, true).probar(new Integer[]{1,3,2});
        new Heap<Integer>(Integer::compare, false).probar(new Integer[]{1,80,90,7,6,50});
} }`,
  claves: [[/void\s+ajustar\s*\(/, 'Firma: <code>private void ajustar(int i)</code>.'], [/getIndIzq/, 'Calcula dónde está el hijo izquierdo.'], [/getIndDer/, 'Calcula dónde está el derecho.'], [/<\s*n/, 'Antes de mirar un hijo, comprueba que existe: <code>izq &lt; n</code>.'], [/vaArriba/, 'Compara con <code>vaArriba(izq, mejor)</code>.'], [/return/, 'Si ninguno le gana, ya está en su lugar: <code>return</code>.'], [/intercambiar/, 'Intercambia con el mejor hijo.'], [/ajustar\s*\([^)]*\)\s*;/, 'Sigue bajando: <code>ajustar(mejor)</code>.']],
  pistas: ['Usa una variable <code>mejor</code> que empieza en i.', 'El derecho compite contra <code>mejor</code>, no contra i.'],
});
ej('heap-desencolar', {
  t: 'Heap: desencolar',
  pide: 'Escribe <code>desencolar()</code>: devuelve la raíz (o <code>null</code>), pone el último en su lugar y ajusta.',
  antes: HEAP + sin(IND) + sin(ENC) + sin(AJU),
  sol: `    public E desencolar(){
        if(estaVacio()) return null;
        E raiz = «arreglo[0]»;
        arreglo[0] = «arreglo[n-1]»;
        arreglo[n-1] = null;
        «n--»;
        «ajustar(0)»;
        return «raiz»;
    }`,
  despues: `}
class Main { public static void main(String[] args){
        Heap<Integer> H = new Heap<>(Integer::compare, true);
        for(int x : new int[]{30,40,25,5,80,130}) H.encolar(x);
        System.out.println("sale " + H.desencolar());
        System.out.print("queda: "); H.imprimir();
        System.out.print("heapsort: ");
        while(!H.estaVacio()) System.out.print(H.desencolar() + " ");
        System.out.println();
        System.out.println("vacio = " + H.desencolar());
} }`,
  claves: [[/E\s+desencolar\s*\(/, 'Firma: <code>public E desencolar()</code>.'], [/estaVacio|n\s*==\s*0/, 'Si está vacío, devuelve null.'], [/=\s*arreglo\s*\[\s*0\s*\]/, 'Guarda la raíz antes de perderla: <code>E raiz = arreglo[0]</code>.'], [/arreglo\s*\[\s*0\s*\]\s*=/, 'El último pasa a la raíz.'], [/n\s*-\s*1|--\s*n|n\s*--/, 'El último está en <code>n-1</code>, no en n. Ese era el error del código de clase.'], [/n\s*--|--\s*n|n\s*=\s*n\s*-\s*1|n\s*-=\s*1/, 'Hay uno menos: <code>n--</code>.'], [/ajustar\s*\(\s*0\s*\)/, 'La raíz quedó desubicada: <code>ajustar(0)</code>.'], [/return\s+\w+\s*;[^}]*\}\s*$/, 'Al final devuelve la raíz que guardaste.']],
  pistas: ['El orden importa: primero baja n, después ajusta.'],
});
ej('heap-construir', {
  t: 'Reto: construir heap',
  pide: 'Escribe <code>construir()</code>: el arreglo ya tiene <code>n</code> datos desordenados. Ajusta cada nodo que no sea hoja, <b>desde el último hasta el primero</b>.',
  antes: HEAP + sin(IND) + sin(AJU),
  sol: `    public void construir(){
        for(int i = «n/2 - 1»; «i >= 0»; «i--»)
            «ajustar(i)»;
    }`,
  despues: `    public void cargar(E[] v){ n=v.length; for(int k=0; k<n; k++) arreglo[k]=v[k]; }
}
class Main { public static void main(String[] args){
        Heap<Integer> H = new Heap<>(Integer::compare, true);
        H.cargar(new Integer[]{9,7,5,3,1,8}); H.construir(); H.imprimir();
        Heap<Integer> M = new Heap<>(Integer::compare, false);
        M.cargar(new Integer[]{9,70,5,30,1,8}); M.construir(); M.imprimir();
} }`,
  claves: [[/void\s+construir\s*\(/, 'Firma: <code>public void construir()</code>.'], [/for|while/, 'Necesitas un ciclo.'], [/n\s*\/\s*2|getIndPadre\s*\(\s*n\s*-\s*1/, 'El último que no es hoja está en <code>n/2 - 1</code>.'], [/--/, 'Va de atrás hacia adelante: <code>i--</code>.'], [/ajustar\s*\(/, 'En cada uno llama a <code>ajustar(i)</code>.']],
  pistas: ['Son dos líneas.'],
});

const NT = `class NodoTrie{
    private char letra; private boolean estado; private Trie hijo;
    public NodoTrie(char letra){ this.letra=letra; estado=false; hijo=null; }
    public char getLetra(){ return letra; }
    public boolean getEstado(){ return estado; }
    public void setEstado(boolean e){ estado=e; }
    public Trie getHijo(){ return hijo; }
    public void setHijo(Trie t){ hijo=t; }
}
class Trie{
    private NodoTrie[] nodos;
    public Trie(){ nodos = new NodoTrie[26]; }
`;
const TI = `    public void insertar(String palabra){
        Trie t = «this»;
        NodoTrie nodo = null;
        for(int i=0; i<palabra.length(); i++){
            int indice = «palabra.charAt(i) - 'a'»;
            if(«t.nodos[indice] == null»){
                t.nodos[indice] = «new NodoTrie(palabra.charAt(i))»;
                t.nodos[indice].setHijo(«new Trie()»);
            }
            nodo = t.nodos[indice];
            t = «nodo.getHijo()»;
        }
        if(nodo != null) «nodo.setEstado(true)»;
    }`;
const TM = `}
class Main { public static void main(String[] args){
        Trie t = new Trie();
        for(String p : new String[]{"casa","caso","caro","cas","sol"}) t.insertar(p);
`;
ej('trie-insertar', {
  t: 'Trie: insertar',
  pide: 'Escribe <code>insertar(String palabra)</code> como en clase: un <code>for</code> y una variable <code>Trie t = this</code> que va bajando. Al final marca el estado.',
  antes: NT, sol: TI,
  despues: `    public void imprimir(String prefijo){
        for(int i=0; i<26; i++) if(nodos[i]!=null){
            String p = prefijo + nodos[i].getLetra();
            if(nodos[i].getEstado()) System.out.println(p);
            if(nodos[i].getHijo()!=null) nodos[i].getHijo().imprimir(p);
        }
    }
` + TM + `        t.imprimir("");
} }`,
  claves: [[/void\s+insertar\s*\(/, 'Firma: <code>public void insertar(String palabra)</code>.'], [/=\s*this/, 'Necesitas una variable que baje: <code>Trie t = this</code>.'], [/for|while/, 'Recorre la palabra letra por letra.'], [/-\s*'a'/, 'La posición de la letra es <code>palabra.charAt(i) - \'a\'</code>.'], [/==\s*null/, 'Crea el nodo solo si todavía no existe.'], [/new\s+NodoTrie/, 'Crea el <code>NodoTrie</code> con su letra.'], [/setHijo\s*\(\s*new\s+Trie/, 'Dale un hijo: <code>setHijo(new Trie())</code>.'], [/t\s*=\s*[\w.\[\]]+\.getHijo/, 'Baja al siguiente nivel: <code>t = nodo.getHijo()</code>.'], [/setEstado\s*\(\s*true/, 'La última letra termina la palabra: <code>setEstado(true)</code>.']],
  pistas: ['Guarda el último nodo visitado para marcarlo después del for.', 'Si la letra ya existe no la crees de nuevo: perderías las otras palabras.'],
});
ej('trie-buscar', {
  t: 'Trie: buscar',
  pide: 'Escribe <code>buscar(String palabra)</code>: true solo si la palabra completa fue insertada. Un prefijo no cuenta.',
  antes: NT + sin(TI),
  sol: `    public boolean buscar(String palabra){
        Trie t = this;
        NodoTrie nodo = null;
        for(int i=0; i<palabra.length(); i++){
            int indice = palabra.charAt(i) - 'a';
            if(«t.nodos[indice] == null») return «false»;
            nodo = «t.nodos[indice]»;
            t = «nodo.getHijo()»;
        }
        if(nodo == null) return false;
        return «nodo.getEstado()»;
    }`,
  despues: TM + `        for(String p : new String[]{"casa","cas","ca","casas","sol","perro"})
            System.out.println(p + " = " + t.buscar(p));
} }`,
  claves: [[/boolean\s+buscar\s*\(/, 'Firma: <code>public boolean buscar(String palabra)</code>.'], [/=\s*this/, 'Igual que al insertar: <code>Trie t = this</code>.'], [/for|while/, 'Recorre letra por letra.'], [/-\s*'a'/, 'Calcula el índice con <code>- \'a\'</code>.'], [/return\s+false/, 'Si la letra no existe, la palabra no está.'], [/getHijo/, 'Baja al hijo.'], [/getEstado/, 'Llegar al final no basta: mira <code>getEstado()</code>.']],
  pistas: ['"ca" es prefijo de "casa", pero nadie insertó "ca".'],
});
ej('trie-contar', {
  t: 'Reto: contar palabras',
  pide: 'Escribe <code>contarPalabras()</code>, recursiva. Recorre las 26 posiciones de <code>nodos</code>.',
  antes: NT + sin(TI),
  sol: `    public int contarPalabras(){
        int total = 0;
        for(int i=0; i<nodos.length; i++){
            if(«nodos[i] != null»){
                if(«nodos[i].getEstado()») total++;
                if(nodos[i].getHijo() != null)
                    total += «nodos[i].getHijo().contarPalabras()»;
            }
        }
        return total;
    }`,
  despues: TM + `        System.out.println("palabras = " + t.contarPalabras());
        System.out.println("vacio = " + new Trie().contarPalabras());
} }`,
  claves: [[/int\s+contarPalabras\s*\(/, 'Firma: <code>public int contarPalabras()</code>.'], [/for/, 'Un <code>for</code> por las 26 letras.'], [/null/, 'Muchas posiciones son null: revísalo.'], [/getEstado/, 'Suma 1 si ahí termina una palabra.'], [/\.contarPalabras\s*\(/, 'Suma las palabras del hijo, con recursión.'], [/return/, 'Devuelve el total.']],
  pistas: ['Suma el estado y, además, sigue bajando: "cas" y "casa" están en la misma rama.'],
});

leccion(4, 'ldl', 'Dos niveles de búsqueda', [
  texto('La idea del proyecto final', '<p>Una universidad tiene muchas salas y cada sala tiene muchas reservas.</p><ul><li><b>Nivel 1, tabla hash</b>: con el código de la sala llegas directo.</li><li><b>Nivel 2, BST</b>: dentro de la sala, las reservas están ordenadas por su clave.</li></ul><p>¿Por qué no hash en los dos? Porque el BST te las da <b>en orden</b> y permite buscar <b>por rango</b>.</p>'),
  texto('Las piezas', '<pre>MapaHash\n  3 → ElementoLista\n        valor: Aula 3\n        lista: BST { 09:00, 11:00, 15:00 }\n  5 → ElementoLista\n        valor: Aula 5\n        lista: BST { 08:00 }</pre><p><code>ElementoLista</code> junta el contenido con su propio árbol.</p>'),
  visual('El segundo nivel', 'Las horas de una sala (9, 11, 15, 8) en su BST. En inorden salen ordenadas.', { tipo: 'arbol', claves: [11, 9, 15, 8], modo: 'inorden' }),
  codigo('El código, parte por parte', 'ldl', [['public void add(', 4, 'Guarda el elemento en la tabla con un BST vacío. El comparador es de texto porque las claves de la lista son texto.'], ['public void addToList', 5, 'Nivel 1: buscar el elemento. Nivel 2: insertar en su árbol.'], ['public ElementoLista', 3, 'Devuelve el elemento completo: con <code>getValor()</code> y <code>getLista()</code>.']]),
  replica('ldl'),
  quiz('Con claves de texto, ¿cuál va primero: "9:00" o "15:00"?', ['"9:00"', '"15:00"', 'Son iguales'], 1, 'compareTo mira letra por letra y "1" va antes que "9". Por eso conviene "09:00".'),
]);
leccion(5, 'heap-idea', 'Heap: un árbol dentro de un arreglo', [
  texto('Dos reglas', '<ul><li><b>Completo</b>: se llena por niveles, de izquierda a derecha, sin huecos.</li><li><b>Parcialmente ordenado</b>: cada padre le gana a sus hijos. Entre hermanos no hay orden.</li></ul><p>No es un BST. Solo sabes con seguridad quién está en la raíz: el menor (o el mayor). Sirve para <b>colas de prioridad</b> y <b>HeapSort</b>.</p><p>Como no hay huecos, cabe en un arreglo: hijos de <code>i</code> en <code>2i+1</code> y <code>2i+2</code>; padre en <code>(i-1)/2</code>.</p>'),
  codigo('Los índices', 'heap-indices', [['getIndIzq', 3, 'Hijo izquierdo.'], ['getIndDer', 3, 'Hijo derecho: el que sigue.'], ['getIndPadre', 3, 'La división entera sirve para los dos hijos.']]),
  replica('heap-indices'),
  quiz('¿Es heap mínimo el arreglo 5, 10, 8, 9, 20?', ['Sí', 'No: 9 es hijo de 10 y es menor', 'No: 8 debe ir antes que 10'], 1, 'El 9 está en la posición 3 y su padre es la 1, que vale 10.'),
]);
leccion(5, 'heap-encolar', 'Encolar: entra al final y sube', [
  texto('La idea', '<p>El nuevo va al <b>final</b>, para no dejar huecos. Luego <b>sube</b>: mientras le gane a su padre, cambian de lugar. Termina cuando el padre le gana o cuando llega a la raíz. Cuesta <b>O(log n)</b>.</p>'),
  visual('30, 40, 25, 5, 80, 130', 'Son los valores del main de clase. Mira el árbol y el arreglo a la vez.', { tipo: 'heap', valores: [30, 40, 25, 5, 80, 130], min: true, modo: 'encolar' }),
  codigo('El código, parte por parte', 'heap-encolar', [['arreglo[n] = valor', 3, 'Va al primer espacio libre. <code>i</code> recuerda dónde quedó.'], ['while(', 4, 'Mientras no sea la raíz y le gane a su padre, suben de lugar.']]),
  replica('heap-encolar'),
]);
leccion(5, 'heap-desencolar', 'Desencolar: sale la raíz y se ajusta', [
  texto('El problema', '<p>Si sacas la raíz queda un hueco arriba. La solución: poner ahí el <b>último</b> y dejarlo <b>bajar</b> hasta su lugar. Bajar es <code>ajustar</code>.</p>'),
  visual('Desencolar paso a paso', 'Sale el 5, sube el último y baja hasta acomodarse.', { tipo: 'heap', valores: [30, 40, 25, 5, 80, 130], min: true, modo: 'desencolar' }),
  codigo('ajustar', 'heap-ajustar', [['int mejor = i', 3, 'Empieza creyendo que el nodo está bien.'], ['if(izq < n', 2, 'Cada hijo compite, si existe.'], ['if(mejor == i)', 1, 'Nadie le gana: terminó.'], ['intercambiar', 2, 'Cambia con el mejor y sigue desde ahí.']]),
  replica('heap-ajustar'),
  codigo('desencolar', 'heap-desencolar', [['E raiz', 1, 'Se guarda antes de perderla.'], ['arreglo[0] =', 3, 'El último está en <code>n-1</code>. Luego hay uno menos.'], ['ajustar(0)', 2, 'Se acomoda y se devuelve la raíz guardada.']]),
  replica('heap-desencolar'),
]);
leccion(5, 'heap-construir', 'Construir un heap', [
  texto('De arreglo desordenado a heap', '<p>Las hojas ya son heaps pequeños. Solo hay que ajustar los que tienen hijos, empezando por el último: <code>n/2 - 1</code>, hasta 0.</p><p><b>HeapSort</b> es construir el heap y desencolar hasta vaciarlo: salen en orden.</p>'),
  visual('9, 7, 5, 3, 1, 8', 'Empieza en el índice 2 y termina en el 0.', { tipo: 'heap', valores: [9, 7, 5, 3, 1, 8], min: true, modo: 'construir' }),
  reto('heap-construir'),
]);
leccion(6, 'trie-insertar', 'Trie: palabras que comparten letras', [
  texto('Un árbol de 26 hijos', '<p>"casa", "caso" y "caro" empiezan con "ca". ¿Para qué guardarlo tres veces?</p><ul><li><code>Trie</code>: un arreglo de 26 <code>NodoTrie</code>, uno por letra.</li><li><code>NodoTrie</code>: la letra, un <code>estado</code> (¿termina aquí una palabra?) y su <code>hijo</code>, que es otro Trie.</li><li>Posición: <code>letra - \'a\'</code>. a = 0, b = 1, c = 2...</li></ul>'),
  visual('Insertar casa, caso, caro, cas', 'El doble círculo marca el fin de una palabra.', { tipo: 'trie', palabras: ['casa', 'caso', 'caro', 'cas'] }),
  codigo('El código, parte por parte', 'trie-insertar', [['Trie t = this', 2, '<code>t</code> va bajando. <code>nodo</code> recuerda la última letra.'], ['int indice', 1, 'De letra a posición.'], ['if(t.nodos[indice] == null)', 4, 'Solo se crea si no existe. Así se comparten los prefijos.'], ['nodo = t.nodos', 2, 'Baja al siguiente nivel.'], ['if(nodo != null)', 1, 'La última letra marca el fin de palabra.']]),
  replica('trie-insertar'),
]);
leccion(6, 'trie-buscar', 'Trie: buscar y contar', [
  texto('Llegar no basta', '<p>Si insertaste "casa" y buscas "cas", el camino existe, pero nadie guardó "cas". La respuesta la da el <b>estado</b> del último nodo.</p>'),
  codigo('El código, parte por parte', 'trie-buscar', [['if(t.nodos[indice] == null)', 1, 'Falta una letra: la palabra no está.'], ['nodo = t.nodos', 2, 'La letra existe: sigue bajando.'], ['return nodo.getEstado()', 1, 'True solo si ahí termina una palabra.']]),
  replica('trie-buscar'),
  reto('trie-contar'),
]);
})();
