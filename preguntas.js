const preguntas = [
  // CONCEPTOS FUNDAMENTALES Y LENGUAJE ALGEBRAICO
  {
    pregunta: "¿Cuál es el resultado de la operación: -8 + 12 - ( -5 )?",
    opciones: ["-1", "9", "15", "4"],
    respuestaCorrecta: 1,
    retroalimentacion: "Al eliminar el paréntesis, el signo cambia: -8 + 12 + 5 = 4 + 5 = 9."
  },
  {
    pregunta: "¿Cómo se expresa en lenguaje algebraico: 'El triple de un número aumentado en 5'?",
    opciones: ["3(x + 5)", "x³ + 5", "3x + 5", "3x - 5"],
    respuestaCorrecta: 2,
    retroalimentacion: "El triple de un número es 3x, y 'aumentado' indica una suma de 5 unidades."
  },
  {
    pregunta: "¿Qué nombre recibe el número que multiplica a la variable en un término algebraico?",
    opciones: ["Exponente", "Literal", "Grado", "Coeficiente"],
    respuestaCorrecta: 3,
    retroalimentacion: "El coeficiente es el factor numérico que acompaña a las letras en un término."
  },
  {
    pregunta: "¿Cuál es el valor numérico de 2x² - 3x + 1 si x = 2?",
    opciones: ["3", "5", "7", "1"],
    respuestaCorrecta: 0,
    retroalimentacion: "Sustituyendo: 2(2)² - 3(2) + 1 = 2(4) - 6 + 1 = 8 - 6 + 1 = 3."
  },
  {
    pregunta: "¿Qué son los términos semejantes?",
    opciones: ["Los que tienen el mismo coeficiente", "Los que tienen las mismas variables con los mismos exponentes", "Los que tienen el mismo signo", "Los que dan cero al sumarse"],
    respuestaCorrecta: 1,
    retroalimentacion: "Para que sean semejantes, la parte literal (letras y exponentes) debe ser idéntica."
  },

  // OPERACIONES CON POLINOMIOS
  {
    pregunta: "Simplifica: 5x - 3y + 2x - 8y",
    opciones: ["7x - 11y", "7x + 5y", "-3x - 11y", "3x + 11y"],
    respuestaCorrecta: 0,
    retroalimentacion: "Agrupando términos: (5x + 2x) = 7x; (-3y - 8y) = -11y."
  },
  {
    pregunta: "¿Cuál es el resultado de (2x²)(3x³)?",
    opciones: ["5x⁵", "6x⁶", "6x⁵", "5x⁶"],
    respuestaCorrecta: 2,
    retroalimentacion: "Se multiplican los coeficientes (2*3=6) y se suman los exponentes (2+3=5)."
  },
  {
    pregunta: "Resuelve: (x + 3)(x + 2)",
    opciones: ["x² + 5x + 6", "x² + 6x + 5", "x² + 6", "2x + 5"],
    respuestaCorrecta: 0,
    retroalimentacion: "Aplicando distributiva: x*x + x*2 + 3*x + 3*2 = x² + 2x + 3x + 6 = x² + 5x + 6."
  },
  {
    pregunta: "¿Cuál es el resultado de dividir 12x⁴ entre 3x²?",
    opciones: ["4x⁶", "9x²", "4x²", "4x"],
    respuestaCorrecta: 2,
    retroalimentacion: "12/3 = 4. En la división, los exponentes se restan: 4 - 2 = 2."
  },
  {
    pregunta: "Si a un polinomio de grado 3 se le suma uno de grado 2, ¿de qué grado es el resultado?",
    opciones: ["Grado 5", "Grado 3", "Grado 2", "Grado 6"],
    respuestaCorrecta: 1,
    retroalimentacion: "En la suma, el grado del polinomio resultante es el del término con el mayor exponente."
  },

  // PRODUCTOS NOTABLES
  {
    pregunta: "¿Cómo se desarrolla un binomio al cuadrado (a + b)²?",
    opciones: ["a² + b²", "a² + ab + b²", "a² + 2ab + b²", "2a + 2b"],
    respuestaCorrecta: 2,
    retroalimentacion: "Es el cuadrado del primero, más el doble producto del primero por el segundo, más el cuadrado del segundo."
  },
  {
    pregunta: "¿Cuál es el resultado de (x - 5)(x + 5)?",
    opciones: ["x² - 10", "x² - 25", "x² + 25", "x² - 10x + 25"],
    respuestaCorrecta: 1,
    retroalimentacion: "Es un producto de binomios conjugados, lo que resulta en una diferencia de cuadrados."
  },
  {
    pregunta: "Desarrolla (2x + 3)²",
    opciones: ["4x² + 9", "4x² + 6x + 9", "4x² + 12x + 9", "2x² + 12x + 6"],
    respuestaCorrecta: 2,
    retroalimentacion: "(2x)² + 2(2x)(3) + (3)² = 4x² + 12x + 9."
  },
  {
    pregunta: "El resultado de (x + 4)(x - 7) es:",
    opciones: ["x² - 3x - 28", "x² + 3x - 28", "x² - 11x - 28", "x² - 28"],
    respuestaCorrecta: 0,
    retroalimentacion: "x² + (4-7)x + (4)(-7) = x² - 3x - 28."
  },
  {
    pregunta: "¿Qué nombre recibe el resultado de elevar un binomio al cubo?",
    opciones: ["Trinomio cuadrado perfecto", "Cubo perfecto de binomios", "Diferencia de cubos", "Polinomio de cuatro términos"],
    respuestaCorrecta: 1,
    retroalimentacion: "El desarrollo de (a+b)³ genera un polinomio de cuatro términos llamado cubo perfecto."
  },

  // FACTORIZACIÓN
  {
    pregunta: "Factoriza por término común: 5x² + 10x",
    opciones: ["5(x² + 2x)", "x(5x + 10)", "5x(x + 2)", "5x(x + 10)"],
    respuestaCorrecta: 2,
    retroalimentacion: "El máximo común divisor es 5x. Al dividir: 5x²/5x = x y 10x/5x = 2."
  },
  {
    pregunta: "¿Cuál es la factorización de x² - 16?",
    opciones: ["(x - 8)(x + 8)", "(x - 4)(x - 4)", "(x + 4)(x - 4)", "(x - 16)(x + 1)"],
    respuestaCorrecta: 2,
    retroalimentacion: "Es una diferencia de cuadrados: √x²=x, √16=4. Se escriben como binomios conjugados."
  },
  {
    pregunta: "Factoriza el trinomio x² + 7x + 10",
    opciones: ["(x + 7)(x + 10)", "(x + 5)(x + 2)", "(x - 5)(x - 2)", "(x + 10)(x - 3)"],
    respuestaCorrecta: 1,
    retroalimentacion: "Buscamos dos números que sumados den 7 y multiplicados den 10: 5 y 2."
  },
  {
    pregunta: "¿Cuál es la factorización de x² - 6x + 9?",
    opciones: ["(x - 3)(x + 3)", "(x + 3)²", "(x - 3)²", "(x - 9)(x + 1)"],
    respuestaCorrecta: 2,
    retroalimentacion: "Es un Trinomio Cuadrado Perfecto porque 2(x)(3) = 6x. Se escribe como (x-3)²."
  },
  {
    pregunta: "Al factorizar 3a + 3b + ax + bx por agrupación, se obtiene:",
    opciones: ["(a + b)(3 + x)", "(a + 3)(b + x)", "(a + x)(3 + b)", "3x(a + b)"],
    respuestaCorrecta: 0,
    retroalimentacion: "3(a+b) + x(a+b) = (a+b)(3+x)."
  },

  // ECUACIONES DE PRIMER GRADO
  {
    pregunta: "Resuelve la ecuación: 2x + 5 = 15",
    opciones: ["x = 10", "x = 5", "x = 20", "x = 7.5"],
    respuestaCorrecta: 1,
    retroalimentacion: "2x = 15 - 5 -> 2x = 10 -> x = 10/2 = 5."
  },
  {
    pregunta: "Halla el valor de x en: 3(x - 1) = 9",
    opciones: ["x = 3", "x = 2", "x = 4", "x = 10"],
    respuestaCorrecta: 2,
    retroalimentacion: "3x - 3 = 9 -> 3x = 12 -> x = 4."
  },
  {
    pregunta: "Resuelve: 5x - 2 = 3x + 8",
    opciones: ["x = 5", "x = 3", "x = 10", "x = 2"],
    respuestaCorrecta: 0,
    retroalimentacion: "5x - 3x = 8 + 2 -> 2x = 10 -> x = 5."
  },
  {
    pregunta: "¿Qué es una identidad en álgebra?",
    opciones: ["Una ecuación sin solución", "Una igualdad que se cumple para cualquier valor de la variable", "Una ecuación de segundo grado", "Una operación con logaritmos"],
    respuestaCorrecta: 1,
    retroalimentacion: "A diferencia de una ecuación común, una identidad siempre es verdadera (ej. 2x = x + x)."
  },
  {
    pregunta: "Si x/4 = 7, ¿cuánto vale x?",
    opciones: ["x = 1.75", "x = 11", "x = 28", "x = 3"],
    respuestaCorrecta: 2,
    retroalimentacion: "El 4 que divide pasa multiplicando: 7 * 4 = 28."
  },

  // SISTEMAS DE ECUACIONES
  {
    pregunta: "¿En qué consiste el método de sustitución?",
    opciones: ["Sumar las dos ecuaciones", "Despejar una incógnita en una ecuación y reemplazarla en la otra", "Graficar las dos rectas", "Multiplicar las ecuaciones por -1"],
    respuestaCorrecta: 1,
    retroalimentacion: "Se aísla una variable para insertarla en la otra expresión y reducir las incógnitas."
  },
  {
    pregunta: "Resuelve el sistema: x + y = 10 ; x - y = 2",
    opciones: ["x=5, y=5", "x=6, y=4", "x=7, y=3", "x=8, y=2"],
    respuestaCorrecta: 1,
    retroalimentacion: "Sumando las ecuaciones: 2x = 12 -> x=6. Entonces 6 + y = 10 -> y=4."
  },
  {
    pregunta: "En un sistema de ecuaciones, si las rectas son paralelas, ¿cuántas soluciones hay?",
    opciones: ["Una solución", "Infinitas soluciones", "Ninguna solución", "Dos soluciones"],
    respuestaCorrecta: 2,
    retroalimentacion: "Las rectas paralelas nunca se cruzan, por lo tanto no hay un punto común (solución)."
  },
  {
    pregunta: "¿Qué indica un sistema de ecuaciones con infinitas soluciones?",
    opciones: ["Las rectas son la misma", "Las rectas se cortan en el origen", "Las rectas son perpendiculares", "Una de las variables es cero"],
    respuestaCorrecta: 0,
    retroalimentacion: "Se llaman ecuaciones dependientes; gráficamente una recta está encima de la otra."
  },
  {
    pregunta: "Si 2x + y = 5, ¿cuál es el valor de y si x = 1?",
    opciones: ["y = 4", "y = 7", "y = 3", "y = 2"],
    respuestaCorrecta: 2,
    retroalimentacion: "2(1) + y = 5 -> 2 + y = 5 -> y = 3."
  },

  // ECUACIONES DE SEGUNDO GRADO
  {
    pregunta: "¿Cuál es la forma general de una ecuación de segundo grado?",
    opciones: ["ax + b = 0", "ax² + bx + c = 0", "ax³ + bx² + c = 0", "a + b = c²"],
    respuestaCorrecta: 1,
    retroalimentacion: "Esa es la forma estándar donde 'a' no puede ser cero."
  },
  {
    pregunta: "¿Cómo se llama el término (b² - 4ac) en la fórmula general?",
    opciones: ["Radical", "Binomio", "Discriminante", "Exponente"],
    respuestaCorrecta: 2,
    retroalimentacion: "El discriminante determina la naturaleza de las raíces (reales, imaginarias o únicas)."
  },
  {
    pregunta: "Si el discriminante es negativo (D < 0), las raíces son:",
    opciones: ["Reales e iguales", "Reales y diferentes", "No tiene raíces reales (son imaginarias)", "Cero"],
    respuestaCorrecta: 2,
    retroalimentacion: "No se puede extraer raíz cuadrada real de un número negativo."
  },
  {
    pregunta: "Resuelve x² - 9 = 0",
    opciones: ["x = 3", "x = 9", "x = ±3", "No tiene solución"],
    respuestaCorrecta: 2,
    retroalimentacion: "x² = 9 -> x = ±√9 -> x = 3 y x = -3."
  },
  {
    pregunta: "En la ecuación x² - 5x + 6 = 0, las raíces son:",
    opciones: ["x=2, x=3", "x=-2, x=-3", "x=5, x=6", "x=1, x=6"],
    respuestaCorrecta: 0,
    retroalimentacion: "Factorizando (x-2)(x-3)=0, por lo tanto x=2 y x=3."
  },

  // POTENCIACIÓN Y RADICACIÓN
  {
    pregunta: "¿A qué es igual cualquier número (distinto de cero) elevado a la potencia cero?",
    opciones: ["0", "El mismo número", "1", "Infinito"],
    respuestaCorrecta: 2,
    retroalimentacion: "Por ley de exponentes, a⁰ = 1 siempre que a ≠ 0."
  },
  {
    pregunta: "Simplifica (x³)²",
    opciones: ["x⁵", "x⁶", "x⁹", "2x³"],
    respuestaCorrecta: 1,
    retroalimentacion: "Potencia de una potencia: los exponentes se multiplican (3 * 2 = 6)."
  },
  {
    pregunta: "¿Qué significa un exponente fraccionario como x^(1/2)?",
    opciones: ["x dividido entre 2", "El cuadrado de x", "La raíz cuadrada de x", "x menos un medio"],
    respuestaCorrecta: 2,
    retroalimentacion: "El denominador de un exponente fraccionario indica el índice de la raíz."
  },
  {
    pregunta: "Calcula el valor de 2⁻³",
    opciones: ["-8", "1/8", "1/6", "-6"],
    respuestaCorrecta: 1,
    retroalimentacion: "Un exponente negativo indica un recíproco: 1 / 2³ = 1/8."
  },
  {
    pregunta: "Simplifica la expresión: √32",
    opciones: ["16√2", "4√2", "2√4", "8"],
    respuestaCorrecta: 1,
    retroalimentacion: "√32 = √(16 * 2) = √16 * √2 = 4√2."
  },

  // DESIGUALDADES (INECUACIONES)
  {
    pregunta: "Si multiplicas o divides una desigualdad por un número negativo, ¿qué pasa con el signo?",
    opciones: ["Se mantiene igual", "Se elimina", "Se invierte", "Se vuelve positivo"],
    respuestaCorrecta: 2,
    retroalimentacion: "Es una regla fundamental: si multiplicas por negativo, '>' se convierte en '<'."
  },
  {
    pregunta: "Resuelve: 2x > 10",
    opciones: ["x < 5", "x > 5", "x > 20", "x = 5"],
    respuestaCorrecta: 1,
    retroalimentacion: "x > 10 / 2 -> x > 5."
  },
  {
    pregunta: "¿Cuál es el intervalo de x en: -3x ≤ 9?",
    opciones: ["x ≤ -3", "x ≥ 3", "x ≥ -3", "x ≤ 3"],
    respuestaCorrecta: 2,
    retroalimentacion: "Dividimos entre -3 e invertimos el signo: x ≥ 9 / -3 -> x ≥ -3."
  },
  {
    pregunta: "¿Qué representa un círculo abierto en la gráfica de una desigualdad?",
    opciones: ["Que el valor está incluido (≤ o ≥)", "Que el valor NO está incluido (< o >)", "Que la solución es cero", "Que no hay solución"],
    respuestaCorrecta: 1,
    retroalimentacion: "El círculo vacío indica exclusión del límite (mayor o menor estricto)."
  },
  {
    pregunta: "Resuelve la inecuación: x + 4 < 7",
    opciones: ["x < 11", "x > 3", "x < 3", "x = 3"],
    respuestaCorrecta: 2,
    retroalimentacion: "x < 7 - 4 -> x < 3."
  },

  // LOGARITMOS
  {
    pregunta: "¿Cuál es el valor de log₁₀(100)?",
    opciones: ["1", "10", "2", "0"],
    respuestaCorrecta: 2,
    retroalimentacion: "El logaritmo es el exponente al que se eleva la base: 10² = 100."
  },
  {
    pregunta: "La expresión log(A) + log(B) es igual a:",
    opciones: ["log(A + B)", "log(A * B)", "log(A / B)", "log(A) * log(B)"],
    respuestaCorrecta: 1,
    retroalimentacion: "Propiedad de los logaritmos: la suma de logaritmos es el logaritmo del producto."
  },
  {
    pregunta: "¿Qué base utiliza el logaritmo natural (ln)?",
    opciones: ["Base 10", "Base 2", "Base e (aprox. 2.718)", "Base 100"],
    respuestaCorrecta: 2,
    retroalimentacion: "El logaritmo natural tiene como base el número de Euler 'e'."
  },
  {
    pregunta: "Calcula log₂(8)",
    opciones: ["4", "3", "16", "2"],
    respuestaCorrecta: 1,
    retroalimentacion: "2³ = 8, por lo tanto el logaritmo en base 2 de 8 es 3."
  },
  {
    pregunta: "Si log(x) = 3, ¿cuánto vale x?",
    opciones: ["30", "100", "1000", "3"],
    respuestaCorrecta: 2,
    retroalimentacion: "Asumiendo base 10: 10³ = 1000."
  },

  // FUNCIONES Y GRÁFICAS
  {
    pregunta: "¿Qué es una función en matemáticas?",
    opciones: ["Una suma de variables", "Una relación donde a cada elemento de X le corresponde exactamente uno de Y", "Cualquier ecuación con una x", "Una línea recta"],
    respuestaCorrecta: 1,
    retroalimentacion: "La definición clave es la correspondencia única para cada valor del dominio."
  },
  {
    pregunta: "En la función y = mx + b, ¿qué representa 'm'?",
    opciones: ["La intersección con el eje Y", "La pendiente de la recta", "El dominio", "La variable dependiente"],
    respuestaCorrecta: 1,
    retroalimentacion: "m es la pendiente, que indica la inclinación de la recta."
  },
  {
    pregunta: "¿Qué forma tiene la gráfica de una función de segundo grado (cuadrática)?",
    opciones: ["Una línea recta", "Un círculo", "Una parábola", "Una hipérbola"],
    respuestaCorrecta: 2,
    retroalimentacion: "Las funciones tipo ax² + bx + c siempre grafican una parábola."
  },
  {
    pregunta: "Si en y = mx + b, m es positiva, la recta es:",
    opciones: ["Horizontal", "Descendente", "Ascendente", "Vertical"],
    respuestaCorrecta: 2,
    retroalimentacion: "Una pendiente positiva significa que al aumentar x, también aumenta y."
  },
  {
    pregunta: "¿Cuál es el punto de intersección con el eje Y de la función f(x) = 3x + 4?",
    opciones: ["(3, 0)", "(0, 4)", "(4, 0)", "(0, 3)"],
    respuestaCorrecta: 1,
    retroalimentacion: "Cuando x=0, f(0)=3(0)+4=4. El punto es (0, 4)."
  },
  {
    pregunta: "¿Hacia dónde abre la parábola y = -2x² + 5x?",
    opciones: ["Hacia arriba", "Hacia abajo", "Hacia la derecha", "Hacia la izquierda"],
    respuestaCorrecta: 1,
    retroalimentacion: "Si el coeficiente de x² es negativo, la parábola abre hacia abajo."
  },
  {
    pregunta: "¿Cuál es el dominio de una función lineal?",
    opciones: ["Solo números positivos", "Solo números enteros", "Todos los números reales", "Números del 1 al 100"],
    respuestaCorrecta: 2,
    retroalimentacion: "En una línea recta, x puede tomar cualquier valor real."
  },
  {
    pregunta: "¿Qué nombre recibe el eje horizontal en el plano cartesiano?",
    opciones: ["Eje de las ordenadas", "Eje de las abscisas", "Origen", "Cuadrante"],
    respuestaCorrecta: 1,
    retroalimentacion: "El eje X es el de las abscisas, mientras que el eje Y es el de las ordenadas."
  },
  {
    pregunta: "¿Cómo se llama el punto (0,0) en el plano cartesiano?",
    opciones: ["Vértice", "Centro", "Origen", "Intersección"],
    respuestaCorrecta: 2,
    retroalimentacion: "El punto donde se cruzan los ejes X y Y se denomina origen."
  },
  {
    pregunta: "Si una función es f(x) = x², ¿cuál es el valor de f(-3)?",
    opciones: ["-9", "6", "9", "-6"],
    respuestaCorrecta: 2,
    retroalimentacion: "(-3)² = (-3) * (-3) = 9. Todo número al cuadrado es positivo."
  },

  // AVANZADAS / REPASO
  {
    pregunta: "Simplifica la fracción algebraica (x² - y²) / (x - y)",
    opciones: ["x - y", "x + y", "xy", "2x"],
    respuestaCorrecta: 1,
    retroalimentacion: "Factorizando el numerador: (x-y)(x+y). Al cancelar (x-y) queda (x+y)."
  },
  {
    pregunta: "¿Cuál es la solución de √(x + 1) = 4?",
    opciones: ["x = 3", "x = 15", "x = 5", "x = 17"],
    respuestaCorrecta: 1,
    retroalimentacion: "Elevando al cuadrado: x + 1 = 16 -> x = 15."
  },
  {
    pregunta: "¿Qué valor de x hace que la expresión 5 / (x - 2) no esté definida?",
    opciones: ["x = 0", "x = -2", "x = 2", "x = 5"],
    respuestaCorrecta: 2,
    retroalimentacion: "La división entre cero no existe. Si x=2, el denominador es cero."
  },
  {
    pregunta: "En la ecuación 2x + 3y = 12, si y = 0, ¿cuánto vale x?",
    opciones: ["x = 4", "x = 6", "x = 12", "x = 3"],
    respuestaCorrecta: 1,
    retroalimentacion: "2x + 3(0) = 12 -> 2x = 12 -> x = 6."
  },
  {
    pregunta: "¿Cuál es el grado del polinomio 4x³y² - 2x⁵ + 7?",
    opciones: ["Grado 3", "Grado 2", "Grado 5", "Grado 7"],
    respuestaCorrecta: 2,
    retroalimentacion: "El grado es el mayor exponente de la variable (en este caso 5)."
  },
  {
    pregunta: "Resuelve para x: |x| = 5",
    opciones: ["Solo 5", "Solo -5", "5 y -5", "0"],
    respuestaCorrecta: 2,
    retroalimentacion: "El valor absoluto representa la distancia al origen, por lo que admite tanto el positivo como el negativo."
  },
  {
    pregunta: "¿Qué tipo de recta es y = 5?",
    opciones: ["Vertical", "Horizontal", "Diagonal", "No es una recta"],
    respuestaCorrecta: 1,
    retroalimentacion: "Es una función constante, por lo tanto su gráfica es una línea horizontal."
  },
  {
    pregunta: "¿Cuál es el valor de x en 2^(x) = 16?",
    opciones: ["2", "3", "4", "8"],
    respuestaCorrecta: 2,
    retroalimentacion: "2 * 2 * 2 * 2 = 16. Por lo tanto x = 4."
  },
  {
    pregunta: "Si f(x) = 2x + 1 y g(x) = 3, ¿cuánto es f(g(x))?",
    opciones: ["7", "6x + 1", "3", "2x + 4"],
    respuestaCorrecta: 0,
    retroalimentacion: "Sustituyendo g(x) en f: f(3) = 2(3) + 1 = 7."
  },
  {
    pregunta: "¿Cuál es el resultado de (a - b)²?",
    opciones: ["a² - b²", "a² - 2ab + b²", "a² + 2ab + b²", "a² - 2ab - b²"],
    respuestaCorrecta: 1,
    retroalimentacion: "Cuadrado del primero, menos el doble del primero por el segundo, más cuadrado del segundo."
  }
];