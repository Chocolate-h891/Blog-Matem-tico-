contenidoEntrada = `
<section>
<p>Una matriz es un arreglo rectangular de números organizados en filas y columnas. Donde:</p>
<ol>
<li>m = número de filas.</li>
<li>n = número de columnas.</li>
<li>a<sub>ij</sub>= elemento ubicado en la fila i y columna j.</li>
</ol>

<h3>Tipos de matrices</h3>
<table>
    <thead>
    <tr>
        <th>Tipo de matriz</th>
        <th>Definición</th>
        <th>Ejemplo</th>
    </tr>
    </thead>
    <tbody>
    <tr>
        <td>Matriz fila</td>
        <td>Matriz de orden 1 x n, compuesta por una sola fila y n columnas.</td>
        <td>[2, -1, 4]</td>
    </tr>
    <tr>
        <td>Matriz columna</td>
        <td>Matriz de orden m x 1, compuesta por m filas y una sola columna.</td>
        <td>
            <p>[3]</p>
            <p>[5]</p>
        </td>
    </tr>
    <tr>
        <td>Matriz rectangular</td>
        <td>Matriz donde el número de filas es distinto al de columnas (m &ne; n).</td>
        <td>
            <p>[1, 0, 2]</p>
            <p>[4, -3, 1]</p>
            <p>(2 x 3)</p>
        </td>
    </tr>
    <tr>
        <td>Matriz cuadrada</td>
        <td>Matriz con el mismo número de filas y columnas (m = n); posee diagonal principal (a<sub>ii</sub>).</td>
        <td>
            <p>[2, 1]</p>
            <p>[3, 4]</p>
            <p>(2 x 2)</p>
        </td>
    </tr>
    <tr>
        <td>Matriz nula</td>
        <td>Matriz en la que todas sus entradas son iguales a 0.</td>
        <td>
            <p>[0, 0]</p>
            <p>[0, 0]</p>
        </td>
    </tr>
    <tr>
        <td>Matriz diagonal</td>
        <td>Matriz cuadrada cuyos elementos fuera de la diagonal principal son iguales a 0.</td>
        <td>
            <p>[5, 0]</p>
            <p>[0, -2]</p>
        </td>
    </tr>
    <tr>
        <td>Matriz identidad</td>
        <td>Matriz diagonal cuadrada con 1 en toda la diagonal principal y 0 en el resto.</td>
        <td>
            <p>[1, 0]</p>
            <p>[0, 1]</p>
            <p>(I<sub>2</sub>)</p>
        </td>
    </tr>
    <tr>
        <td>Matriz triangular superior / inferior</td>
        <td>Matriz cuadrada con ceros debajo de la diagonal principal (superior) o arriba de ella (inferior).</td>
        <td>
            <p>[1, 3]</p>
            <p>[0, 2]</p>
            <p>(superior)</p>
        </td>
    </tr>
    <tr>
        <td>Matriz simétrica</td>
        <td>Matriz cuadrada igual a su transpuesta (A<sup>T</sup> = A), donde a<sub>ij</sub> = a<sub>ji</sub>.</td>
        <td>
            <p>[4, -2]</p>
            <p>[-2, 7]</p>
        </td>
    </tr>
    </tbody>
</table>

<h3>Suma y resta</h3>
<p>Solo se pueden sumar o restar matrices de la misma dimensión. Se opera elemento por elemento (misma fila y misma columna).</p>
<p>Ejemplo:</p>
<p>[1, 4]</p>
<p>[2, 5]</p>
<p>+</p>
<p>[3, 1]</p>
<p>[-2, 0]</p>
<p>=</p>
<p>[1+3, 4+1]</p>
<p>[2+(-2), 5+0]</p>
<p>=</p>
<p>[4, 5]</p>
<p>[0, 5]</p>

<h3>Multiplicación escalar</h3>
<p>Consiste en multiplicar un número suelto (escalar) por cada elemento de la matriz.</p>
<p>Ejemplo:</p>
<p>3 *</p>
<p>[2, -1]</p>
<p>[4, 0]</p>
<p>=</p>
<p>[3(2), 3(-1)]</p>
<p>[3(4), 3(0)]</p>
<p>=</p>
<p>[6, -3]</p>
<p>[12, 0]</p>

<h3>Multiplicación matricial</h3>
<p>Para multiplicar A (de orden m x n) por B (de orden n x p), el número de columnas de A debe ser igual al número de filas de B. El resultado tendrá dimensión m x p.</p>
<p>Cada elemento del resultado se obtiene multiplicando fila de A por columna de B y sumando los productos.</p>
<p>Ejemplo:</p>
<p>[1, 2]</p>
<p>[3, 4]</p>
<p>*</p>
<p>[2, 0]</p>
<p>[1, 5]</p>
<p>=</p>
<p>[1(2)+2(1), 1(0)+2(5)]</p>
<p>[3(2)+4(1), 3(0)+4(5)]</p>
<p>=</p>
<p>[4, 10]</p>
<p>[10, 20]</p>

<h3>Transpuesta de una matriz</h3>
<p>La transpuesta de una matriz A, escrita como A<sup>T</sup>, se obtiene intercambiando sus filas por columnas (la fila 1 pasa a ser la columna 1, la fila 2 pasa a ser la columna 2, etc.). Si A es m x n, entonces A<sup>T</sup> es n x m.</p>
<p>Ejemplo: si A (2 x 3) es:</p>
<p>[1, 2, 3]</p>
<p>[4, 5, 6]</p>
<p>entonces A<sup>T</sup> (3 x 2) es:</p>
<p>[1, 4]</p>
<p>[2, 5]</p>
<p>[3, 6]</p>

<h3>Inversa de una matriz (2 x 2)</h3>
<p>La inversa de una matriz cuadrada A se denota como A<sup>-1</sup> y cumple que A · A<sup>-1</sup> = A<sup>-1</sup> * A = I.</p>
<p>Dada la matriz A:</p>
<p>[a, b]</p>
<p>[c, d]</p>
<ol>
    <li>Calcula el determinante: det(A) = ad - bc.</li>
    <li>Si det(A) = 0, la matriz no tiene inversa (es singular).</li>
    <li>Si det(A) &ne; 0, aplica la fórmula: A<sup>-1</sup> = (1 / (ad - bc)) * matriz adjunta:
        <p>[d, -b]</p>
        <p>[-c, a]</p>
    </li>
</ol>
<p>Ejemplo:</p>
<p>[3, 2]</p>
<p>[1, 4]</p>
<ul>
<li>Determinante: det(A) = (3)(4) - (2)(1) = 12 - 2 = 10 (distinto de 0, sí tiene inversa).</li>
<li>Intercambia a y d, y cambia de signo a b y c: A<sup>-1</sup> = (1/10) * resultado:
    <p>[4, -2]</p>
    <p>[-1, 3]</p>
    <p>=</p>
    <p>[0.4, -0.2]</p>
    <p>[-0.1, 0.3]</p>
</li>
</ul>

</section>`