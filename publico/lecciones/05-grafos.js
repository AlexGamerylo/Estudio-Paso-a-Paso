(function () {
const BASE = `class Arco<V,E>{
    private E cont; private int peso; private Vertice<V,E> Vorigen, Vdestino;
    public Arco(E cont, int peso){ this.cont=cont; this.peso=peso; }
    public E getCont(){ return cont; }
    public int getPeso(){ return peso; }
    public Vertice<V,E> getVorigen(){ return Vorigen; }
    public Vertice<V,E> getVdestino(){ return Vdestino; }
    public void setVorigen(Vertice<V,E> v){ Vorigen=v; }
    public void setVdestino(Vertice<V,E> v){ Vdestino=v; }
}
class Vertice<V,E>{
    private V cont; private ArrayList<Arco<V,E>> LArcos = new ArrayList<>();
    private boolean visitado; private int distancia = Integer.MAX_VALUE; private Vertice<V,E> predecesor;
    public Vertice(V cont){ this.cont=cont; }
    public V getCont(){ return cont; }
    public ArrayList<Arco<V,E>> getLArcos(){ return LArcos; }
    public boolean getVisitado(){ return visitado; }
    public void setVisitado(boolean b){ visitado=b; }
    public int getDistancia(){ return distancia; }
    public void setDistancia(int d){ distancia=d; }
    public Vertice<V,E> getPredecesor(){ return predecesor; }
    public void setPredecesor(Vertice<V,E> p){ predecesor=p; }
}
`;
const HEAP = `class Heap<E>{
    private ArrayList<E> a = new ArrayList<>(); private Comparator<E> cmp;
    public Heap(Comparator<E> cmp){ this.cmp=cmp; }
    public boolean estaVacio(){ return a.isEmpty(); }
    private void cambiar(int i, int j){ E t=a.get(i); a.set(i,a.get(j)); a.set(j,t); }
    private void subir(int i){ while(i>0 && cmp.compare(a.get(i),a.get((i-1)/2))<0){ cambiar(i,(i-1)/2); i=(i-1)/2; } }
    public void encolar(E v){ a.add(v); subir(a.size()-1); }
    public void actualizar(E v){ int i=a.indexOf(v); if(i!=-1) subir(i); }
    public E desencolar(){
        if(a.isEmpty()) return null;
        E r=a.get(0), u=a.remove(a.size()-1);
        if(!a.isEmpty()){ a.set(0,u); int i=0;
            while(true){ int m=i, h=2*i+1;
                if(h<a.size() && cmp.compare(a.get(h),a.get(m))<0) m=h;
                if(h+1<a.size() && cmp.compare(a.get(h+1),a.get(m))<0) m=h+1;
                if(m==i) break; cambiar(i,m); i=m; } }
        return r;
    }
}
`;
const G = `class Graph<V,E>{
    private ArrayList<Vertice<V,E>> LVertices = new ArrayList<>();
    private boolean esDirigido;
    public Graph(boolean esDirigido){ this.esDirigido=esDirigido; }
    public int indexOf(V cont){
        for(int i=0; i<LVertices.size(); i++)
            if(LVertices.get(i).getCont().equals(cont)) return i;
        return -1;
    }
`;
const ADDV = `    public boolean addVertice(V cont){
        if(«indexOf(cont) != -1») return false;
        LVertices.add(«new Vertice<>(cont)»);
        return true;
    }`;
const ARCO = `    public boolean lanzarArco(V contorigen, V contdestino, E cont, int peso){
        int ivo = «indexOf(contorigen)»;
        int ivd = «indexOf(contdestino)»;
        if(«ivo == -1 || ivd == -1») return false;
        Vertice<V,E> vo = LVertices.get(ivo);
        Vertice<V,E> vd = LVertices.get(ivd);
        Arco<V,E> an = «new Arco<>(cont, peso)»;
        an.setVorigen(«vo»);
        an.setVdestino(«vd»);
        «vo.getLArcos().add(an)»;
        if(«!esDirigido»){
            Arco<V,E> av = new Arco<>(cont, peso);
            av.setVorigen(«vd»);
            av.setVdestino(«vo»);
            «vd.getLArcos().add(av)»;
        }
        return true;
    }`;
const sin = (s) => s.replace(/[«»]/g, '') + '\n';
const LIMPIAR = `    private void limpiarVisitados(){
        for(Vertice<V,E> v : LVertices) v.setVisitado(false);
    }
`;
const IMPR = `    public void imprimir(){
        for(Vertice<V,E> v : LVertices){
            System.out.print(v.getCont() + " ->");
            for(Arco<V,E> a : v.getLArcos()) System.out.print(" " + a.getVdestino().getCont() + "(" + a.getPeso() + ")");
            System.out.println();
        }
    }
`;
const TODO = BASE + G + sin(ADDV) + sin(ARCO) + LIMPIAR;
const rec = (n, v, sacar) => `    public ArrayList<V> ${n}(V inicio){
        ArrayList<V> recorrido = new ArrayList<>();
        int iv = indexOf(inicio);
        if(iv == -1) return recorrido;
        limpiarVisitados();
        ArrayList<Vertice<V,E>> ${v} = new ArrayList<>();
        Vertice<V,E> vi = LVertices.get(iv);
        ${v}.add(vi);
        «vi.setVisitado(true)»;
        while(«!${v}.isEmpty()»){
            Vertice<V,E> w = «${v}.remove(${sacar})»;
            recorrido.add(«w.getCont()»);
            for(int j=0; j<w.getLArcos().size(); j++){
                Vertice<V,E> ady = «w.getLArcos().get(j).getVdestino()»;
                if(«!ady.getVisitado()»){
                    «ady.setVisitado(true)»;
                    «${v}.add(ady)»;
                }
            }
        }
        return recorrido;
    }`;
const GR = `}
class Main {
    static Graph<String,String> armar(boolean dir, String vs, String... arcos){
        Graph<String,String> g = new Graph<>(dir);
        for(String v : vs.split("")) g.addVertice(v);
        for(String a : arcos) g.lanzarArco(a.substring(0,1), a.substring(1,2), "", a.length()>2 ? Integer.parseInt(a.substring(2)) : 0);
        return g;
    }
    public static void main(String[] args){
`;

ej('g-arco', {
  t: 'Grafo: addVertice y lanzarArco',
  pide: 'Escribe <code>addVertice(V cont)</code> y <code>lanzarArco(V contorigen, V contdestino, E cont, int peso)</code>. Ya existe <code>indexOf(V cont)</code>, que compara por contenido.',
  antes: BASE + G, sol: ADDV + '\n' + ARCO,
  despues: IMPR + GR + `        Graph<String,String> g = armar(true, "ABC", "AB0", "AC0", "CA0", "CB0");
        System.out.println("dirigido"); g.imprimir();
        Graph<String,String> h = armar(false, "ABC", "AB4", "BC2");
        System.out.println("no dirigido"); h.imprimir();
        System.out.println("repetido = " + h.addVertice("A"));
        System.out.println("no existe = " + h.lanzarArco("A","Z","",1));
    }
}`,
  claves: [[/boolean\s+addVertice\s*\(/, 'Empieza con <code>public boolean addVertice(V cont)</code>.'], [/indexOf\s*\(\s*cont\s*\)/, 'Si ya existe (<code>indexOf(cont) != -1</code>), devuelve false.'], [/new\s+Vertice/, 'Agrega <code>new Vertice&lt;&gt;(cont)</code> a <code>LVertices</code>.'], [/boolean\s+lanzarArco\s*\(/, 'Sigue <code>lanzarArco(V contorigen, V contdestino, E cont, int peso)</code>.'], [/indexOf\s*\(\s*contorigen/, 'Busca los dos vértices con <code>indexOf</code>.'], [/-\s*1\s*\|\|/, 'Si alguno es −1, devuelve false.'], [/new\s+Arco/, 'Crea el arco: <code>new Arco&lt;&gt;(cont, peso)</code>.'], [/setVorigen/, 'Ponle origen.'], [/setVdestino/, 'Ponle destino.'], [/getLArcos\s*\(\s*\)\.add/, 'Agrégalo a los arcos del <b>origen</b>.'], [/!\s*esDirigido|esDirigido\s*==\s*false/, 'Si no es dirigido falta el arco de vuelta.'], [/getLArcos\s*\(\s*\)\.add[\s\S]*getLArcos\s*\(\s*\)\.add/, 'Agrega el arco de vuelta a la lista del destino.']],
  pistas: ['El arco de vuelta es un arco nuevo, con origen y destino cambiados.', 'No uses LVertices.indexOf: esa lista guarda Vertice, no V.'],
});
const bfsMain = GR + `        Graph<String,String> g = armar(true, "ABCDHRT", "DB","DC","BH","AB","CR","HD","HA","HT","RH");
`;
const clavesRec = (n, v, saca, cual) => [[new RegExp(n + '\\s*\\('), 'Firma: <code>public ArrayList&lt;V&gt; ' + n + '(V inicio)</code>.'], [/limpiarVisitados/, 'Antes de empezar, <code>limpiarVisitados()</code>.'], [/new\s+ArrayList/, 'Crea la ' + v + ' y la lista del recorrido.'], [/setVisitado\s*\(\s*true/, 'Marca el inicio como visitado al meterlo.'], [/while/, 'Repite mientras la ' + v + ' no esté vacía.'], [saca, cual], [/getLArcos/, 'Recorre los arcos del vértice que sacaste.'], [/getVdestino/, 'El vecino es <code>getVdestino()</code> del arco.'], [/getVisitado/, 'Mételo solo si no fue visitado.'], [/return\s+\w+/, 'Devuelve el recorrido.']];
ej('g-bfs', {
  t: 'Recorrido en anchura',
  pide: 'Escribe <code>recorrerAnchura(V inicio)</code> con una <b>cola</b> (un ArrayList del que sacas el primero). Devuelve los contenidos en orden. Ya existen <code>indexOf</code> y <code>limpiarVisitados</code>.',
  antes: TODO, sol: rec('recorrerAnchura', 'cola', '0'),
  despues: bfsMain + `        System.out.println("desde D = " + g.recorrerAnchura("D"));
        System.out.println("desde A = " + g.recorrerAnchura("A"));
        System.out.println("desde Z = " + g.recorrerAnchura("Z"));
    }
}`,
  claves: clavesRec('recorrerAnchura', 'cola', /remove\s*\(\s*0\s*\)/, 'De la cola sale el <b>primero</b>: <code>cola.remove(0)</code>.'),
  pistas: ['Marca al encolar, no al sacar. Si no, un vértice puede entrar dos veces.'],
});
ej('g-dfs', {
  t: 'Recorrido en profundidad',
  pide: 'Escribe <code>recorrerProfundidad(V inicio)</code>. Es igual al de anchura, pero con una <b>pila</b>: sacas el último.',
  antes: TODO, sol: rec('recorrerProfundidad', 'pila', 'pila.size()-1'),
  despues: bfsMain + `        System.out.println("desde D = " + g.recorrerProfundidad("D"));
        System.out.println("desde A = " + g.recorrerProfundidad("A"));
    }
}`,
  claves: clavesRec('recorrerProfundidad', 'pila', /remove\s*\(\s*\w+\.size\s*\(\s*\)\s*-\s*1\s*\)/, 'De la pila sale el <b>último</b>: <code>pila.remove(pila.size()-1)</code>.'),
  pistas: ['Escribe el de anchura de memoria y cambia una sola línea.'],
});
ej('g-conexo', {
  t: 'Reto: componentes conexas',
  pide: 'Escribe <code>contarComponentes()</code> para un grafo no dirigido. Ya existe <code>marcarDesde(Vertice v)</code>, que visita todo lo alcanzable desde v.',
  antes: TODO + `    private void marcarDesde(Vertice<V,E> v){
        v.setVisitado(true);
        for(Arco<V,E> a : v.getLArcos()) if(!a.getVdestino().getVisitado()) marcarDesde(a.getVdestino());
    }
`,
  sol: `    public int contarComponentes(){
        «limpiarVisitados()»;
        int total = 0;
        for(int i=0; i<LVertices.size(); i++){
            if(«!LVertices.get(i).getVisitado()»){
                «total++»;
                «marcarDesde(LVertices.get(i))»;
            }
        }
        return total;
    }`,
  despues: GR + `        System.out.println("ABCDE con E suelto = " + armar(false, "ABCDE", "AB","BC","CD").contarComponentes());
        System.out.println("conexo = " + armar(false, "ABC", "AB","BC").contarComponentes());
        System.out.println("sin arcos = " + armar(false, "ABC").contarComponentes());
    }
}`,
  claves: [[/int\s+contarComponentes\s*\(/, 'Firma: <code>public int contarComponentes()</code>.'], [/limpiarVisitados/, 'Limpia los visitados primero.'], [/for/, 'Revisa cada vértice.'], [/getVisitado/, 'Un vértice sin visitar es una componente nueva.'], [/marcarDesde/, 'Visita todo lo que alcanza, para no contarlo otra vez.'], [/return/, 'Devuelve cuántas encontraste.']],
  pistas: ['Si el resultado es 1, el grafo es conexo.'],
});

const PA = `"AB3","AC4","BD2","BE5","CD2","CE3","DE14","DF8"`;
ej('g-prim', {
  t: 'Prim',
  pide: 'Escribe <code>prim(V inicio)</code>: devuelve un <code>Graph</code> nuevo con el árbol de expansión mínima. Ya existen <code>copiaSinArcos()</code>, <code>limpiarVisitados()</code> y un <code>Heap</code> con <code>encolar</code> y <code>desencolar</code> (da el menor; <code>null</code> si está vacío).',
  antes: HEAP + TODO + `    public Graph<V,E> copiaSinArcos(){
        Graph<V,E> copia = new Graph<>(esDirigido);
        for(Vertice<V,E> v : LVertices) copia.addVertice(v.getCont());
        return copia;
    }
`,
  sol: `    public Graph<V,E> prim(V inicio){
        Graph<V,E> arbol = «copiaSinArcos()»;
        limpiarVisitados();
        Heap<Arco<V,E>> cola = new Heap<>((a1, a2) -> Integer.compare(«a1.getPeso(), a2.getPeso()»));
        Vertice<V,E> vOrigen = LVertices.get(indexOf(inicio));
        vOrigen.setVisitado(true);
        int visitados = 1;
        while(«visitados < LVertices.size()»){
            for(int j=0; j<vOrigen.getLArcos().size(); j++){
                Arco<V,E> a = vOrigen.getLArcos().get(j);
                if(«!a.getVdestino().getVisitado()») «cola.encolar(a)»;
            }
            Arco<V,E> aMenor = cola.desencolar();
            while(aMenor != null && «aMenor.getVdestino().getVisitado()»)
                aMenor = cola.desencolar();
            if(aMenor == null) return arbol;
            «aMenor.getVdestino().setVisitado(true)»;
            visitados++;
            arbol.lanzarArco(aMenor.getVorigen().getCont(), aMenor.getVdestino().getCont(), aMenor.getCont(), aMenor.getPeso());
            vOrigen = «aMenor.getVdestino()»;
        }
        return arbol;
    }`,
  despues: `    public int costo(){
        int s=0;
        for(Vertice<V,E> v : LVertices) for(Arco<V,E> a : v.getLArcos()) s += a.getPeso();
        return s/2;
    }
` + IMPR + GR + `        Graph<String,String> g = armar(false, "ABCDEF", ${PA});
        Graph<String,String> t = g.prim("A");
        t.imprimir();
        System.out.println("costo = " + t.costo());
    }
}`,
  claves: [[/prim\s*\(\s*V/, 'Firma: <code>public Graph&lt;V,E&gt; prim(V inicio)</code>.'], [/copiaSinArcos/, 'Paso 1: un grafo nuevo con los mismos vértices y sin arcos.'], [/new\s+Heap/, 'Necesitas una cola de prioridad de arcos, por peso.'], [/setVisitado\s*\(\s*true/, 'Paso 2: marca el origen como visitado.'], [/while/, 'Repite hasta visitar todos los vértices.'], [/\.encolar/, 'Paso 3: encola los arcos del origen cuyo destino no fue visitado.'], [/\.desencolar/, 'Paso 4: saca el arco de menor peso.'], [/lanzarArco/, 'Paso 5: dibuja ese arco en el grafo nuevo.'], [/=\s*\w+\.getVdestino/, 'Paso 6: el nuevo origen es el destino de ese arco.'], [/desencolar[\s\S]*desencolar/, 'Al desencolar, descarta los arcos cuyo destino ya fue visitado mientras esperaban.'], [/return\s+\w+/, 'Devuelve el grafo nuevo.']],
  pistas: ['Sigue los 6 pasos de la diapositiva en orden.', 'El comparador: <code>(a1, a2) -&gt; Integer.compare(a1.getPeso(), a2.getPeso())</code>.'],
});
ej('g-dijkstra', {
  t: 'Dijkstra',
  pide: 'Escribe <code>dijkstra(V inicio)</code>: deja en cada vértice su <code>distancia</code> y su <code>predecesor</code>. Ya existe <code>reiniciar()</code> (todos sin visitar, distancia infinita y sin predecesor) y un <code>Heap</code> con <code>encolar</code>, <code>desencolar</code>, <code>estaVacio</code> y <code>actualizar</code>.',
  antes: HEAP + TODO + `    private void reiniciar(){
        for(Vertice<V,E> v : LVertices){ v.setVisitado(false); v.setDistancia(Integer.MAX_VALUE); v.setPredecesor(null); }
    }
`,
  sol: `    public void dijkstra(V inicio){
        int iv = indexOf(inicio);
        if(iv == -1) return;
        reiniciar();
        Heap<Vertice<V,E>> cola = new Heap<>((v1, v2) -> Integer.compare(«v1.getDistancia(), v2.getDistancia()»));
        Vertice<V,E> vi = LVertices.get(iv);
        vi.setDistancia(«0»);
        cola.encolar(vi);
        while(«!cola.estaVacio()»){
            Vertice<V,E> w = «cola.desencolar()»;
            «w.setVisitado(true)»;
            for(int j=0; j<w.getLArcos().size(); j++){
                Arco<V,E> a = w.getLArcos().get(j);
                Vertice<V,E> ady = a.getVdestino();
                if(!ady.getVisitado()){
                    int nueva = «w.getDistancia() + a.getPeso()»;
                    if(«nueva < ady.getDistancia()»){
                        boolean estabaEnCola = ady.getDistancia() != Integer.MAX_VALUE;
                        ady.setDistancia(«nueva»);
                        ady.setPredecesor(«w»);
                        if(estabaEnCola) cola.actualizar(ady);
                        else cola.encolar(ady);
                    }
                }
            }
        }
    }`,
  despues: `    public void mostrar(){
        for(Vertice<V,E> v : LVertices)
            System.out.println(v.getCont() + " D=" + (v.getDistancia()==Integer.MAX_VALUE ? "inf" : "" + v.getDistancia()) + " viene de " + (v.getPredecesor()==null ? "-" : v.getPredecesor().getCont()));
    }
` + GR + `        Graph<String,String> g = armar(true, "ABCDEFG", "AB3","AC4","BD5","BE5","CE3","CD10","CF6","ED7","FD2");
        g.dijkstra("A"); g.mostrar();
    }
}`,
  claves: [[/void\s+dijkstra\s*\(/, 'Firma: <code>public void dijkstra(V inicio)</code>.'], [/reiniciar/, 'Empieza con <code>reiniciar()</code>: todos en infinito.'], [/new\s+Heap/, 'La cola de prioridad es de <b>vértices</b>, por distancia.'], [/setDistancia\s*\(\s*0/, 'El inicio está a distancia 0.'], [/while/, 'Repite mientras la cola no esté vacía.'], [/desencolar/, 'Saca el vértice menos lejos.'], [/setVisitado\s*\(\s*true/, 'Márcalo como visitado.'], [/getDistancia\s*\(\s*\)\s*\+/, 'Distancia nueva: la de w más el peso del arco.'], [/<\s*\w+\.getDistancia/, 'Cambia solo si la nueva es menor.'], [/setPredecesor/, 'Guarda de dónde viniste: <code>setPredecesor(w)</code>.'], [/encolar[\s\S]*encolar/, 'Encola al vecino mejorado.']],
  pistas: ['Se parece a la anchura, con un heap en vez de cola.', 'Si el vecino ya estaba en la cola usa <code>actualizar</code>; si no, <code>encolar</code>.'],
});

const N = [{ id: 'A', x: 8, y: 50 }, { id: 'B', x: 32, y: 15 }, { id: 'C', x: 32, y: 85 }, { id: 'D', x: 62, y: 62 }, { id: 'E', x: 66, y: 12 }, { id: 'F', x: 92, y: 60 }];
const NR = [{ id: 'A', x: 10, y: 45 }, { id: 'B', x: 35, y: 12 }, { id: 'C', x: 35, y: 85 }, { id: 'D', x: 35, y: 48 }, { id: 'H', x: 68, y: 40 }, { id: 'R', x: 68, y: 85 }, { id: 'T', x: 92, y: 60 }];
const AR = [['D', 'B'], ['D', 'C'], ['B', 'H'], ['A', 'B'], ['C', 'R'], ['H', 'D'], ['H', 'A'], ['H', 'T'], ['R', 'H']].map((a) => [a[0], a[1], 1]);
const AP = [['A', 'B', 3], ['A', 'C', 4], ['B', 'D', 2], ['B', 'E', 5], ['C', 'D', 2], ['C', 'E', 3], ['D', 'E', 14], ['D', 'F', 8]];
const AD = [['A', 'B', 3], ['A', 'C', 4], ['B', 'D', 5], ['B', 'E', 5], ['C', 'E', 3], ['C', 'D', 10], ['C', 'F', 6], ['E', 'D', 7], ['F', 'D', 2]];

leccion(7, 'g-idea', 'Qué es un grafo', [
  texto('Relaciones sin jerarquía', '<p>En un árbol hay padres e hijos. En un <b>grafo</b> cualquiera se conecta con cualquiera: ciudades, redes, amigos.</p><p><code>G = (V, A)</code>: V son los <b>vértices</b> y A los <b>arcos</b>.</p><ul><li><b>Dirigido</b>: el arco va en un sentido (u→v).</li><li><b>No dirigido</b>: va en los dos. Sus arcos se llaman <b>aristas</b>.</li><li><b>Valorado</b>: los arcos tienen peso.</li></ul>'),
  texto('Grados y caminos', '<ul><li><b>Grado</b> (no dirigido): cuántas aristas tocan el vértice.</li><li><b>Grado de entrada y de salida</b> (dirigido): arcos que llegan y arcos que salen.</li><li><b>Longitud</b> de un camino: cuántos arcos tiene.</li><li><b>Camino simple</b>: no repite nodos.</li><li><b>Ciclo</b>: camino simple que vuelve al inicio.</li><li><b>Conexo</b>: hay camino entre cualquier par.</li><li><b>Fuertemente conexo</b>: lo mismo en un dirigido, respetando las flechas.</li></ul>'),
  texto('Dos formas de guardarlo', '<p>Para A→B, A→C, C→A, C→B:</p><pre>Matriz            Lista\n    A B C         A → B, C\nA   0 1 1         B →\nB   0 0 0         C → A, B\nC   1 1 0</pre><p><b>Matriz</b>: saber si dos son vecinos es inmediato, pero ocupa n². Con pesos, se guarda el peso en vez de 1.<br><b>Lista</b>: ocupa solo lo que hay. Es la que se usó en clase.</p>'),
  codigo('addVertice y lanzarArco', 'g-arco', [['public boolean addVertice', 5, 'No acepta repetidos. <code>indexOf</code> compara el contenido.'], ['int ivo =', 3, 'Ubica los dos vértices; si falta uno, no hay arco.'], ['Arco<V,E> an =', 4, 'Crea el arco, le pone origen y destino y lo guarda en el origen.'], ['if(!esDirigido)', 6, 'Sin dirección hace falta el arco de vuelta, guardado en el destino.']]),
  replica('g-arco'),
]);
leccion(7, 'g-recorridos', 'Anchura y profundidad', [
  texto('Cola contra pila', '<p><b>Anchura</b>: visitas primero a todos los vecinos, luego a los vecinos de ellos. Usa una <b>cola</b>.</p><p><b>Profundidad</b>: sigues un camino hasta el fondo y luego regresas. Usa una <b>pila</b>.</p><p>El código es igual salvo una línea: de dónde sacas.</p>'),
  visual('Anchura desde D', 'Como en la diapositiva: D B C H R A T.', { tipo: 'grafo', algoritmo: 'bfs', dirigido: true, nodos: NR, arcos: AR, inicio: 'D' }),
  codigo('Anchura, parte por parte', 'g-bfs', [['limpiarVisitados()', 5, 'Prepara todo: nadie visitado, y el inicio entra a la cola ya marcado.'], ['while(', 3, 'Saca el primero y lo anota.'], ['for(int j', 7, 'Revisa a sus vecinos: los no visitados se marcan y entran a la cola.']]),
  replica('g-bfs'),
  visual('Profundidad desde D', 'Mismo grafo, con pila.', { tipo: 'grafo', algoritmo: 'dfs', dirigido: true, nodos: NR, arcos: AR, inicio: 'D' }),
  replica('g-dfs'),
]);
leccion(7, 'g-conexas', 'Componentes conexas', [
  texto('¿Está todo unido?', '<p><b>No dirigido</b>: recorre desde cualquier vértice. Si visitaste todos, es conexo. Si no, lo visitado es una <b>componente conexa</b>; repite desde uno no visitado.</p><p><b>Dirigido</b>, para la componente fuertemente conexa de V0:</p><ol><li>Recorre desde V0: son los <b>descendientes</b> (D).</li><li>Invierte todas las flechas.</li><li>Recorre otra vez desde V0: son los <b>ascendientes</b> (A).</li><li>La componente es <b>D ∩ A</b>. Si da todos los vértices, es fuertemente conexo.</li></ol>'),
  reto('g-conexo'),
  quiz('Desde B: D = {B, S, C} y A = {B, C, F, H, S}. ¿Cuál es la componente?', ['{B, C, F, H, S}', '{B, C, S}', '{F, H}'], 1, 'Es la intersección: los que están en los dos conjuntos.'),
]);
leccion(8, 'g-prim', 'Prim: unir todo al menor costo', [
  texto('Árbol de expansión mínima', '<p>Quieres conectar todas las casas con el menor cable posible. Con n vértices usarás <b>n−1 arcos</b> y ningún ciclo.</p><p>Solo para grafos <b>no dirigidos</b>, <b>valorados</b> y sin pesos negativos.</p><p><b>Prim</b>: empieza en un vértice y en cada paso agrega el arco más barato que sale de lo que ya tienes (W) hacia alguien nuevo.</p>'),
  visual('Prim desde A', 'Mira cómo crece W.', { tipo: 'grafo', algoritmo: 'prim', dirigido: false, nodos: N, arcos: AP, inicio: 'A' }),
  codigo('El código, parte por parte', 'g-prim', [['Graph<V,E> arbol', 3, 'Grafo nuevo sin arcos y un heap que entrega el arco más barato.'], ['for(int j', 4, 'Encola los arcos que llevan a alguien no visitado.'], ['Arco<V,E> aMenor', 4, 'Saca el menor, saltando los que ya no sirven.'], ['aMenor.getVdestino().setVisitado', 4, 'Agrega el arco al árbol y continúa desde el vértice nuevo.']]),
  replica('g-prim'),
]);
leccion(8, 'g-kruskal', 'Kruskal: elegir arcos', [
  texto('La diferencia con Prim', '<p>Prim elige <b>vértices</b>. Kruskal elige <b>arcos</b>:</p><ol><li>Todos los vértices empiezan sueltos: n componentes.</li><li>Toma el arco de menor peso no elegido.</li><li>Si une dos componentes distintas, se queda. Si los dos extremos ya están en la misma, se descarta (haría un ciclo).</li><li>Termina con n−1 arcos.</li></ol><p class="nota">En clase solo se vio en diapositivas; practícalo en papel.</p>'),
  visual('Kruskal en el mismo grafo', 'Compara el costo con el de Prim: debe ser igual.', { tipo: 'grafo', algoritmo: 'kruskal', dirigido: false, nodos: N, arcos: AP, inicio: 'A' }),
  quiz('Arcos: AB 1, BC 2, AC 3, CD 4. ¿Cuál descarta Kruskal?', ['AB', 'BC', 'AC', 'CD'], 2, 'Cuando llega AC, A y C ya están unidos por B. Haría un ciclo.'),
]);
leccion(8, 'g-dijkstra', 'Dijkstra: el camino más corto', [
  texto('De uno a todos', '<p>Desde un vértice, encuentra la distancia más corta a todos los demás.</p><ol><li>El inicio vale 0 y los demás infinito.</li><li>Toma el <b>menos lejos</b> no visitado.</li><li>Prueba si pasando por él mejoras a sus vecinos.</li><li>Si mejora, cambia la distancia y anota el <b>predecesor</b>.</li></ol><p>Para armar el camino, sigue los predecesores hacia atrás.</p><p>Para <b>todos con todos</b> está Floyd-Warshall, que en clase solo se mencionó.</p>'),
  visual('Dijkstra desde A', 'En papel se llena esta misma tabla. Fíjate cuando el 8 de E baja a 7.', { tipo: 'grafo', algoritmo: 'dijkstra', dirigido: true, nodos: N, arcos: AD, inicio: 'A' }),
  codigo('El código, parte por parte', 'g-dijkstra', [['Heap<Vertice', 4, 'Cola de prioridad por distancia. El inicio entra con 0.'], ['Vertice<V,E> w =', 2, 'Sale el menos lejos: su distancia ya es definitiva.'], ['int nueva', 2, '¿Es más corto llegar al vecino pasando por w?'], ['boolean estabaEnCola', 5, 'Si mejora: nueva distancia, nuevo predecesor y se acomoda en la cola.']]),
  replica('g-dijkstra'),
  quiz('Prim y Dijkstra se parecen. ¿Qué compara cada uno?', ['Los dos comparan el peso del arco', 'Prim el peso del arco; Dijkstra la distancia acumulada desde el inicio', 'Prim la distancia; Dijkstra el número de arcos'], 1, 'Prim quiere el menor costo total. Dijkstra quiere el menor camino desde el origen.'),
]);
})();
