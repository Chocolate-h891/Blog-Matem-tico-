contenidoEntrada = `
<section>
<h3>1. Sistemas de ecuaciones lineales</h3>
<p>Un sistema de ecuaciones lineales es un conjunto de dos o más ecuaciones donde las incógnitas (x, y, z...) están elevadas solo a la primera potencia y no se multiplican entre sí. Resolverlo significa encontrar los valores de las incógnitas que cumplen todas las ecuaciones al mismo tiempo.</p>
<p>Según sus soluciones, un sistema puede tener:</p>
<ul>
    <li><strong>Solución única:</strong> un solo punto o conjunto de valores que cumple todo.</li>
    <li><strong>Infinitas soluciones:</strong> las ecuaciones dicen lo mismo o se superponen; hay variables libres.</li>
    <li><strong>Sin solución:</strong> las ecuaciones se contradicen (por ejemplo, 0 = 5).</li>
</ul>

<h4>Ejemplo:</h4>
<p>Sistema:</p>
<p> x + y + z = 6</p>
<p> 2x + y - z = 1</p>
<p> x - y + 2z = 5</p>

<h3>2. Matriz expandida (o aumentada)</h3>
<p>La matriz expandida (o aumentada) es una forma cómoda de escribir un sistema de ecuaciones sin repetir las letras x, y, z: solo acomodas los coeficientes de las incógnitas a la izquierda y los resultados de la derecha separados por una línea vertical.</p>

<h4>Ejemplo</h4>
<p>Tomando el sistema anterior:</p>
<p> 1x + 1y + 1z = 6</p>
<p> 2x + 1y - 1z = 1</p>
<p> 1x - 1y + 2z = 5</p>
<p>Su matriz expandida es:</p>
<p>[1, 1, 1 | 6]</p>
<p>[2, 1, -1 | 1]</p>
<p>[1, -1, 2 | 5]</p>
<p>Cada fila representa una ecuación completa, y cada columna (antes de la barra) corresponde a una incógnita (x, y, z).</p>

<h3>3. Método de Gauss </h3>
<p>El método de Gauss consiste en usar operaciones entre filas (intercambiar filas, multiplicar una fila por un número distinto de cero, o sumar/restar múltiplos de una fila a otra) para hacer ceros debajo de la diagonal principal, dejando una matriz escalonada.</p>
<p>Luego se regresa la matriz a ecuaciones y se resuelve de abajo hacia arriba (sustitución hacia atrás).</p>

<h4>Ejemplo:</h4>
<p>Resolvamos la matriz expandida del ejemplo anterior:</p>
<p>[1, 1, 1 | 6]</p>
<p>[2, 1, -1 | 1]</p>
<p>[1, -1, 2 | 5]</p>
<ol>
    <li><strong>Hacer ceros debajo del primer 1 (columna 1):</strong>
    <ul>
        <li>A la Fila 2 le restamos 2 x Fila 1: (2, 1, -1 | 1) - (2, 2, 2 | 12) = (0, -1, -3 | -11)</li>
        <li>A la Fila 3 le restamos 1 x Fila 1: (1, -1, 2 | 5) - (1, 1, 1 | 6) = (0, -2, 1 | -1)</li>
        <li>Matriz resultante:</li>
    </ul>
    <p>[1, 1, 1 | 6]</p>
    <p>[0, -1, -3 | -11]</p>
    <p>[0, -2, 1 | -1]</p>
</li>
    <li><strong>Hacer cero debajo de la segunda posición (columna 2):</strong>
    <ul>
        <li>A la Fila 3 le restamos 2 x Fila 2: (0, -2, 1 | -1) - (0, -2, -6 | -22) = (0, 0, 7 | 21)</li>
        <li>Matriz resultante:</li>
    </ul>
    <p>[1, 1, 1 | 6]</p>
    <p>[0, -1, -3 | -11]</p>
    <p>[0, 0, 7 | 21]</p>
</li>
    <li><strong>Resolver de abajo hacia arriba:</strong>
    <ul>
        <li>De la Fila 3: 7z = 21 → z = 3</li>
        <li>De la Fila 2: -y - 3(3) = -11 → -y - 9 = -11 → -y = -2 → y = 2</li>
        <li>De la Fila 1: x + 2 + 3 = 6 → x = 1</li>
    </ul>
    </li>
</ol>

<h3>4. Método de Gauss-Jordan</h3>
<p>El método de Gauss-Jordan lleva el proceso de Gauss un paso más allá: no solo hace ceros debajo de la diagonal principal, sino también arriba de ella, y convierte cada pivote de la diagonal en 1 (forma escalonada reducida).</p>
<p>La gran ventaja es que lees la solución directamente en la última columna sin tener que despejar hacia atrás.</p>

<h4>Ejemplo:</h4>
<p>Partimos de la matriz escalonada que obtuvimos con Gauss:</p>
<p>[1, 1, 1 | 6]</p>
<p>[0, -1, -3 | -11]</p>
<p>[0, 0, 7 | 21]</p>
<ol>
    <li><strong>Hacer unos (1) en la diagonal:</strong>
    <ul>
        <li>Multiplicamos Fila 2 por -1: (0, 1, 3 | 11)</li>
        <li>Dividimos Fila 3 entre 7: (0, 0, 1 | 3)</li>
        <li>Matriz resultante:</li>
    </ul>
    <p>[1, 1, 1 | 6]</p>
    <p>[0, 1, 3 | 11]</p>
    <p>[0, 0, 1 | 3]</p>
    </li>
    <li><strong>Hacer ceros arriba de los unos (empezando de abajo hacia arriba):</strong>
    <ul>
        <li>Para quitar el 3 de la Fila 2: Fila 2 - 3 x Fila 3 → (0, 1, 3 | 11) - (0, 0, 3 | 9) = (0, 1, 0 | 2)</li>
        <li>Para quitar el 1 de la Fila 1 en la columna 3: Fila 1 - Fila 3 → (1, 1, 1 | 6) - (0, 0, 1 | 3) = (1, 1, 0 | 3)</li>
        <li>Matriz resultante:</li>
    </ul>
    <p>[1, 1, 0 | 3]</p>
    <p>[0, 1, 0 | 2]</p>
    <p>[0, 0, 1 | 3]</p>
    </li>
    <li><strong>Quitar el 1 que queda arriba en la columna 2:</strong>
    <ul>
        <li>Fila 1 - Fila 2 → (1, 1, 0 | 3) - (0, 1, 0 | 2) = (1, 0, 0 | 1)</li>
    </ul>
    </li>
</ol>
<p>Matriz final reducida:</p>
<p>[1, 0, 0 | 1]</p>
<p>[0, 1, 0 | 2]</p>
<p>[0, 0, 1 | 3]</p>
<p>Resultado: x = 1, y = 2, z = 3.</p>

</section>`