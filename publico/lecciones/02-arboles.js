(function () {
const NODO = `class NodoArbol<T extends Comparable<T>>{
    private T dato;
    private NodoArbol<T> izquierdo, derecho;
    public NodoArbol(T dato){ this.dato=dato; }
    public T getDato(){ return dato; }
    public NodoArbol<T> getIzquierdo(){ return izquierdo; }
    public NodoArbol<T> getDerecho(){ return derecho; }
    public void setIzquierdo(NodoArbol<T> n){ izquierdo=n; }
    public void setDerecho(NodoArbol<T> n){ derecho=n; }
`;
const ARMA = `}
class Main { public static void main(String[] args){
        NodoArbol<Integer> r = new NodoArbol<>(8);
        r.setIzquierdo(new NodoArbol<>(3));
        r.setDerecho(new NodoArbol<>(10));
        r.getIzquierdo().setIzquierdo(new NodoArbol<>(1));
        r.getIzquierdo().setDerecho(new NodoArbol<>(6));
        r.getIzquierdo().getDerecho().setIzquierdo(new NodoArbol<>(4));
        r.getDerecho().setDerecho(new NodoArbol<>(14));
        NodoArbol<Integer> solo = new NodoArbol<>(5);
`;
const firma = (re, t) => [re, 'Firma: <code>' + t + '</code>.'];
const izq = [/izquierdo\s*(==|!=)\s*null/, 'Antes de bajar, revisa si <code>izquierdo</code> es null.'];
const der = [/derecho\s*(==|!=)\s*null/, 'Haz lo mismo con <code>derecho</code>.'];

ej('ab-recorridos', {
  t: 'Los tres recorridos',
  pide: 'Escribe <code>preorden()</code>, <code>inorden()</code> y <code>posorden()</code> dentro del nodo. Imprime con <code>System.out.println(dato)</code>.',
  antes: NODO,
  sol: `    public void preorden(){
        «System.out.println(dato);»
        if(izquierdo != null) «izquierdo.preorden()»;
        if(derecho != null) «derecho.preorden()»;
    }
    public void inorden(){
        if(izquierdo != null) «izquierdo.inorden()»;
        «System.out.println(dato);»
        if(derecho != null) «derecho.inorden()»;
    }
    public void posorden(){
        if(izquierdo != null) «izquierdo.posorden()»;
        if(derecho != null) «derecho.posorden()»;
        «System.out.println(dato);»
    }`,
  despues: ARMA + `        System.out.println("preorden"); r.preorden();
        System.out.println("inorden"); r.inorden();
        System.out.println("posorden"); r.posorden();
} }`,
  claves: [firma(/void\s+preorden\s*\(/, 'public void preorden()'), izq, der, [/izquierdo\.preorden\s*\(/, 'En preorden: primero imprimes, luego <code>izquierdo.preorden()</code>.'], firma(/void\s+inorden\s*\(/, 'public void inorden()'), [/izquierdo\.inorden[\s\S]*println[\s\S]*derecho\.inorden/, 'En inorden el <code>println</code> va en medio de las dos llamadas.'], firma(/void\s+posorden\s*\(/, 'public void posorden()'), [/derecho\.posorden[\s\S]*println/, 'En posorden el <code>println</code> va al final.']],
  pistas: ['Las tres funciones tienen las mismas tres líneas. Solo cambia dónde va el println.', 'PRE = raíz antes. IN = raíz en medio. POS = raíz después.'],
});
ej('ab-altura', {
  t: 'Altura',
  pide: 'Escribe <code>altura()</code>. Un árbol de un solo nodo tiene altura 1.',
  antes: NODO,
  sol: `    public int altura(){
        int a, b;
        if(izquierdo == null) a = «0»; else a = «izquierdo.altura()»;
        if(derecho == null) b = «0»; else b = «derecho.altura()»;
        return «1 + Math.max(a, b)»;
    }`,
  despues: ARMA + `        System.out.println("altura del árbol = " + r.altura());
        System.out.println("altura de un nodo = " + solo.altura());
} }`,
  claves: [firma(/int\s+altura\s*\(/, 'public int altura()'), izq, [/izquierdo\.altura\s*\(/, 'Pregúntale la altura al hijo: <code>izquierdo.altura()</code>.'], der, [/derecho\.altura\s*\(/, 'Y también <code>derecho.altura()</code>.'], [/Math\.max|>/, 'Solo cuenta el lado más alto: <code>Math.max(a, b)</code>.'], [/1\s*\+|\+\s*1/, 'Súmale 1 por el nodo actual.'], [/return/, 'Falta el <code>return</code>.']],
  pistas: ['Cada nodo pregunta a sus dos hijos cuánto miden.', 'Un hijo que no existe mide 0.'],
});
ej('ab-hojas', {
  t: 'Contar hojas',
  pide: 'Escribe <code>contarhoja()</code>: cuántos nodos no tienen hijos.',
  antes: NODO,
  sol: `    public int contarhoja(){
        int a, b;
        if(«izquierdo == null && derecho == null») return «1»;
        if(izquierdo == null) a = 0; else a = «izquierdo.contarhoja()»;
        if(derecho == null) b = 0; else b = «derecho.contarhoja()»;
        return «a + b»;
    }`,
  despues: ARMA + `        System.out.println("hojas = " + r.contarhoja());
        System.out.println("hojas de un nodo = " + solo.contarhoja());
} }`,
  claves: [firma(/int\s+contarhoja\s*\(/, 'public int contarhoja()'), [/izquierdo\s*==\s*null\s*&&\s*derecho\s*==\s*null/, 'Caso base: sin izquierdo <b>y</b> sin derecho es una hoja (<code>&&</code>).'], [/return\s+1/, 'Una hoja cuenta como 1.'], [/izquierdo\.contarhoja/, 'Suma las hojas del lado izquierdo.'], [/derecho\.contarhoja/, 'Suma las hojas del lado derecho.'], [/return\s+[^;]*\+/, 'Devuelve la suma de los dos lados, sin sumar 1: este nodo no es hoja.']],
  pistas: ['El nodo que no es hoja no se cuenta a sí mismo.'],
});
ej('ab-internos', {
  t: 'Reto: nodos internos',
  pide: 'Escribe <code>contarnodointerno()</code>: cuántos nodos tienen al menos un hijo. Piensa en qué cambia respecto a contar hojas.',
  antes: NODO,
  sol: `    public int contarnodointerno(){
        int a, b;
        if(izquierdo == null && derecho == null) return «0»;
        if(izquierdo == null) a = 0; else a = izquierdo.contarnodointerno();
        if(derecho == null) b = 0; else b = derecho.contarnodointerno();
        return «1 + a + b»;
    }`,
  despues: ARMA + `        System.out.println("internos = " + r.contarnodointerno());
        System.out.println("internos de un nodo = " + solo.contarnodointerno());
} }`,
  claves: [firma(/int\s+contarnodointerno\s*\(/, 'public int contarnodointerno()'), [/return\s+0/, 'Ahora una hoja vale 0.'], [/izquierdo\.contarnodointerno/, 'Pregunta al izquierdo.'], [/derecho\.contarnodointerno/, 'Pregunta al derecho.'], [/1\s*\+|\+\s*1/, 'Este nodo sí es interno: súmale 1.']],
  pistas: ['Es contarhoja con los números al revés: hoja 0, los demás 1.'],
});
ej('ab-mayor', {
  t: 'Valor más grande',
  pide: 'Escribe <code>mayor()</code> en un árbol <b>sin orden</b>: hay que mirar los dos lados. Compara con <code>compareTo</code>.',
  antes: NODO,
  sol: `    public T mayor(){
        T max = «dato»;
        if(izquierdo != null){
            T a = «izquierdo.mayor()»;
            if(«a.compareTo(max) > 0») max = a;
        }
        if(derecho != null){
            T b = «derecho.mayor()»;
            if(«b.compareTo(max) > 0») max = b;
        }
        return «max»;
    }`,
  despues: `}
class Main { public static void main(String[] args){
        NodoArbol<Integer> r = new NodoArbol<>(8);
        r.setIzquierdo(new NodoArbol<>(30));
        r.setDerecho(new NodoArbol<>(10));
        r.getIzquierdo().setDerecho(new NodoArbol<>(45));
        System.out.println("mayor = " + r.mayor());
        System.out.println("mayor de un nodo = " + new NodoArbol<>(5).mayor());
} }`,
  claves: [firma(/T\s+mayor\s*\(/, 'public T mayor()'), [/=\s*dato/, 'Empieza creyendo que el mayor es tu propio <code>dato</code>.'], izq, [/izquierdo\.mayor/, 'Pide el mayor del lado izquierdo.'], [/compareTo/, 'T no es un número: no sirve <code>&gt;</code> directo. Usa <code>a.compareTo(max) &gt; 0</code>.'], der, [/derecho\.mayor/, 'Pide el mayor del lado derecho.'], [/return/, 'Devuelve el que ganó.']],
  pistas: ['Es como buscar el mayor en un arreglo, con una variable <code>max</code>.'],
});
ej('ab-nivel', {
  t: 'Reto: contar nodos de un nivel',
  pide: 'Escribe <code>contarNivel(int nivel)</code>: cuántos nodos hay en ese nivel. La raíz está en el nivel 0. Fue parte de la Tarea 1.',
  antes: NODO,
  sol: `    public int contarNivel(int nivel){
        int a, b;
        if(nivel == «0») return «1»;
        if(izquierdo == null) a = 0; else a = izquierdo.contarNivel(«nivel - 1»);
        if(derecho == null) b = 0; else b = derecho.contarNivel(«nivel - 1»);
        return a + b;
    }`,
  despues: ARMA + `        System.out.println("nivel 0 = " + r.contarNivel(0));
        System.out.println("nivel 2 = " + r.contarNivel(2));
        System.out.println("nivel 3 = " + r.contarNivel(3));
        System.out.println("nivel 9 = " + r.contarNivel(9));
} }`,
  claves: [firma(/int\s+contarNivel\s*\(\s*int/, 'public int contarNivel(int nivel)'), [/nivel\s*==\s*0/, 'Caso base: si <code>nivel == 0</code>, ya llegaste.'], [/return\s+1/, 'Al llegar, este nodo cuenta 1.'], [/nivel\s*-\s*1/, 'Al bajar al hijo te falta un nivel menos: <code>nivel - 1</code>.'], [/return\s+[^;]*\+/, 'Suma los dos lados.']],
  pistas: ['Imagina que cada nodo pasa el número a sus hijos, restando 1.'],
});
ej('ab-espejo', {
  t: 'Reto: ¿es espejo?',
  pide: 'Escribe <code>esEspejo(NodoArbol&lt;T&gt; otro)</code>: true si un árbol es el reflejo del otro. Puedes usar <code>otro.izquierdo</code> y <code>otro.derecho</code>.',
  antes: NODO,
  sol: `    public boolean esEspejo(NodoArbol<T> otro){
        boolean a, b;
        if(«otro == null») return false;
        if(«!dato.equals(otro.dato)») return false;
        if(izquierdo == null) a = «otro.derecho == null»; else a = izquierdo.esEspejo(«otro.derecho»);
        if(derecho == null) b = «otro.izquierdo == null»; else b = derecho.esEspejo(«otro.izquierdo»);
        return «a && b»;
    }`,
  despues: `}
class Main { public static void main(String[] args){
        NodoArbol<Integer> x = new NodoArbol<>(1), y = new NodoArbol<>(1), z = new NodoArbol<>(1);
        x.setIzquierdo(new NodoArbol<>(2)); x.setDerecho(new NodoArbol<>(3));
        y.setIzquierdo(new NodoArbol<>(3)); y.setDerecho(new NodoArbol<>(2));
        z.setIzquierdo(new NodoArbol<>(2)); z.setDerecho(new NodoArbol<>(3));
        System.out.println("x espejo de y = " + x.esEspejo(y));
        System.out.println("x espejo de z = " + x.esEspejo(z));
        System.out.println("x espejo de null = " + x.esEspejo(null));
} }`,
  claves: [firma(/boolean\s+esEspejo\s*\(/, 'public boolean esEspejo(NodoArbol&lt;T&gt; otro)'), [/otro\s*==\s*null/, 'Si <code>otro</code> es null, no hay espejo.'], [/equals|compareTo/, 'Los datos deben ser iguales: <code>dato.equals(otro.dato)</code>.'], [/izquierdo\.esEspejo\s*\(\s*otro\.(derecho|getDerecho)/, 'El espejo cruza: tu izquierdo se compara con <code>otro.derecho</code>.'], [/derecho\.esEspejo\s*\(\s*otro\.(izquierdo|getIzquierdo)/, 'Y tu derecho con <code>otro.izquierdo</code>.'], [/&&/, 'Los dos lados deben cumplirse: <code>&&</code>.']],
  pistas: ['Es sonIguales, pero cruzando los lados.', 'Si no tienes hijo izquierdo, el otro no debe tener derecho.'],
});
ej('ab-expresion', {
  t: 'Árbol de expresión',
  pide: 'Escribe <code>generar(String posfija)</code>: devuelve la raíz del árbol. Cada carácter es un operando o un operador. Ya existe <code>esOperador(String t)</code>.',
  antes: `class Node<E>{
    private E data; private Node<E> left, right;
    public Node(E data){ this.data=data; }
    public E getData(){ return data; }
    public Node<E> getLeft(){ return left; }
    public Node<E> getRight(){ return right; }
    public void setLeft(Node<E> n){ left=n; }
    public void setRight(Node<E> n){ right=n; }
}
class Main {
    static boolean esOperador(String t){ return t.equals("+")||t.equals("-")||t.equals("*")||t.equals("/"); }
    static void infija(Node<String> n){
        if(n==null) return;
        if(esOperador(n.getData())) System.out.print("(");
        infija(n.getLeft()); System.out.print(n.getData()); infija(n.getRight());
        if(esOperador(n.getData())) System.out.print(")");
    }
`,
  sol: `    static Node<String> generar(String posfija){
        Deque<Node<String>> pila = new ArrayDeque<>();
        for(String t : posfija.split("")){
            Node<String> nuevo = «new Node<>(t)»;
            if(«esOperador(t)»){
                Node<String> der = «pila.pop()»;
                Node<String> izq = «pila.pop()»;
                nuevo.setLeft(«izq»);
                nuevo.setRight(«der»);
            }
            «pila.push(nuevo)»;
        }
        return «pila.pop()»;
    }`,
  despues: `    public static void main(String[] args){
        infija(generar("AB*CD*-H+")); System.out.println();
        infija(generar("AB-")); System.out.println();
        infija(generar("ABC*+")); System.out.println();
    }
}`,
  claves: [firma(/Node\s*<\s*String\s*>\s+generar\s*\(/, 'static Node&lt;String&gt; generar(String posfija)'), [/ArrayDeque|Stack/, 'Necesitas una pila de nodos: <code>Deque&lt;Node&lt;String&gt;&gt; pila = new ArrayDeque&lt;&gt;();</code>'], [/for|while/, 'Recorre la expresión carácter por carácter.'], [/new\s+Node/, 'Cada carácter se vuelve un nodo nuevo.'], [/esOperador/, '¿Es operador? Entonces necesita dos hijos.'], [/pop\s*\(\s*\)[\s\S]*pop\s*\(\s*\)/, 'Saca dos de la pila. El <b>primero</b> que sale es el derecho.'], [/setLeft/, 'Únelos con <code>setLeft</code> y <code>setRight</code>.'], [/push/, 'Guarda el nuevo arbolito en la pila.'], [/return/, 'Al final queda uno solo en la pila: ese es el árbol.']],
  pistas: ['Los operandos solo se apilan.', 'Si AB- te sale (B-A), tienes cambiados izquierdo y derecho.'],
});
ej('ab-evaluar', {
  t: 'Reto: evaluar el árbol',
  pide: 'Escribe <code>evaluar(Node&lt;String&gt; n)</code>: devuelve el resultado como <code>double</code>. Aquí las hojas ya son números en texto: usa <code>Double.parseDouble</code>.',
  antes: `class Node<E>{
    private E data; private Node<E> left, right;
    public Node(E data, Node<E> l, Node<E> r){ this.data=data; left=l; right=r; }
    public E getData(){ return data; }
    public Node<E> getLeft(){ return left; }
    public Node<E> getRight(){ return right; }
}
class Main {
    static boolean esOperador(String t){ return t.equals("+")||t.equals("-")||t.equals("*")||t.equals("/"); }
    static Node<String> h(String s){ return new Node<>(s,null,null); }
`,
  sol: `    static double evaluar(Node<String> n){
        String t = n.getData();
        if(«!esOperador(t)») return «Double.parseDouble(t)»;
        double a = «evaluar(n.getLeft())»;
        double b = «evaluar(n.getRight())»;
        if(t.equals("+")) return a + b;
        if(t.equals("-")) return a - b;
        if(t.equals("*")) return a * b;
        return a / b;
    }`,
  despues: `    public static void main(String[] args){
        Node<String> m = new Node<>("*", h("2"), h("5"));
        System.out.println("2*5 = " + evaluar(m));
        System.out.println("(2*5)-4 = " + evaluar(new Node<>("-", m, h("4"))));
        System.out.println("9/(2*5) = " + evaluar(new Node<>("/", h("9"), m)));
    }
}`,
  claves: [firma(/double\s+evaluar\s*\(/, 'static double evaluar(Node&lt;String&gt; n)'), [/esOperador/, 'Caso base: si no es operador, es un número.'], [/parseDouble/, 'Convierte el texto: <code>Double.parseDouble(...)</code>.'], [/evaluar\s*\(\s*n\.getLeft/, 'Evalúa el lado izquierdo con la misma función.'], [/evaluar\s*\(\s*n\.getRight/, 'Evalúa el lado derecho.'], [/"\+"/, 'Según el operador, haz la cuenta con los dos resultados.'], [/"-"/, 'Falta la resta.'], [/"\*"/, 'Falta la multiplicación.']],
  pistas: ['Es un posorden: primero los hijos, luego la operación.'],
});

const A = [8, 3, 10, 1, 6, 4, 14];
leccion(1, 'ab-idea', 'Qué es un árbol', [
  texto('Padres e hijos', '<p>Un árbol organiza elementos por jerarquía. En un <b>árbol binario</b> cada nodo tiene <b>máximo dos hijos</b>.</p><p>Lo más importante: es <b>recursivo</b>. Un árbol es vacío, o es una raíz con un árbol a la izquierda y otro a la derecha. Por eso casi todo el código es "caso base + izquierda + derecha".</p>'),
  texto('Vocabulario', '<ul><li><b>Raíz</b>: el único sin padre.</li><li><b>Hoja</b>: sin hijos.</li><li><b>Nodo interno</b>: con al menos un hijo.</li><li><b>Grado</b>: cuántos hijos tiene.</li><li><b>Longitud del camino</b>: nodos del camino menos 1.</li><li><b>Altura</b>: el nivel más alto. Un solo nodo mide 1.</li><li><b>Equilibrado</b>: en cada nodo, los dos lados difieren máximo en 1 de altura.</li><li><b>Lleno</b>: todas las hojas en el último nivel y los demás con dos hijos.</li><li><b>Completo</b>: niveles llenos, salvo el último, que se llena de izquierda a derecha.</li></ul>'),
  visual('Los tres recorridos', 'Cambia el recorrido y fíjate cuándo se visita la raíz.', { tipo: 'arbol', claves: A, modo: 'preorden' }),
  codigo('Los recorridos en código', 'ab-recorridos', [['System.out.println(dato)', 3, '<b>Preorden</b>: primero la raíz, luego izquierda, luego derecha.'], ['if(izquierdo != null) izquierdo.inorden()', 3, '<b>Inorden</b>: la raíz en medio.'], ['if(izquierdo != null) izquierdo.posorden()', 3, '<b>Posorden</b>: la raíz al final.']]),
  replica('ab-recorridos'),
  quiz('Raíz A, hijos B y C; B tiene hijos D y E. ¿Cuál es el posorden?', ['A B D E C', 'D B E A C', 'D E B C A'], 2, 'Izquierdo completo (D E B), derecho (C) y al final la raíz (A).'),
]);
leccion(1, 'ab-altura', 'Pensar recursivo: altura', [
  texto('La pregunta que hace cada nodo', '<p>Para saber tu altura no mires todo el árbol. Pregunta a tus dos hijos cuánto miden, quédate con el mayor y súmale 1, por ti.</p><p><code>altura = 1 + max(altura(izq), altura(der))</code></p>'),
  visual('De abajo hacia arriba', 'Cada nodo espera la respuesta de sus hijos.', { tipo: 'arbol', claves: A, modo: 'altura' }),
  codigo('El código, parte por parte', 'ab-altura', [['int a, b', 1, 'a guarda la altura izquierda y b la derecha.'], ['if(izquierdo == null)', 1, 'Sin hijo izquierdo, ese lado mide 0. Si hay, se le pregunta.'], ['if(derecho == null)', 1, 'Igual para el derecho.'], ['return', 1, 'El más alto, más 1 por este nodo.']]),
  replica('ab-altura'),
]);
leccion(1, 'ab-contar', 'Contar: hojas e internos', [
  texto('El mismo molde', '<p>Contar hojas usa el mismo esqueleto de la altura. Solo cambian dos cosas: <b>el caso base</b> y <b>qué devuelves</b>.</p><table><tr><th>Función</th><th>Si es hoja</th><th>Si no</th></tr><tr><td>altura</td><td>1</td><td>1 + max(a, b)</td></tr><tr><td>hojas</td><td>1</td><td>a + b</td></tr><tr><td>internos</td><td>0</td><td>1 + a + b</td></tr><tr><td>todos los nodos</td><td>1</td><td>1 + a + b</td></tr></table>'),
  codigo('Contar hojas', 'ab-hojas', [['if(izquierdo == null && derecho', 1, 'Caso base: no tiene ningún hijo, es una hoja.'], ['if(izquierdo == null) a', 2, 'Pregunta a cada lado cuántas hojas tiene.'], ['return a + b', 1, 'No suma 1, porque este nodo no es hoja.']]),
  replica('ab-hojas'),
  reto('ab-internos'),
  reto('ab-nivel'),
]);
leccion(1, 'ab-mayor', 'Comparar: mayor y espejo', [
  texto('Cuando el árbol no tiene orden', '<p>En un árbol binario común el mayor puede estar en cualquier parte, así que hay que revisar los dos lados. Como <code>T</code> es genérico, se compara con <code>compareTo</code>: positivo si el primero es mayor.</p>'),
  codigo('El valor más grande', 'ab-mayor', [['T max = dato', 1, 'Al inicio, el mayor soy yo.'], ['if(izquierdo != null)', 4, 'El mayor de la izquierda compite contra <code>max</code>.'], ['if(derecho != null)', 4, 'Lo mismo con la derecha.']]),
  replica('ab-mayor'),
  reto('ab-espejo'),
]);
leccion(1, 'ab-expresion', 'Árbol de expresión', [
  texto('De posfija a árbol', '<p>Los <b>operadores</b> van en los nodos internos y los <b>operandos</b> en las hojas. Se arma con una <b>pila</b>:</p><ul><li>Operando: crea una hoja y apílala.</li><li>Operador: saca dos, únelos y apila el resultado.</li></ul><p>El primero que sale es el <b>derecho</b>.</p>'),
  visual('AB*CD*-H+ paso a paso', 'Mira cómo la pila va juntando arbolitos.', { tipo: 'expresion', posfija: 'AB*CD*-H+' }),
  codigo('El código, parte por parte', 'ab-expresion', [['Deque<', 1, 'La pila de arbolitos.'], ['for(String t', 2, 'Cada carácter se convierte en un nodo.'], ['if(esOperador', 6, 'El operador toma los dos últimos: primero sale el derecho, después el izquierdo.'], ['pila.push', 1, 'Hoja o arbolito, siempre vuelve a la pila.'], ['return', 1, 'Lo único que queda es el árbol completo.']]),
  replica('ab-expresion'),
  reto('ab-evaluar'),
]);
})();
