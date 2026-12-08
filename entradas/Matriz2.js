contenidoEntrada = `
<section>
<p>El determinante de una matriz cuadrada A es un número (escalar) asociado a ella, que suele escribirse como det(A) o |A|.</p>
<p>En términos sencillos, resume información clave de la matriz:</p>
<ul>
    <li>Si det(A) &ne; 0, la matriz es invertible y un sistema lineal asociado tiene solución única.</li>
    <li>Si det(A) = 0, las filas o columnas dependen entre sí (hay "información redundante" o aplastamiento dimensional) y no tiene inversa.</li>
</ul>

<h3>Determinante de una matriz 2 x 2</h3>
<p>Dada la matriz A:</p>
<p>[a, b]</p>
<p>[c, d]</p>
<p>Su determinante es el producto de la diagonal principal menos el producto de la diagonal secundaria:</p>
<p>det(A) = ad - bc</p>

<h4>Ejemplo:</h4>
<p>El determinante de A:</p>
<p>[5, 2]</p>
<p>[3, 4]</p>
<ol>
    <li>Multiplicamos la diagonal principal (5 x 4 = 20).</li>
    <li>Multiplicamos la diagonal secundaria (2 x 3 = 6).</li>
    <li>Restamos ambos resultados: det(A) = (5)(4) - (2)(3) = 20 - 6 = 14.</li>
</ol>


<h3>Determinante de 3 x 3 (Regla de Sarrus)</h3>
<p>La regla de Sarrus (en su versión por filas) es un atajo visual exclusivo para matrices de 3 x 3. Consiste en repetir las dos primeras filas debajo de la matriz para formar tres diagonales que suman (bajan de izquierda a derecha) y tres diagonales que restan (suben de izquierda a derecha).</p>
<p>Como aquí hay 9 números, una sola cruz no alcanza. El truco de Sarrus es copiar las dos primeras filas debajo de la matriz para que se formen 3 líneas completas que bajan y 3 que suben:</p>
<p>[1, 2, 3]</p>
<p>[0, 1, 4]</p>
<p>[2, 1, 0]</p>
<p>----------</p>
<p>[1, 2, 3]</p>
<p>[0, 1, 4]</p>
<ol>
    <li><strong>Las 3 lineas que bajan:</strong>
    <ul>
        <li>Primera bajada: 1 x 1 x 0 = 0</li>
        <li>Segunda bajada: 0 x 1 x 3 = 0</li>
        <li>Tercera bajada: 2 x 2 x 4 = 16</li>
        <li>Total que baja: 0 + 0 + 16 = <strong>16</strong></li>
    </ul>
    </li>
    <li><strong>Las 3 lineas de subidas:</strong>
    <ul>
        <li>Primera subida: 2 x 1 x 3 = 6</li>
        <li>Segunda subida: 1 x 1 x 4 = 4</li>
        <li>Tercera subida: 0 x 2 x 0 = 0</li>
        <li>Total que sube: 6 + 4 + 0 = <strong>10</strong></li>
    </ul>
    </li>
    <li><strong>Resultado final:</strong> Lo que baja - Lo que sube = 16 - 10 = <strong>6</strong></li>
</ol>

<h3>Cofactores</h3>
<p>Sarrus solo sirve para 3 x 3. Para matrices más grandes (4 x 4 o como método alternativo para 3 x 3) usamos la expansión por cofactores:</p>
<ul>
    <li>Menor M<sub>ij</sub>: es el determinante de la submatriz que queda al eliminar la fila i y la columna j.</li>
    <li>Cofactor C<sub>ij</sub>: es el menor con un signo alternado según su posición: C<sub>ij</sub> = (-1)^(i+j) · det(M<sub>ij</sub>).</li>
</ul>

<p>Los signos de (-1)^(i+j) forman un tablero alternado empezando con + en la esquina superior izquierda:</p>
<p>[+, -, +, ...]</p>
<p>[-, +, -, ...]</p>
<p>[+, -, +, ...]</p>
<p>Para calcular det(A) de una matriz n x n, eliges cualquier fila o columna y sumas cada elemento multiplicado por su cofactor. Para resolver una matriz de 4 x 4 por cofactores, el secreto es elegir la fila o columna que tenga más ceros, ya que cada cero nos ahorra calcular matrices.</p>

<h4>Ejemplo resuelto: Matriz 4 x 4</h4>
<p>Calcula el determinante de D:</p>
<p>[2, 1, 3, 4]</p>
<p>[0, 3, 0, 0]</p>
<p>[1, 2, 5, 1]</p>
<p>[2, 0, 1, 3]</p>
<ol>
    <li><strong>Paso 1: Elegir la mejor fila o columna.</strong> Mira la fila 2: tiene tres ceros (0, 3, 0, 0). Solo tendremos que trabajar con el número 3.</li>
    <li><strong>Paso 2: Revisar el tablero de signos (4 x 4).</strong> Los signos se alternan como tablero de ajedrez empezando con + en la esquina superior izquierda:
    <p>[+, -, +, -]</p>
    <p>[-, +, -, +]</p>
    <p>[+, -, +, -]</p>
    <p>[-, +, -, +]</p>
    La fila 2 tiene los signos (-, +, -, +). Como el 3 está en la segunda posición, le toca signo +.</li>
    <li><strong>Paso 3: Tapar fila y columna para sacar la caja de 3 x 3.</strong> Como los otros tres números de la fila 2 son ceros (0 x cualquier cosa = 0), solo calculamos el término del +3. Tapamos la fila 2 y la columna 2, y nos sobra det(D) = +3 · det de:
    <p>[2, 3, 4]</p>
    <p>[1, 5, 1]</p>
    <p>[2, 1, 3]</p>
    </li>
    <li><strong>Paso 4:Copiamos la fila 1 (2, 3, 4) y la fila 2 (1, 5, 1) justo debajo de la matriz:</strong></p>
    <p>[2, 3, 4]</p>
    <p>[1, 5, 1]</p>
    <p>[2, 1, 3]</p>
    <p>----------</p>
    <p>[2, 3, 4]</p>
    <p>[1, 5, 1]</p>
    <li><strong>Diagonales que bajan de izquierda a derecha — se suman:</strong>
    <ul>
        <li>Primera diagonal: 2 x 5 x 3 = 30</li>
        <li>Segunda diagonal: 1 x 1 x 4 = 4</li>
        <li>Tercera diagonal: 2 x 3 x 1 = 6</li>
        <li>Total que baja: 30 + 4 + 6 = <strong>40</strong></li>
    </ul>
    </li>
    <li><strong>Diagonales que suben de izquierda a derecha — se restan:</strong>
    <ul>
        <li>Primera diagonal: 2 x 5 x 4 = 40</li>
        <li>Segunda diagonal: 2 x 1 x 1 = 2</li>
        <li>Tercera diagonal: 1 x 3 x 3 = 9</li>
        <li>Total que sube: 40 + 2 + 9 = <strong>51</strong></li>
    </ul>
    </li>
    <li><strong>Restamos ambos totales:</strong> 40 - 51 = <strong>-11</strong></li>
</ol>
<p><strong>Paso 5: Multiplicar por el "jefe" (+3)</strong></p>
<p>El resultado de la caja sigue siendo exactamente el mismo (<strong>-11</strong>), así que al multiplicarlo por el +3 de la fila 2 obtenemos:</p>
<p>det(D) = (+3) * (-11) = <strong>-33</strong></p>
<p><strong>¿Qué pasa si la matriz 4 x 4 no tiene tantos ceros?</strong> El proceso es exactamente igual, solo que en el Paso 3 en vez de quedarte 1 caja de 3 x 3, te quedarán 2, 3 o 4 cajas de 3 x 3; resuelves cada una por separado y al final sumas o restas sus resultados según el signo de su "jefe".</p>
</section>`