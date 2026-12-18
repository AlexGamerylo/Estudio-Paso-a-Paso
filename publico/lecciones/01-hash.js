(function () {
const CV = `class ClaveValor<E,K>{
    private E valor;
    private K clave;
    int estatus;
    public ClaveValor(K clave, E valor){ this.valor=valor; this.clave=clave; estatus=0; }
    public E getValor(){ return valor; }
    public K getClave(){ return clave; }
    public void setEstatus(int e){ estatus=e; }
    public int getEstatus(){ return estatus; }
}
`;
const MAPA = `class MapaHash<E,K>{
    private ClaveValor<E,K> A[];
    private ToIntFunction<K> funcionHash;
    private Comparator<K> cmp;
    private int n;
    private int i;
    private int max=7;
    public MapaHash(ToIntFunction<K> funcionHash, Comparator<K> cmp){
        A = new ClaveValor[max];
        n=0; i=0;
        this.funcionHash=funcionHash;
        this.cmp=cmp;
    }
    public void imprimir(){
        for(int j=0; j<max; j++)
            if(A[j]!=null && A[j].getEstatus()==1)
                System.out.println("cubeta " + j + " -> " + A[j].getClave() + " " + A[j].getValor());
    }
`;
const ADD = `    public void add(K clave, E valor){
        if(«n==max») return;
        int h = «funcionHash.applyAsInt(clave)»;
        int indice = Math.abs(«(h+i) % max»);
        if(A[indice]!=null && A[indice].getEstatus()==1 && cmp.compare(A[indice].getClave(), clave)==0){
            i=0;
            return;
        }
        if(A[indice]==null || A[indice].getEstatus()«!=1»){
            A[indice] = new ClaveValor<>(clave, valor);
            A[indice].setEstatus(«1»);
            i=0;
            «n++»;
            return;
        }
        «i++»;
        «add(clave, valor)»;
    }`;
const BUSCAR = `    public E buscar(K clave){
        if(i==«n»){
            i=0;
            return «null»;
        }
        int h = funcionHash.applyAsInt(clave);
        int indice = Math.abs(«(h+i) % max»);
        if(A[indice]!=null && A[indice].getEstatus()==1 && cmp.compare(«A[indice].getClave(), clave»)==0){
            «i=0»;
            return A[indice].«getValor()»;
        }
        i++;
        return «buscar(clave)»;
    }`;
const sin = (s) => s.replace(/[«»]/g, '');

ej('hash-h', {
  t: 'La función hash',
  pide: 'Escribe <code>h(int clave, int B)</code>: devuelve en qué cubeta cae la clave con aritmética modular. Usa <code>Math.abs</code> para que nunca salga negativo.',
  antes: 'class Main {\n',
  sol: `    static int h(int clave, int B){
        return «Math.abs(clave % B)»;
    }`,
  despues: `    public static void main(String[] args){
        System.out.println("h(10, 7) = " + h(10,7));
        System.out.println("h(17, 7) = " + h(17,7));
        System.out.println("h(-3, 7) = " + h(-3,7));
        System.out.println("h(700, 101) = " + h(700,101));
    }
}`,
  claves: [[/int\s+h\s*\(/, 'Empieza por la firma: devuelve <code>int</code> y se llama <code>h</code>, con la clave y B.'], [/%/, 'Para caer entre 0 y B−1 se usa el resto de la división: <code>%</code>.'], [/Math\.abs/, 'Una clave negativa daría un índice negativo. Envuélvelo en <code>Math.abs</code>.'], [/return/, 'Falta devolver el índice con <code>return</code>.']],
  pistas: ['Es una sola línea.', 'Primero el módulo, luego el valor absoluto.'],
});

ej('hash-add', {
  t: 'MapaHash: add',
  pide: 'Escribe <code>add(K clave, E valor)</code> del <code>MapaHash</code> de clase: rehash lineal y recursivo. Ya existen los atributos <code>A</code>, <code>n</code>, <code>i</code>, <code>max</code>, <code>funcionHash</code> y <code>cmp</code>.',
  antes: CV + MAPA, sol: ADD,
  despues: `}
class Main { public static void main(String[] args){
        Comparator<Integer> comparador = Integer::compare;
        MapaHash<String,Integer> M = new MapaHash<>(Object::hashCode, comparador);
        M.add(10, "Mama"); M.add(3, "Papa"); M.add(17, "Jose"); M.add(5, "Raul");
        M.add(3, "Repetido");
        M.imprimir();
} }`,
  claves: [[/void\s+add\s*\(/, 'Firma: <code>public void add(K clave, E valor)</code>.'], [/n\s*==\s*max/, 'Primero el caso base: si la tabla está llena (<code>n==max</code>), no hay nada que hacer.'], [/applyAsInt/, 'Calcula <code>h</code> con <code>funcionHash.applyAsInt(clave)</code>.'], [/h\s*\+\s*i/, 'El índice usa el rehash lineal: <code>(h+i) % max</code>.'], [/cmp\.compare/, 'Revisa si la clave ya está ahí con <code>cmp.compare(...)==0</code>: no se repiten.'], [/new\s+ClaveValor/, 'Si la cubeta está libre, crea un <code>ClaveValor</code> en <code>A[indice]</code>.'], [/setEstatus\s*\(\s*1/, 'Marca la cubeta como ocupada: <code>setEstatus(1)</code>.'], [/n\s*\+\+|n\s*=\s*n\s*\+\s*1|n\s*\+=\s*1/, 'Guardaste uno más: aumenta <code>n</code>.'], [/i\s*=\s*0/, 'Antes de salir vuelve a poner <code>i=0</code>, o la próxima clave empezará corrida.'], [/i\s*\+\+|i\s*=\s*i\s*\+\s*1|i\s*\+=\s*1/, 'Si está ocupada hubo colisión: aumenta <code>i</code>.'], [/add\s*\(\s*clave\s*,\s*valor\s*\)/, 'Después de <code>i++</code>, vuelve a intentar llamando a <code>add(clave, valor)</code>.']],
  pistas: ['Son tres situaciones: ya está la misma clave, la cubeta está libre, o está ocupada por otra.', 'Libre quiere decir <code>A[indice]==null</code> o con estatus distinto de 1.', 'La recursión es el reintento: <code>i++; add(clave, valor);</code>'],
});

ej('hash-buscar', {
  t: 'MapaHash: buscar',
  pide: 'Escribe <code>buscar(K clave)</code>: devuelve el valor, o <code>null</code> si no está. Recorre las mismas cubetas que recorrió <code>add</code>.',
  antes: CV + MAPA + sin(ADD), sol: BUSCAR,
  despues: `}
class Main { public static void main(String[] args){
        Comparator<Integer> comparador = Integer::compare;
        MapaHash<String,Integer> M = new MapaHash<>(Object::hashCode, comparador);
        M.add(10, "Mama"); M.add(3, "Papa"); M.add(17, "Jose"); M.add(5, "Raul");
        System.out.println("buscar 17 = " + M.buscar(17));
        System.out.println("buscar 17 otra vez = " + M.buscar(17));
        System.out.println("buscar 5 = " + M.buscar(5));
        System.out.println("buscar 99 = " + M.buscar(99));
        System.out.println("buscar 10 = " + M.buscar(10));
} }`,
  claves: [[/E\s+buscar\s*\(/, 'Firma: devuelve el valor, así que es <code>public E buscar(K clave)</code>.'], [/i\s*==\s*n/, 'Caso base: si ya probaste <code>n</code> veces, no está.'], [/return\s+null/, 'Cuando no está se devuelve <code>null</code>.'], [/h\s*\+\s*i/, 'Usa la misma cuenta que en add: <code>(h+i) % max</code>.'], [/cmp\.compare/, 'Compara la clave de la cubeta con la buscada usando <code>cmp.compare</code>.'], [/getValor/, 'Al encontrarla devuelve <code>A[indice].getValor()</code>.'], [/i\s*=\s*0/, 'Reinicia <code>i=0</code> antes de cada return final. En clase esto faltaba y la segunda búsqueda fallaba.'], [/return\s+buscar\s*\(/, 'Si no era, <code>i++</code> y <code>return buscar(clave)</code>.']],
  pistas: ['Es casi igual a add, pero sin guardar nada.', 'Antes de comparar revisa que <code>A[indice]</code> no sea null.', 'Si la segunda búsqueda igual da null, te falta reiniciar <code>i</code>.'],
});

ej('hash-eliminar', {
  t: 'Reto: eliminar con estados',
  pide: 'En la <code>MapaDispersion</code> ya tienes <code>buscarCubeta(clave)</code>, que devuelve la posición o −1. Escribe <code>eliminar(K clave)</code>: marca la cubeta como <code>Entrada.ELIMINADA</code>, baja <code>cantidad</code> y devuelve el valor (o <code>null</code> si no estaba).',
  antes: `class Entrada<K,V>{
    public static final int VACIA=0, LLENA=1, ELIMINADA=2;
    private K clave; private V valor; private int estado=VACIA;
    public K getClave(){ return clave; }
    public V getValor(){ return valor; }
    public int getEstado(){ return estado; }
    public void setClave(K c){ clave=c; }
    public void setValor(V v){ valor=v; }
    public void setEstado(int e){ estado=e; }
}
class MapaDispersion<K,V>{
    private Entrada<K,V>[] tabla;
    private int cantidad;
    public MapaDispersion(int b){
        tabla = new Entrada[b];
        for(int i=0; i<b; i++) tabla[i] = new Entrada<>();
    }
    public int tamano(){ return cantidad; }
    private int hi(K clave, int i){ return (Math.abs(clave.hashCode() % tabla.length) + i) % tabla.length; }
    private int buscarCubeta(K clave){
        for(int i=0; i<tabla.length; i++){
            Entrada<K,V> c = tabla[hi(clave,i)];
            if(c.getEstado()==Entrada.VACIA) return -1;
            if(c.getEstado()==Entrada.LLENA && c.getClave().equals(clave)) return hi(clave,i);
        }
        return -1;
    }
    public boolean contiene(K clave){ return buscarCubeta(clave)!=-1; }
    public void insertar(K clave, V valor){
        for(int i=0; i<tabla.length; i++){
            Entrada<K,V> c = tabla[hi(clave,i)];
            if(c.getEstado()!=Entrada.LLENA){
                c.setClave(clave); c.setValor(valor); c.setEstado(Entrada.LLENA);
                cantidad++;
                return;
            }
        }
    }
`,
  sol: `    public V eliminar(K clave){
        int pos = «buscarCubeta(clave)»;
        if(«pos == -1») return null;
        tabla[pos].setEstado(«Entrada.ELIMINADA»);
        «cantidad--»;
        return tabla[pos].getValor();
    }`,
  despues: `}
class Main { public static void main(String[] args){
        MapaDispersion<Integer,String> M = new MapaDispersion<>(7);
        M.insertar(3,"A"); M.insertar(10,"B"); M.insertar(17,"C");
        System.out.println("eliminar 10 = " + M.eliminar(10));
        System.out.println("tamano = " + M.tamano());
        System.out.println("sigue el 17 = " + M.contiene(17));
        System.out.println("sigue el 10 = " + M.contiene(10));
        System.out.println("eliminar 99 = " + M.eliminar(99));
} }`,
  claves: [[/V\s+eliminar\s*\(/, 'Firma: <code>public V eliminar(K clave)</code>.'], [/buscarCubeta/, 'Primero ubica la clave con <code>buscarCubeta(clave)</code>.'], [/-\s*1/, 'Si la posición es <code>-1</code>, no estaba: devuelve null.'], [/ELIMINADA/, 'No la vacíes: márcala como <code>Entrada.ELIMINADA</code>, para no cortar otras búsquedas.'], [/cantidad\s*--|cantidad\s*-=|cantidad\s*=\s*cantidad\s*-/, 'Hay un elemento menos: baja <code>cantidad</code>.'], [/getValor/, 'Devuelve el valor que tenía la cubeta.']],
  pistas: ['Son cinco líneas y ninguna recorre la tabla: eso ya lo hace buscarCubeta.', 'Si la marcas VACIA, el 17 se vuelve imposible de encontrar.'],
});

leccion(0, 'hash-idea', 'Ir directo: la función hash', [
  texto('El problema', '<p>En una lista, para encontrar a alguien tienes que preguntar uno por uno. Con mil elementos, puedes hacer mil preguntas: <b>O(n)</b>.</p><p>Una <b>tabla hash</b> es como un edificio de casilleros: haces una cuenta con tu clave y la cuenta te dice el número de casillero. Vas directo.</p>'),
  texto('Las palabras que debes saber', '<ul><li><b>Cubeta</b>: cada casilla del arreglo. Hay <b>B</b> cubetas.</li><li><b>Función hash h(clave)</b>: la cuenta que dice a qué cubeta ir. Misma clave, mismo resultado, siempre.</li><li><b>Colisión</b>: dos claves distintas caen en la misma cubeta.</li><li><b>Diccionario</b>: un conjunto limitado a añadir, consultar y eliminar.</li><li><b>Mapa</b>: guarda pares clave → valor, con un solo valor por clave.</li></ul>'),
  texto('Cuatro formas de calcular h', '<ul><li><b>Aritmética modular</b>: <code>clave % B</code>. Conviene que B sea primo. Es la que más se usa.</li><li><b>Mitad del cuadrado</b>: elevas al cuadrado y tomas dígitos del medio. 256² = 65536; las posiciones 1 y 2 leyendo desde la derecha son 6 y 3: índice 63.</li><li><b>Truncamiento</b>: tomas dígitos en posiciones fijas de la clave.</li><li><b>Plegamiento</b>: partes la clave en trozos y los sumas. Con "DAVID": sumas los códigos ASCII y sacas el resto con B.</li></ul>'),
  codigo('El código más corto del parcial', 'hash-h', [['static int h', 1, 'Recibe la clave y cuántas cubetas hay. Devuelve un índice.'], ['return', 1, 'El resto de dividir para B siempre queda entre 0 y B−1. <code>Math.abs</code> evita los negativos.']]),
  replica('hash-h'),
  quiz('Con B = 7, ¿a qué cubeta va la clave 24?', ['2', '3', '4', '24'], 1, '24 = 7·3 + 3. El resto es 3.'),
]);

leccion(0, 'hash-colision', 'Cuando dos claves chocan', [
  texto('Dos formas de resolverlo', '<ul><li><b>Hashing abierto</b>: cada cubeta guarda una lista. Los que chocan conviven ahí.</li><li><b>Hashing cerrado</b>: cabe uno por cubeta. Si está ocupada, calculas otra: <b>redispersar</b>.</li></ul><p>En hashing cerrado, <code>i</code> es el número de colisiones que lleva esa clave:</p><ul><li>Lineal: <code>(h + i) % B</code></li><li>Cuadrático: <code>(h + i²) % B</code></li><li>Aleatorio: <code>(h + k<sub>i</sub>) % B</code></li><li>Doble función: <code>(h + i·h\'(x)) % B</code></li></ul>'),
  visual('Míralo paso a paso: lineal', 'Las claves 10, 3 y 17 dan todas 3. Mira dónde termina cada una.', { tipo: 'hash', B: 7, claves: [10, 3, 17, 5], metodo: 'lineal' }),
  visual('Las mismas claves, hashing abierto', 'Ahora cada cubeta es una lista. Nadie se mueve de su cubeta.', { tipo: 'hash', B: 7, claves: [10, 3, 17, 5], metodo: 'abierto' }),
  visual('Y con rehash cuadrático', 'Los saltos son 1, 4, 9... así no se forman bloques seguidos.', { tipo: 'hash', B: 7, claves: [10, 3, 17, 5], metodo: 'cuadratico' }),
  quiz('B = 5, rehash lineal. Insertas 7, 12 y 3, en ese orden. ¿Dónde queda el 3?', ['Cubeta 2', 'Cubeta 3', 'Cubeta 4', 'Cubeta 0'], 2, '7 va a la 2. 12 choca en la 2 y va a la 3. El 3 encuentra la 3 ocupada y pasa a la 4.'),
]);

leccion(0, 'hash-add', 'MapaHash de clase: add', [
  texto('Qué tiene el MapaHash', '<p>Es el código que subió la profe. Guarda un arreglo <code>A</code> de <code>ClaveValor</code>. Cada uno tiene clave, valor y <code>estatus</code> (1 = ocupado).</p><p>Recibe dos cosas en el constructor: la <b>función hash</b> (<code>Object::hashCode</code>) y el <b>comparador</b> (<code>Integer::compare</code>).</p><p class="nota">En clase <code>max</code> vale 100. Aquí vale 7 para que veas colisiones.</p>'),
  codigo('El código, parte por parte', 'hash-add', [['if(n==max)', 1, 'Caso base: tabla llena, no entra nada más.'], ['int h =', 2, 'Se calcula h y se le suma <code>i</code>. La primera vez <code>i</code> es 0, o sea, la cubeta original.'], ['if(A[indice]!=null', 4, 'La misma clave ya está: no se repite y se sale.'], ['if(A[indice]==null', 7, 'Cubeta libre: se guarda, se marca con 1, se cuenta en <code>n</code> y se reinicia <code>i</code>.'], ['        i++;', 2, 'Colisión: se aumenta <code>i</code> y la función se llama a sí misma para probar la siguiente cubeta.']]),
  replica('hash-add'),
  quiz('¿Para qué se pone i=0 antes de salir?', ['Para vaciar la tabla', 'Porque i es atributo de la clase y la próxima clave debe empezar desde su cubeta original', 'Para contar los elementos'], 1, 'i no es local: guarda el valor entre llamadas. Si no se reinicia, la siguiente clave empieza corrida.'),
]);

leccion(0, 'hash-buscar', 'MapaHash de clase: buscar', [
  texto('Buscar es repetir el camino', '<p>Para encontrar una clave haces <b>las mismas cuentas</b> que al guardarla: h, h+1, h+2... hasta verla.</p><p>En el código de clase faltaba reiniciar <code>i</code> al buscar. Por eso la segunda búsqueda podía dar <code>null</code>. Aquí va corregido.</p>'),
  codigo('El código, parte por parte', 'hash-buscar', [['if(i==n)', 4, 'Caso base: ya probó tantas veces como elementos hay. No está.'], ['int h =', 2, 'La misma cuenta que en add.'], ['if(A[indice]!=null', 4, 'Hay algo, está ocupado y la clave es la misma: se reinicia <code>i</code> y se devuelve el valor.'], ['        i++;', 2, 'Era otra clave: probar la siguiente cubeta.']]),
  replica('hash-buscar'),
]);

leccion(0, 'hash-eliminar', 'Eliminar sin romper la tabla', [
  texto('El truco de los tres estados', '<p>Imagina que 3, 10 y 17 chocaron y quedaron seguidos. Si borras el 10 y dejas su cubeta <b>vacía</b>, al buscar el 17 verás un hueco y pensarás que no existe.</p><p>Por eso hay tres estados:</p><ul><li><b>Vacía</b>: nunca hubo nada. La búsqueda <b>para</b>.</li><li><b>Eliminada</b>: hubo algo. La búsqueda <b>sigue</b>, pero al insertar se puede usar.</li><li><b>Llena</b>: se compara la clave; si es otra, se sigue.</li></ul>'),
  visual('Pruébalo', 'Elimina el 3 y después busca el 17. La cubeta eliminada no corta el camino.', { tipo: 'hash', B: 7, claves: [10, 3, 17], metodo: 'lineal' }),
  reto('hash-eliminar'),
  quiz('Buscando una clave llegas a una cubeta ELIMINADA. ¿Qué haces?', ['Parar: no está', 'Redispersar y seguir', 'Guardar la clave ahí'], 1, 'Pudo haber una colisión antes de que se borrara. Hay que seguir.'),
]);
})();
