contenidoEntrada = `
<section>
<h3>Matriz inversa (n x n)</h3>
<p>La matriz inversa de A (escrita como A<sup>-1</sup>) es la matriz que, al multiplicarse por A, da como resultado la matriz identidad I (la que tiene unos en la diagonal y ceros en lo demás, equivalente al número 1 en aritmética):</p>
<p>A · A<sup>-1</sup> = I</p>
<ul>
<li><strong>Condición:</strong> Solo existe si la matriz es cuadrada (n x n) y det(A) &ne; 0.</li>
</ul>

<h3>Método de Gauss-Jordan para calcular A<sup>-1</sup></h3>
<p>Colocas la matriz A a la izquierda y la matriz identidad I a la derecha: (A | I). Aplicas operaciones entre filas hasta transformar el lado izquierdo en I; lo que quede a la derecha será A<sup>-1</sup>.</p>
<p>Dada la matriz A:</p>
<p>[1, 2, 3]</p>
<p>[0, 1, 4]</p>
<p>[5, 6, 0]</p>

<h4>Paso 1: Armar la matriz aumentada (A | I<sub>3</sub>)</h4>
<p>[1, 2, 3 | 1, 0, 0]</p>
<p>[0, 1, 4 | 0, 1, 0]</p>
<p>[5, 6, 0 | 0, 0, 1]</p>

<h4>Paso 2: Limpiar la Columna 1 (queremos 1, 0, 0 a la izquierda)</h4>
<p>Ya tenemos el 1 arriba y un 0 en la Fila 2. Solo falta hacer 0 el 5 de la Fila 3.</p>
<ul>
    <li><strong>Operación:</strong> Fila 3 - 5 · Fila 1 → (5, 6, 0 | 0, 0, 1) - (5, 10, 15 | 5, 0, 0) = (0, -4, -15 | -5, 0, 1)</li>
</ul>
<p>[1, 2, 3 | 1, 0, 0]</p>
<p>[0, 1, 4 | 0, 1, 0]</p>
<p>[0, -4, -15 | -5, 0, 1]</p>

<h4>Paso 3: Limpiar la Columna 2 (queremos 0, 1, 0 a la izquierda)</h4>
<p>El pivote central ya es 1. Lo usamos para volver 0 el 2 de arriba (Fila 1) y el -4 de abajo (Fila 3).</p>
<ul>
    <li><strong>Operación 1:</strong> Fila 1 - 2 · Fila 2 → (1, 2, 3 | 1, 0, 0) - (0, 2, 8 | 0, 2, 0) = (1, 0, -5 | 1, -2, 0)</li>
    <li><strong>Operación 2:</strong> Fila 3 + 4 · Fila 2 → (0, -4, -15 | -5, 0, 1) + (0, 4, 16 | 0, 4, 0) = (0, 0, 1 | -5, 4, 1)</li>
</ul>
<p>[1, 0, -5 | 1, -2, 0]</p>
<p>[0, 1, 4 | 0, 1, 0]</p>
<p>[0, 0, 1 | -5, 4, 1]</p>

<h4>Paso 4: Limpiar la Columna 3 (queremos 0, 0, 1 a la izquierda)</h4>
<p>El pivote inferior ya quedó en 1. Lo usamos para volver 0 el -5 de la Fila 1 y el 4 de la Fila 2.</p>
<ul>
    <li><strong>Operación 1:</strong> Fila 1 + 5 · Fila 3 → (1, 0, -5 | 1, -2, 0) + (0, 0, 5 | -25, 20, 5) = (1, 0, 0 | -24, 18, 5)</li>
    <li><strong>Operación 2:</strong> Fila 2 - 4 · Fila 3 → (0, 1, 4 | 0, 1, 0) - (0, 0, 4 | -20, 16, 4) = (0, 1, 0 | 20, -15, -4)</li>
</ul>
<p>[1, 0, 0 | -24, 18, 5]</p>
<p>[0, 1, 0 | 20, -15, -4]</p>
<p>[0, 0, 1 | -5, 4, 1]</p>

<h4>Resultado final</h4>
<p>Como el lado izquierdo ya es la matriz identidad, el lado derecho es A<sup>-1</sup>:</p>
<p>[-24, 18, 5]</p>
<p>[20, -15, -4]</p>
<p>[-5, 4, 1]</p>
<p><strong>Tip de comprobación:</strong> Si multiplicas la primera fila de A por la primera columna de A<sup>-1</sup> debe dar 1: (1)(-24) + (2)(20) + (3)(-5) = -24 + 40 - 15 = 1.</p>

<h3>Regla de Cramer</h3>
<p>La Regla de Cramer resuelve sistemas de ecuaciones lineales usando determinantes. Solo funciona cuando hay el mismo número de ecuaciones que de incógnitas y el determinante principal &Delta; &ne; 0.</p>
<p>La idea es simple: para hallar cada incógnita, sustituyes su columna por la columna de resultados, calculas ese nuevo determinante y lo divides entre el determinante original:</p>
<p>x = &Delta;<sub>x</sub> / &Delta;</p>
<p>y = &Delta;<sub>y</sub> / &Delta;</p>
<p>z = &Delta;<sub>z</sub> / &Delta;</p>

<h4>Ejemplo:</h4>
<p>Resuelve el sistema:</p>
<p> x + 2y + z = 8</p>
<p> 2x - y + 3z = 9</p>
<p> 3x + y - z = 2</p>

<h4>Paso 1: Calcular el determinante del sistema (&Delta;)</h4>
<p>Usamos únicamente los coeficientes de x, y, z:</p>
<p>[1, 2, 1]</p>
<p>[2, -1, 3]</p>
<p>[3, 1, -1]</p>
<p>Copiamos las dos primeras filas abajo:</p>
<p>[1, 2, 1]</p>
<p>[2, -1, 3]</p>
<p>[3, 1, -1]</p>
<p>----------</p>
<p>[1, 2, 1]</p>
<p>[2, -1, 3]</p>
<ol>
    <li><strong>Diagonales que bajan — se suman:</strong>
        <ul>
            <li>(1)(-1)(-1) = 1</li>
            <li>(2)(1)(1) = 2</li>
            <li>(3)(2)(3) = 18</li>
            <li>Total que baja: 1 + 2 + 18 = <strong>21</strong></li>
        </ul>
    </li>
    <li><strong>Diagonales que suben — se restan:</strong>
        <ul>
            <li>(3)(-1)(1) = -3</li>
            <li>(1)(1)(3) = 3</li>
            <li>(2)(2)(-1) = -4</li>
            <li>Total que sube: -3 + 3 - 4 = <strong>-4</strong></li>
        </ul>
    </li>
    <li><strong>Resultado de &Delta;:</strong> &Delta; = 21 - (-4) = 21 + 4 = <strong>25</strong></li>
</ol>
<p>(Como &Delta; = 25 &ne; 0, el sistema tiene solución única y podemos continuar).</p>

<h4>Paso 2: Calcular &Delta;<sub>x</sub> (sustituyendo la columna de x por los resultados)</h4>
<p>Columna de resultados:</p>
<p>[8]</p>
<p>[9]</p>
<p>[2]</p>
<p>Matriz para &Delta;<sub>x</sub>:</p>
<p>[8, 2, 1]</p>
<p>[9, -1, 3]</p>
<p>[2, 1, -1]</p>
<p>Copiamos las dos primeras filas abajo:</p>
<p>[8, 2, 1]</p>
<p>[9, -1, 3]</p>
<p>[2, 1, -1]</p>
<p>----------</p>
<p>[8, 2, 1]</p>
<p>[9, -1, 3]</p>
<ol>
    <li><strong>Bajan:</strong> (8)(-1)(-1) + (9)(1)(1) + (2)(2)(3) = 8 + 9 + 12 = <strong>29</strong></li>
    <li><strong>Suben:</strong> (2)(-1)(1) + (8)(1)(3) + (9)(2)(-1) = -2 + 24 - 18 = <strong>4</strong></li>
    <li><strong>Resultado:</strong> &Delta;<sub>x</sub> = 29 - 4 = <strong>25</strong></li>
</ol>

<h4>Paso 3: Calcular &Delta;<sub>y</sub> (sustituyendo la columna de y por los resultados)</h4>
<p>Matriz para &Delta;<sub>y</sub>:</p>
<p>[1, 8, 1]</p>
<p>[2, 9, 3]</p>
<p>[3, 2, -1]</p>
<p>Copiamos las dos primeras filas abajo:</p>
<p>[1, 8, 1]</p>
<p>[2, 9, 3]</p>
<p>[3, 2, -1]</p>
<p>----------</p>
<p>[1, 8, 1]</p>
<p>[2, 9, 3]</p>
<ol>
    <li><strong>Bajan:</strong> (1)(9)(-1) + (2)(2)(1) + (3)(8)(3) = -9 + 4 + 72 = <strong>67</strong></li>
    <li><strong>Suben:</strong> (3)(9)(1) + (1)(2)(3) + (2)(8)(-1) = 27 + 6 - 16 = <strong>17</strong></li>
    <li><strong>Resultado:</strong> &Delta;<sub>y</sub> = 67 - 17 = <strong>50</strong></li>
</ol>

<h4>Paso 4: Calcular &Delta;<sub>z</sub> (sustituyendo la columna de z por los resultados)</h4>
<p>Matriz para &Delta;<sub>z</sub>:</p>
<p>[1, 2, 8]</p>
<p>[2, -1, 9]</p>
<p>[3, 1, 2]</p>
<p>Copiamos las dos primeras filas abajo:</p>
<p>[1, 2, 8]</p>
<p>[2, -1, 9]</p>
<p>[3, 1, 2]</p>
<p>----------</p>
<p>[1, 2, 8]</p>
<p>[2, -1, 9]</p>
<ol>
    <li><strong>Bajan:</strong> (1)(-1)(2) + (2)(1)(8) + (3)(2)(9) = -2 + 16 + 54 = <strong>68</strong></li>
    <li><strong>Suben:</strong> (3)(-1)(8) + (1)(1)(9) + (2)(2)(2) = -24 + 9 + 8 = <strong>-7</strong></li>
    <li><strong>Resultado:</strong> &Delta;<sub>z</sub> = 68 - (-7) = 68 + 7 = <strong>75</strong></li>
</ol>

<h4>Paso 5: Dividir cada determinante entre &Delta;</h4>
<ul>
    <li>x = &Delta;<sub>x</sub> / &Delta; = 25 / 25 = <strong>1</strong></li>
    <li>y = &Delta;<sub>y</sub> / &Delta; = 50 / 25 = <strong>2</strong></li>
    <li>z = &Delta;<sub>z</sub> / &Delta; = 75 / 25 = <strong>3</strong></li>
</ul>
<p><strong>Comprobación rápida en la primera ecuación (x + 2y + z = 8):</strong> 1 + 2(2) + 3 = 1 + 4 + 3 = 8</p>


<h3>Ecuaciones cuadráticas</h3>
<p>Una ecuación cuadrática (o de segundo grado) tiene la incógnita elevada al cuadrado como potencia máxima:</p>
<p>ax<sup>2</sup> + bx + c = 0 (a &ne; 0) y pueden tener hasta dos soluciones. El método que elijas depende de qué términos aparezcan en la ecuación.</p>

<h3>1. Por despeje directo (cuando falta el término con x, es decir, b = 0)</h3>
<p>Si la ecuación solo tiene x<sup>2</sup> y un número solo (ax<sup>2</sup> + c = 0), no hace falta factorizar ni usar la fórmula general: simplemente despejas la x como en una ecuación normal y al final sacas raíz cuadrada (recordando poner siempre los dos signos: &plusmn;).</p>

<h4>Ejemplo:</h4>
<p>Resuelve 2x<sup>2</sup> - 18 = 0:</p>
<ol>
    <li>Pasamos el número solo al otro lado: 2x<sup>2</sup> = 18</li>
    <li>Dividimos entre el coeficiente de x<sup>2</sup>: x<sup>2</sup> = 18 / 2 &rarr; x<sup>2</sup> = 9</li>
    <li>Sacamos raíz cuadrada con ambos signos (&plusmn;): x = &plusmn;&radic;9 &rarr; x = &plusmn;3</li>
</ol>
<p>Soluciones: x<sub>1</sub> = 3 y x<sub>2</sub> = -3.</p>

<h3>2. Por factorización (el método más rápido cuando da números exactos)</h3>
<p>Consiste en reescribir la ecuación como una multiplicación de dos paréntesis igualada a cero: ( )( ) = 0. Como el producto es 0, al menos uno de los paréntesis debe valer 0.</p>
<p>Existen dos casos habituales:</p>

<h4>Caso A: Falta el número solo (c = 0) — Factor común</h4>
<p>Se saca la x como factor común.</p>
<p>Ejemplo: Resuelve x<sup>2</sup> - 5x = 0</p>
<ol>
    <li>Factorizamos la x: x(x - 5) = 0</li>
    <li>Igualamos cada factor a cero:
        <ul>
            <li>x<sub>1</sub> = <strong>0</strong></li>
            <li>x - 5 = 0 &rarr; x<sub>2</sub> = <strong>5</strong></li>
        </ul>
    </li>
</ol>

<h4>Caso B: Ecuación completa (ax<sup>2</sup> + bx + c = 0)</h4>
<p>Cuando a = 1 (x<sup>2</sup> + bx + c = 0), buscas dos números que multiplicados den c y sumados den b.</p>
<p>Ejemplo: Resuelve x<sup>2</sup> + 2x - 15 = 0</p>
<ol>
    <li>Buscamos dos números que multiplicados den -15 y sumados den +2: son +5 y -3 (porque 5 &middot; (-3) = -15 y 5 - 3 = 2).</li>
    <li>Escribimos los paréntesis: (x + 5)(x - 3) = 0</li>
    <li>Igualamos cada paréntesis a cero y despejamos:
        <ul>
            <li>x + 5 = 0 &rarr; x<sub>1</sub> = <strong>-5</strong></li>
            <li>x - 3 = 0 &rarr; x<sub>2</sub> = <strong>3</strong></li>
        </ul>
    </li>
</ol>

<h3>3. Por fórmula general</h3>
<p>Cuando la ecuación no se puede factorizar fácilmente o da decimales/raíces, aplicas la fórmula general:</p>
<p>x = (-b &plusmn; &radic;(b<sup>2</sup> - 4ac)) / (2a)</p>
<p>Ojo con el contenido de la raíz (b<sup>2</sup> - 4ac, llamado discriminante):</p>
<ul>
    <li>Si es positivo (&gt; 0): hay 2 soluciones reales distintas.</li>
    <li>Si es cero (= 0): hay 1 sola solución real repetida.</li>
    <li>Si es negativo (&lt; 0): no tiene solución en los números reales.</li>
</ul>

<h4>Ejemplo:</h4>
<p>Resuelve 2x<sup>2</sup> - 7x + 3 = 0:</p>
<ol>
    <li>Identificamos a, b, c con todo y su signo: a = 2, b = -7, c = 3</li>
    <li>Sustituimos en la fórmula general: x = (-(-7) &plusmn; &radic;((-7)<sup>2</sup> - 4(2)(3))) / (2(2))</li>
    <li>Resolvemos operaciones paso a paso: x = (7 &plusmn; &radic;(49 - 24)) / 4 = (7 &plusmn; &radic;25) / 4 = (7 &plusmn; 5) / 4</li>
    <li>Separamos las dos soluciones (+ y -):
        <ul>
            <li>x<sub>1</sub> = (7 + 5) / 4 = 12 / 4 = <strong>3</strong></li>
            <li>x<sub>2</sub> = (7 - 5) / 4 = 2 / 4 = <strong>1/2</strong> (o 0.5)</li>
        </ul>
    </li>
</ol>

<table>
    <thead>
    <tr>
        <th>Método</th>
        <th>¿Cuándo conviene usarlo?</th>
        <th>Ventaja principal</th>
    </tr>
    </thead>
    <tbody>
    <tr>
        <td>Despeje directo</td>
        <td>Falta el término lineal (ax<sup>2</sup> + c = 0).</td>
        <td>Es inmediato; solo despejar y sacar &plusmn;&radic;x.</td>
    </tr>
    <tr>
        <td>Factorización</td>
        <td>Falta el término independiente (c = 0) o tiene raíces enteras fáciles.</td>
        <td>Muy rápido si encuentras los factores a simple vista.</td>
    </tr>
    <tr>
        <td>Fórmula general</td>
        <td>Cualquier ecuación cuadrática (especialmente si a &ne; 1 o no factoriza).</td>
        <td>Infalible; siempre entrega las raíces exactas.</td>
    </tr>
    </tbody>
</table>

<h3>Ecuaciones matriciales</h3>
<p>Una ecuación matricial es una igualdad en la que la incógnita (X) no es un número suelto, sino una matriz completa.</p>
<p>Resolverla consiste en despejar la matriz X, igual que en álgebra básica, pero respetando tres reglas obligatorias del mundo de las matrices:</p>
<ol>
    <li><strong>No existe la división entre matrices:</strong> Nunca escribas B / A. Para "quitar" una matriz que multiplica, se multiplica por su matriz inversa (A<sup>-1</sup>).</li>
    <li><strong>El orden al multiplicar importa (AB &ne; BA):</strong> Si multiplicas por A<sup>-1</sup> a la izquierda de un lado de la igualdad, debes multiplicar por A<sup>-1</sup> a la izquierda del otro lado (y lo mismo si es por la derecha).</li>
    <li><strong>La matriz identidad (I) funciona como el número 1:</strong> Cuando multiplicas A<sup>-1</sup> &middot; A = I, y al multiplicar I &middot; X = X, la X queda sola.</li>
</ol>

<h4>Ejemplo:</h4>
<p>Encuentra la matriz X en la ecuación AX + B = C, sabiendo que:</p>
<p>Matriz A:</p>
<p>[3, 1]</p>
<p>[5, 2]</p>
<p>Matriz B:</p>
<p>[2, 0]</p>
<p>[1, 4]</p>
<p>Matriz C:</p>
<p>[8, 5]</p>
<p>[14, 14]</p>

<h4>Paso 1: Despejar X simbólicamente</h4>
<ol>
    <li>Pasamos B restando al lado derecho: AX = C - B</li>
    <li>Multiplicamos por A<sup>-1</sup> por la izquierda en ambos lados: A<sup>-1</sup>AX = A<sup>-1</sup>(C - B)</li>
    <li>Simplificamos usando I: IX = A<sup>-1</sup>(C - B) &rarr; <strong>X = A<sup>-1</sup>(C - B)</strong></li>
</ol>

<h4>Paso 2: Calcular la resta C - B</h4>
<p>Restamos elemento por elemento en la misma posición:</p>
<p>[8, 5]</p>
<p>[14, 14]</p>
<p>-</p>
<p>[2, 0]</p>
<p>[1, 4]</p>
<p>=</p>
<p>[6, 5]</p>
<p>[13, 10]</p>

<h4>Paso 3: Calcular la inversa A<sup>-1</sup></h4>
<p>Para una matriz 2 x 2 de la forma:</p>
<p>[a, b]</p>
<p>[c, d]</p>
<p>su inversa rápida es (1 / (ad - bc)) por:</p>
<p>[d, -b]</p>
<p>[-c, a]</p>
<ul>
    <li><strong>Determinante:</strong> det(A) = (3)(2) - (1)(5) = 6 - 5 = 1</li>
    <li><strong>Inversa:</strong> A<sup>-1</sup> = (1 / 1) por:
        <p>[2, -1]</p>
        <p>[-5, 3]</p>
        <p>=</p>
        <p>[2, -1]</p>
        <p>[-5, 3]</p>
    </li>
</ul>

<h4>Paso 4: Multiplicar A<sup>-1</sup> &middot; (C - B)</h4>
<p>Multiplicamos fila por columna:</p>
<p>[2, -1]</p>
<p>[-5, 3]</p>
<p>*</p>
<p>[6, 5]</p>
<p>[13, 10]</p>
<ul>
    <li><strong>Fila 1, Columna 1:</strong> (2)(6) + (-1)(13) = 12 - 13 = -1</li>
    <li><strong>Fila 1, Columna 2:</strong> (2)(5) + (-1)(10) = 10 - 10 = 0</li>
    <li><strong>Fila 2, Columna 1:</strong> (-5)(6) + (3)(13) = -30 + 39 = 9</li>
    <li><strong>Fila 2, Columna 2:</strong> (-5)(5) + (3)(10) = -25 + 30 = 5</li>
</ul>
<p><strong>Resultado:</strong></p>
<p>[-1, 0]</p>
<p>[9, 5]</p>


</section>`