import type { CurriculumModule } from '../types/curriculum';

export const MODULES: CurriculumModule[] = [
  {
    id: 'mod-1',
    number: 1,
    title: 'Variables, tipos y operadores',
    summary: 'Domina tipos primitivos, conversiones explícitas, precedencia aritmética y lógica booleana.',
    status: 'available',
    exercises: [
      {
        id: 'mod1-predict',
        section: 'basic',
        moduleId: 'mod-1',
        code: '1.1',
        title: 'División real, entera y módulo',
        kind: 'predict',
        kindLabel: 'Predice la salida',
        difficulty: 'Inicial',
        conceptTitle: 'Operadores /, // y % en Python',
        microExplanation:
          'En Python 3, la división normal (/) siempre devuelve un número decimal (float), incluso cuando la división es exacta. La división entera (//) descarta la parte decimal y devuelve el cociente entero, mientras que el operador módulo (%) entrega el residuo.',
        statement:
          'Analiza mentalmente el código del editor y escribe abajo la salida exacta que imprimirá en consola (carácter por carácter, respetando decimales y separadores). Luego pulsa «Evaluar Tests» para verificar tu predicción ejecutando Python real.',
        rules: [
          'Evalúa primero la multiplicación y después cada operador de división por separado.',
          'Recuerda que 76 / 4 en Python 3 produce un float, no un entero.',
          'No modifiques el código base antes de validar tu predicción; puedes usar «Ejecutar» después para experimentar.',
        ],
        starterCode: `precio_unitario = 19
unidades = 4
subtotal = precio_unitario * unidades

cuotas_exactas = subtotal // 3
sobrante = subtotal % 3
promedio_por_unidad = subtotal / 4

print(f"{cuotas_exactas}|{sobrante}|{promedio_por_unidad}")`,
        expectedStdout: '25|1|19.0',
        tests: [
          {
            id: 'mod1-predict-t1',
            name: 'Salida exacta completa',
            description: 'Tu predicción coincide exactamente con la salida estándar de Python.',
            actualExpr: '__prediction__.strip()',
            expectedExpr: '__actual_stdout__.strip()',
          },
          {
            id: 'mod1-predict-t2',
            name: 'Cociente entero y residuo (// y %)',
            description: 'Las dos primeras secciones reflejan 76 // 3 y 76 % 3.',
            actualExpr: '"|".join(__prediction__.strip().split("|")[:2])',
            expectedExpr: '"|".join(__actual_stdout__.strip().split("|")[:2])',
          },
          {
            id: 'mod1-predict-t3',
            name: 'Tipo float en división normal (/)',
            description: 'La tercera sección incluye el decimal .0 propio del operador /.',
            actualExpr: '__prediction__.strip().split("|")[-1] if "|" in __prediction__ else ""',
            expectedExpr: '__actual_stdout__.strip().split("|")[-1]',
          },
        ],
      },
      {
        id: 'mod1-debug',
        section: 'basic',
        moduleId: 'mod-1',
        code: '1.2',
        title: 'Factura con descuento e IVA',
        kind: 'debug',
        kindLabel: 'Caza el bug',
        difficulty: 'Básico',
        conceptTitle: 'Conversión de tipos y precedencia aritmética',
        microExplanation:
          'Multiplicar una cadena por un entero repite el texto en vez de operar matemáticamente, y restar un float a un texto dispara un TypeError. Además, la multiplicación (*) tiene mayor precedencia que la resta (-), por lo que agrupar con paréntesis es esencial al aplicar porcentajes.',
        statement:
          'La función calcular_total_factura(precio_texto, cantidad, descuento_pct) debe convertir precio_texto a número, calcular el subtotal, aplicar el porcentaje de descuento y sumar 16% de IVA al resultado. El código actual tiene dos errores: ejecútalo, inspecciona el error real de Python y corrígelo.',
        rules: [
          'precio_texto siempre llega como str numérico válido (por ejemplo "100.0" o "49.5").',
          'Primero se aplica el descuento al subtotal y sobre ese valor se calcula el 16% de IVA (* 1.16).',
          'Devuelve un float redondeado a 2 decimales con round(..., 2).',
        ],
        starterCode: `def calcular_total_factura(precio_texto, cantidad, descuento_pct):
    subtotal = precio_texto * cantidad
    con_descuento = subtotal * 1 - descuento_pct / 100
    total_con_iva = con_descuento * 1.16
    return round(total_con_iva, 2)


print(calcular_total_factura("100.0", 2, 10))`,
        tests: [
          {
            id: 'mod1-debug-t1',
            name: 'Descuento estándar del 10% + IVA',
            description: 'calcular_total_factura("100.0", 2, 10) debe devolver 208.8.',
            actualExpr: 'calcular_total_factura("100.0", 2, 10)',
            expectedExpr: '208.8',
          },
          {
            id: 'mod1-debug-t2',
            name: 'Precio decimal sin descuento',
            description: 'calcular_total_factura("49.5", 3, 0) debe devolver 172.26.',
            actualExpr: 'calcular_total_factura("49.5", 3, 0)',
            expectedExpr: '172.26',
          },
          {
            id: 'mod1-debug-t3',
            name: 'Precio entero en texto con 25% de descuento',
            description: 'calcular_total_factura("120", 1, 25) debe devolver 104.4.',
            actualExpr: 'calcular_total_factura("120", 1, 25)',
            expectedExpr: '104.4',
          },
        ],
      },
      {
        id: 'mod1-complete',
        section: 'basic',
        moduleId: 'mod-1',
        code: '1.3',
        title: 'Reglas de costo de envío',
        kind: 'complete',
        kindLabel: 'Completa la lógica',
        difficulty: 'Básico',
        conceptTitle: 'Operadores lógicos (and, or) y límites exactos',
        microExplanation:
          'Los operadores lógicos permiten combinar reglas de negocio en expresiones legibles. Ten cuidado con la prioridad de and sobre or y verifica siempre si los límites son inclusivos (<=, >=) o estrictos (<, >).',
        statement:
          'Completa los bloques TODO dentro de calcular_envio(subtotal, es_vip, peso_kg) para calcular el costo de envío según la política comercial vigente.',
        rules: [
          'El envío es gratis (0.0) si (es_vip y peso_kg <= 10) O si (subtotal >= 100 y peso_kg <= 5).',
          'Si no califica para envío gratis, se cobra una tarifa base de 8.5.',
          'Si peso_kg > 5, se suma un recargo de 2.0 por cada kilogramo adicional por encima de 5 kg.',
          'Retorna siempre un float redondeado a 2 decimales.',
        ],
        starterCode: `def calcular_envio(subtotal, es_vip, peso_kg):
    tarifa_base = 8.5

    # TODO 1: Evalúa si el pedido califica para envío gratuito
    es_gratis = False

    if es_gratis:
        return 0.0

    # TODO 2: Calcula el recargo por kilos extra sobre 5 kg
    recargo = 0.0

    return round(tarifa_base + recargo, 2)


print(calcular_envio(60, True, 10))
print(calcular_envio(40, False, 7.5))`,
        tests: [
          {
            id: 'mod1-complete-t1',
            name: 'VIP en límite exacto de 10 kg',
            description: 'calcular_envio(60, True, 10) debe ser gratuito (0.0).',
            actualExpr: 'calcular_envio(60, True, 10)',
            expectedExpr: '0.0',
          },
          {
            id: 'mod1-complete-t2',
            name: 'Compra de 100 USD en límite de 5 kg',
            description: 'calcular_envio(100, False, 5) debe ser gratuito (0.0).',
            actualExpr: 'calcular_envio(100, False, 5)',
            expectedExpr: '0.0',
          },
          {
            id: 'mod1-complete-t3',
            name: 'Envío estándar con sobrepeso decimal',
            description: 'calcular_envio(40, False, 7.5) debe devolver 13.5.',
            actualExpr: 'calcular_envio(40, False, 7.5)',
            expectedExpr: '13.5',
          },
          {
            id: 'mod1-complete-t4',
            name: 'VIP que excede el tope de 10 kg',
            description: 'calcular_envio(200, True, 12) paga base + 7 kg extra = 22.5.',
            actualExpr: 'calcular_envio(200, True, 12)',
            expectedExpr: '22.5',
          },
        ],
      },
      {
        id: 'mod1-scratch',
        section: 'basic',
        moduleId: 'mod-1',
        code: '1.4',
        title: 'Conversor de segundos a reloj digital',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Intermedio',
        conceptTitle: 'Descomposición aritmética y formato de cadenas',
        microExplanation:
          'Con // y % puedes descomponer cualquier magnitud acumulada en unidades jerárquicas (horas, minutos y segundos). Las f-strings con especificador :02d rellenan con ceros a la izquierda sin truncar números de 3 o más dígitos.',
        statement:
          'Escribe desde cero una función llamada desglosar_segundos(total_segundos) que reciba un número entero de segundos y devuelva una cadena con el formato exacto "HH:MM:SS".',
        rules: [
          'Si total_segundos es menor o igual a 0, devuelve "00:00:00".',
          'Cada componente debe mostrarse con al menos dos dígitos (ej. 5 -> "05").',
          'Si las horas superan 99, conserva todos sus dígitos sin truncar (ej. 360059 -> "100:00:59").',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: desglosar_segundos(total_segundos)

`,
        tests: [
          {
            id: 'mod1-scratch-t1',
            name: 'Tiempo estándar (1 hora, 1 minuto, 1 segundo)',
            description: 'desglosar_segundos(3661) debe devolver "01:01:01".',
            actualExpr: 'desglosar_segundos(3661)',
            expectedExpr: '"01:01:01"',
          },
          {
            id: 'mod1-scratch-t2',
            name: 'Caso borde negativo o cero',
            description: 'desglosar_segundos(-45) debe devolver "00:00:00".',
            actualExpr: 'desglosar_segundos(-45)',
            expectedExpr: '"00:00:00"',
          },
          {
            id: 'mod1-scratch-t3',
            name: 'Más de 99 horas sin truncar',
            description: 'desglosar_segundos(360059) debe devolver "100:00:59".',
            actualExpr: 'desglosar_segundos(360059)',
            expectedExpr: '"100:00:59"',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-2',
    number: 2,
    title: 'Strings',
    summary: 'Domina f-strings, slicing con índices negativos y pasos, y métodos clave (.strip(), .split(), .lower(), .upper(), .replace()).',
    status: 'available',
    exercises: [
      {
        id: 'mod2-predict',
        section: 'basic',
        moduleId: 'mod-2',
        code: '2.1',
        title: 'Slicing negativo, pasos y mayúsculas',
        kind: 'predict',
        kindLabel: 'Predice la salida',
        difficulty: 'Inicial',
        conceptTitle: 'Slicing [inicio:fin:paso], índices negativos y .upper()/.lower()',
        microExplanation:
          'El slicing extrae subcadenas con texto[inicio:fin:paso] (el índice fin es exclusivo). Los índices negativos cuentan desde el final (-1 es el último carácter) y el paso -1 invierte la cadena. Métodos como .upper() y .lower() transforman el texto sin alterar el original.',
        statement:
          'Analiza mentalmente el código del editor y escribe abajo la salida exacta que imprimirá en consola (respetando mayúsculas, minúsculas y guiones). Luego pulsa «Evaluar Tests» para verificar tu predicción con Python real.',
        rules: [
          'Recuerda que los índices inician en 0 y el límite superior del slicing no se incluye.',
          'codigo[-4:] toma los últimos 4 caracteres y [::-1] los invierte.',
          'En codigo[2:7:2], avanza de 2 en 2 desde el índice 2 hasta antes del 7.',
        ],
        starterCode: `codigo = "PyCraft-2026"
prefijo = codigo[:2].upper()
anio_invertido = codigo[-4:][::-1]
salto = codigo[2:7:2].lower()

print(f"{prefijo}-{salto}-{anio_invertido}")`,
        expectedStdout: 'PY-cat-6202',
        tests: [
          {
            id: 'mod2-predict-t1',
            name: 'Salida exacta completa',
            description: 'Tu predicción coincide exactamente con la salida estándar de Python.',
            actualExpr: '__prediction__.strip()',
            expectedExpr: '__actual_stdout__.strip()',
          },
          {
            id: 'mod2-predict-t2',
            name: 'Prefijo con slicing y .upper()',
            description: 'La primera sección corresponde a codigo[:2].upper().',
            actualExpr: '__prediction__.strip().split("-")[0]',
            expectedExpr: '__actual_stdout__.strip().split("-")[0]',
          },
          {
            id: 'mod2-predict-t3',
            name: 'Paso en slicing e inversión negativa',
            description: 'Las dos últimas secciones reflejan [2:7:2].lower() y [-4:][::-1].',
            actualExpr: '"-".join(__prediction__.strip().split("-")[1:])',
            expectedExpr: '"-".join(__actual_stdout__.strip().split("-")[1:])',
          },
        ],
      },
      {
        id: 'mod2-debug',
        section: 'basic',
        moduleId: 'mod-2',
        code: '2.2',
        title: 'Nombre de usuario sin limpiar',
        kind: 'debug',
        kindLabel: 'Caza el bug',
        difficulty: 'Básico',
        conceptTitle: 'Inmutabilidad de strings, .strip() y f-strings',
        microExplanation:
          'En Python los strings son inmutables: ningún método modifica la cadena original en sitio. Llamar a texto.strip() o texto.lower() devuelve un nuevo string que se pierde si no lo reasignas a una variable o lo encadenas.',
        statement:
          'La función formatear_usuario(nombre_crudo) debe eliminar espacios o saltos de línea en los extremos, convertir el texto a minúsculas y devolverlo con el prefijo "@" usando una f-string. Encuentra por qué el código actual devuelve el texto sin cambios y corrígelo.',
        rules: [
          'Elimina espacios, tabulaciones y saltos de línea en ambos extremos con .strip().',
          'Convierte el resultado a minúsculas con .lower().',
          'Devuelve una f-string con el formato exacto "@<usuario_limpio>".',
        ],
        starterCode: `def formatear_usuario(nombre_crudo):
    nombre_crudo.strip()
    nombre_crudo.lower()
    return f"@{nombre_crudo}"


print(formatear_usuario("  Ana_Dev  "))`,
        tests: [
          {
            id: 'mod2-debug-t1',
            name: 'Usuario con espacios y mayúsculas mixtas',
            description: 'formatear_usuario("  Ana_Dev  ") debe devolver "@ana_dev".',
            actualExpr: 'formatear_usuario("  Ana_Dev  ")',
            expectedExpr: '"@ana_dev"',
          },
          {
            id: 'mod2-debug-t2',
            name: 'Usuario con tabulación y salto de línea',
            description: 'formatear_usuario("\\tCarlos99\\n") debe devolver "@carlos99".',
            actualExpr: 'formatear_usuario("\\tCarlos99\\n")',
            expectedExpr: '"@carlos99"',
          },
          {
            id: 'mod2-debug-t3',
            name: 'Usuario en mayúsculas sin espacios',
            description: 'formatear_usuario("MARIA") debe devolver "@maria".',
            actualExpr: 'formatear_usuario("MARIA")',
            expectedExpr: '"@maria"',
          },
        ],
      },
      {
        id: 'mod2-complete',
        section: 'basic',
        moduleId: 'mod-2',
        code: '2.3',
        title: 'Extractor de dominio de correo',
        kind: 'complete',
        kindLabel: 'Completa la lógica',
        difficulty: 'Básico',
        conceptTitle: 'Separación de texto con .split() y normalización con .lower()',
        microExplanation:
          'El método .split(separador) divide un string en una lista de partes usando el separador indicado. En un correo válido, dividir por "@" entrega el usuario en el índice 0 y el dominio en el índice 1.',
        statement:
          'Completa los bloques TODO dentro de extraer_dominio(correo) para obtener el dominio de un correo electrónico usando .split() y devolverlo siempre en minúsculas.',
        rules: [
          'correo siempre contiene exactamente un símbolo "@".',
          'Usa .split("@") sobre correo_limpio para separar usuario y dominio.',
          'Devuelve únicamente el dominio en minúsculas y sin espacios en los extremos.',
        ],
        starterCode: `def extraer_dominio(correo):
    correo_limpio = correo.strip()

    # TODO 1: Divide correo_limpio por "@" y extrae el dominio
    partes = []
    dominio = ""

    # TODO 2: Devuelve el dominio en minúsculas
    return dominio


print(extraer_dominio("  Sofia@Empresa.COM  "))`,
        tests: [
          {
            id: 'mod2-complete-t1',
            name: 'Correo con espacios y mayúsculas',
            description: 'extraer_dominio("  Sofia@Empresa.COM  ") debe devolver "empresa.com".',
            actualExpr: 'extraer_dominio("  Sofia@Empresa.COM  ")',
            expectedExpr: '"empresa.com"',
          },
          {
            id: 'mod2-complete-t2',
            name: 'Correo con dominio en formato mixto',
            description: 'extraer_dominio("soporte@PyCraft.IO") debe devolver "pycraft.io".',
            actualExpr: 'extraer_dominio("soporte@PyCraft.IO")',
            expectedExpr: '"pycraft.io"',
          },
          {
            id: 'mod2-complete-t3',
            name: 'Correo con subdominio',
            description: 'extraer_dominio("ventas.latam@Sub.Dominio.org") debe devolver "sub.dominio.org".',
            actualExpr: 'extraer_dominio("ventas.latam@Sub.Dominio.org")',
            expectedExpr: '"sub.dominio.org"',
          },
        ],
      },
      {
        id: 'mod2-scratch-codigo',
        section: 'basic',
        moduleId: 'mod-2',
        code: '2.4',
        title: 'Normalizador de códigos internos',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Básico',
        conceptTitle: 'Encadenamiento de .strip(), .upper() y .replace()',
        microExplanation:
          'Como cada método de string devuelve una nueva cadena, puedes encadenarlos de izquierda a derecha en una expresión limpia: texto.strip().upper().replace("_", "-"). El método .replace(viejo, nuevo) sustituye todas las ocurrencias encontradas.',
        statement:
          'Escribe desde cero la función normalizar_codigo(texto) que elimine los espacios sobrantes al inicio y al final, convierta todo a mayúsculas y reemplace cada guion bajo "_" por un guion "-".',
        rules: [
          'Usa .strip() para limpiar espacios, tabulaciones o saltos de línea en los extremos.',
          'Convierte toda la cadena a mayúsculas con .upper().',
          'Reemplaza todos los "_" por "-" con .replace("_", "-").',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: normalizar_codigo(texto)

`,
        tests: [
          {
            id: 'mod2-scratch-codigo-t1',
            name: 'Espacios externos, minúsculas y varios guiones bajos',
            description: 'normalizar_codigo("  sku_ab_102  ") debe devolver "SKU-AB-102".',
            actualExpr: 'normalizar_codigo("  sku_ab_102  ")',
            expectedExpr: '"SKU-AB-102"',
          },
          {
            id: 'mod2-scratch-codigo-t2',
            name: 'Tabulaciones y saltos de línea en los extremos',
            description: 'normalizar_codigo("\\tprod_2026_x\\n") debe devolver "PROD-2026-X".',
            actualExpr: 'normalizar_codigo("\\tprod_2026_x\\n")',
            expectedExpr: '"PROD-2026-X"',
          },
          {
            id: 'mod2-scratch-codigo-t3',
            name: 'Código sin espacios sobrantes',
            description: 'normalizar_codigo("inv_01") debe devolver "INV-01".',
            actualExpr: 'normalizar_codigo("inv_01")',
            expectedExpr: '"INV-01"',
          },
        ],
      },
      {
        id: 'mod2-scratch-producto',
        section: 'basic',
        moduleId: 'mod-2',
        code: '2.5',
        title: 'Ficha formateada de producto',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Intermedio',
        conceptTitle: 'Formato numérico en f-strings (:.2f) y .capitalize()',
        microExplanation:
          'El método .capitalize() pone en mayúscula solo el primer carácter y el resto en minúsculas. Dentro de una f-string, el especificador {precio:.2f} redondea y fuerza siempre dos decimales, incluso si el número es entero.',
        statement:
          'Escribe desde cero la función resumen_producto(nombre, precio) que limpie los espacios externos de nombre, lo capitalice y devuelva una f-string con el formato exacto "Producto: <Nombre> | Precio: $<precio con 2 decimales>".',
        rules: [
          'Limpia nombre con .strip() antes de aplicar .capitalize().',
          'Formatea precio con exactamente 2 decimales usando :.2f dentro de la f-string.',
          'Respeta los espacios, el separador " | " y el símbolo "$" del formato exacto.',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: resumen_producto(nombre, precio)

`,
        tests: [
          {
            id: 'mod2-scratch-producto-t1',
            name: 'Nombre con espacios y precio con un decimal',
            description: 'resumen_producto("  teclado MECÁNICO  ", 79.5) debe devolver "Producto: Teclado mecánico | Precio: $79.50".',
            actualExpr: 'resumen_producto("  teclado MECÁNICO  ", 79.5)',
            expectedExpr: '"Producto: Teclado mecánico | Precio: $79.50"',
          },
          {
            id: 'mod2-scratch-producto-t2',
            name: 'Precio entero formateado con .00',
            description: 'resumen_producto("mouse", 25) debe devolver "Producto: Mouse | Precio: $25.00".',
            actualExpr: 'resumen_producto("mouse", 25)',
            expectedExpr: '"Producto: Mouse | Precio: $25.00"',
          },
          {
            id: 'mod2-scratch-producto-t3',
            name: 'Nombre en mayúsculas con redondeo a 2 decimales',
            description: 'resumen_producto("\\tMONITOR 4K\\n", 129.456) debe devolver "Producto: Monitor 4k | Precio: $129.46".',
            actualExpr: 'resumen_producto("\\tMONITOR 4K\\n", 129.456)',
            expectedExpr: '"Producto: Monitor 4k | Precio: $129.46"',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-3',
    number: 3,
    title: 'Condicionales y lógica',
    summary: 'Domina decisiones con if / elif / else, operadores lógicos (and, or, not) y valores truthy y falsy.',
    status: 'available',
    exercises: [
      {
        id: 'mod3-predict',
        section: 'basic',
        moduleId: 'mod-3',
        code: '3.1',
        title: 'Valores truthy, falsy y lógica con not/and',
        kind: 'predict',
        kindLabel: 'Predice la salida',
        difficulty: 'Inicial',
        conceptTitle: 'Evaluación truthy/falsy con "", 0, [] y operadores not y and',
        microExplanation:
          'En Python, valores vacíos o cero como "", 0 y [] son falsy (se evalúan como False), mientras que un texto no vacío como "Ana" es truthy. El operador not invierte el valor lógico y and devuelve True solo si ambos lados son verdaderos.',
        statement:
          'Analiza mentalmente el código del editor y escribe abajo la salida exacta que imprimirá en consola (respetando mayúsculas en True/False y el separador "|"). Luego pulsa «Evaluar Tests» para verificar tu predicción con Python real.',
        rules: [
          'Recuerda que "", 0 y [] son falsy; cualquier cadena con al menos un carácter es truthy.',
          'Evalúa primero cada not y bool(...) antes de combinar con and.',
          'Escribe exactamente los tres booleanos separados por "|" sin espacios extra.',
        ],
        starterCode: `texto = ""
saldo = 0
carrito = []
usuario = "Ana"

r1 = not texto and bool(usuario)
r2 = not carrito and not saldo
r3 = bool(saldo) and bool(usuario)

print(f"{r1}|{r2}|{r3}")`,
        expectedStdout: 'True|True|False',
        tests: [
          {
            id: 'mod3-predict-t1',
            name: 'Salida exacta completa',
            description: 'Tu predicción coincide exactamente con la salida estándar de Python.',
            actualExpr: '__prediction__.strip()',
            expectedExpr: '__actual_stdout__.strip()',
          },
          {
            id: 'mod3-predict-t2',
            name: 'Negación de falsy y evaluación de truthy (r1 y r2)',
            description: 'Las dos primeras secciones reflejan not "" and bool("Ana") y not [] and not 0.',
            actualExpr: '"|".join(__prediction__.strip().split("|")[:2])',
            expectedExpr: '"|".join(__actual_stdout__.strip().split("|")[:2])',
          },
          {
            id: 'mod3-predict-t3',
            name: 'Cortocircuito con 0 falsy (r3)',
            description: 'La tercera sección refleja bool(0) and bool("Ana") -> False.',
            actualExpr: '__prediction__.strip().split("|")[-1] if "|" in __prediction__ else ""',
            expectedExpr: '__actual_stdout__.strip().split("|")[-1]',
          },
        ],
      },
      {
        id: 'mod3-debug',
        section: 'basic',
        moduleId: 'mod-3',
        code: '3.2',
        title: 'Calificación atrapada en el primer elif',
        kind: 'debug',
        kindLabel: 'Caza el bug',
        difficulty: 'Básico',
        conceptTitle: 'Orden descendente en cadenas if / elif / else',
        microExplanation:
          'Una cadena if / elif / else ejecuta únicamente el primer bloque cuya condición sea verdadera y descarta los demás. Si evalúas >= 60 antes que >= 90, un puntaje de 95 entrará en la primera rama y nunca llegará a "Excelente".',
        statement:
          'La función calificar_puntaje(puntaje) debe clasificar notas en "Excelente" (>= 90), "Bueno" (>= 75), "Suficiente" (>= 60) y "Reprobado" (< 60). Corrige el orden de las condiciones para que un 95 reciba la nota correcta.',
        rules: [
          'puntaje >= 90 devuelve "Excelente".',
          'puntaje >= 75 (y menor a 90) devuelve "Bueno".',
          'puntaje >= 60 (y menor a 75) devuelve "Suficiente"; cualquier valor menor devuelve "Reprobado".',
        ],
        starterCode: `def calificar_puntaje(puntaje):
    if puntaje >= 60:
        return "Suficiente"
    elif puntaje >= 75:
        return "Bueno"
    elif puntaje >= 90:
        return "Excelente"
    else:
        return "Reprobado"


print(calificar_puntaje(95))`,
        tests: [
          {
            id: 'mod3-debug-t1',
            name: 'Puntaje sobresaliente (95)',
            description: 'calificar_puntaje(95) debe devolver "Excelente".',
            actualExpr: 'calificar_puntaje(95)',
            expectedExpr: '"Excelente"',
          },
          {
            id: 'mod3-debug-t2',
            name: 'Límite exacto de Bueno (75)',
            description: 'calificar_puntaje(75) debe devolver "Bueno".',
            actualExpr: 'calificar_puntaje(75)',
            expectedExpr: '"Bueno"',
          },
          {
            id: 'mod3-debug-t3',
            name: 'Límite exacto de Suficiente (60)',
            description: 'calificar_puntaje(60) debe devolver "Suficiente".',
            actualExpr: 'calificar_puntaje(60)',
            expectedExpr: '"Suficiente"',
          },
          {
            id: 'mod3-debug-t4',
            name: 'Puntaje reprobatorio (45)',
            description: 'calificar_puntaje(45) debe devolver "Reprobado".',
            actualExpr: 'calificar_puntaje(45)',
            expectedExpr: '"Reprobado"',
          },
        ],
      },
      {
        id: 'mod3-complete',
        section: 'basic',
        moduleId: 'mod-3',
        code: '3.3',
        title: 'Elegibilidad para envío gratis',
        kind: 'complete',
        kindLabel: 'Completa la lógica',
        difficulty: 'Básico',
        conceptTitle: 'Combinación de and, not y or en reglas de negocio',
        microExplanation:
          'Los operadores lógicos siguen precedencia: not se evalúa primero, luego and y por último or. Dividir una regla compuesta en variables booleanas intermedias hace la lógica más clara y evita errores de agrupación.',
        statement:
          'Completa los bloques TODO dentro de aplica_envio_gratis(compra, es_zona_restringida, es_vip) para devolver True si el cliente califica a envío gratis o False en caso contrario.',
        rules: [
          'La regla estándar se cumple si compra >= 50 y es_zona_restringida es False (not es_zona_restringida).',
          'Un miembro VIP (es_vip == True) siempre obtiene envío gratis, incluso en zona restringida o con compra menor a 50.',
          'Devuelve siempre un booleano (True o False).',
        ],
        starterCode: `def aplica_envio_gratis(compra, es_zona_restringida, es_vip):
    # TODO 1: Evalúa si compra >= 50 y no es zona restringida
    cumple_estandar = False

    # TODO 2: Devuelve True si cumple_estandar o es_vip
    return False


print(aplica_envio_gratis(60, False, False))
print(aplica_envio_gratis(20, True, True))`,
        tests: [
          {
            id: 'mod3-complete-t1',
            name: 'Compra exacta de 50 sin restricción',
            description: 'aplica_envio_gratis(50, False, False) debe devolver True.',
            actualExpr: 'aplica_envio_gratis(50, False, False)',
            expectedExpr: 'True',
          },
          {
            id: 'mod3-complete-t2',
            name: 'Compra alta pero en zona restringida sin VIP',
            description: 'aplica_envio_gratis(80, True, False) debe devolver False.',
            actualExpr: 'aplica_envio_gratis(80, True, False)',
            expectedExpr: 'False',
          },
          {
            id: 'mod3-complete-t3',
            name: 'Cliente VIP en zona restringida con compra baja',
            description: 'aplica_envio_gratis(20, True, True) debe devolver True.',
            actualExpr: 'aplica_envio_gratis(20, True, True)',
            expectedExpr: 'True',
          },
          {
            id: 'mod3-complete-t4',
            name: 'Compra menor a 50 sin ser VIP',
            description: 'aplica_envio_gratis(49.99, False, False) debe devolver False.',
            actualExpr: 'aplica_envio_gratis(49.99, False, False)',
            expectedExpr: 'False',
          },
        ],
      },
      {
        id: 'mod3-scratch-riesgo',
        section: 'basic',
        moduleId: 'mod-3',
        code: '3.4',
        title: 'Clasificador de riesgo de póliza',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Básico',
        conceptTitle: 'Prioridad de ramas if / elif / else con or',
        microExplanation:
          'Al clasificar niveles de riesgo, evalúa primero la categoría más crítica ("Alto") para que tenga prioridad sobre el resto. Usar elif garantiza que cada caso caiga en exactamente una categoría mutuamente excluyente.',
        statement:
          'Escribe desde cero la función clasificar_riesgo(edad, reclamos) que devuelva "Alto" si edad < 25 o reclamos >= 3, "Medio" si reclamos es 1 o 2, y "Bajo" en cualquier otro caso.',
        rules: [
          'Si edad < 25 o reclamos >= 3, devuelve "Alto" (tiene prioridad sobre las demás reglas).',
          'Si no es "Alto" y reclamos es 1 o 2, devuelve "Medio".',
          'En cualquier otro caso devuelve "Bajo".',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: clasificar_riesgo(edad, reclamos)

`,
        tests: [
          {
            id: 'mod3-scratch-riesgo-t1',
            name: 'Riesgo alto por edad menor a 25',
            description: 'clasificar_riesgo(22, 0) debe devolver "Alto".',
            actualExpr: 'clasificar_riesgo(22, 0)',
            expectedExpr: '"Alto"',
          },
          {
            id: 'mod3-scratch-riesgo-t2',
            name: 'Riesgo medio con 1 o 2 reclamos',
            description: 'clasificar_riesgo(35, 2) debe devolver "Medio".',
            actualExpr: 'clasificar_riesgo(35, 2)',
            expectedExpr: '"Medio"',
          },
          {
            id: 'mod3-scratch-riesgo-t3',
            name: 'Riesgo bajo sin factores de alerta',
            description: 'clasificar_riesgo(40, 0) debe devolver "Bajo".',
            actualExpr: 'clasificar_riesgo(40, 0)',
            expectedExpr: '"Bajo"',
          },
        ],
      },
      {
        id: 'mod3-scratch-login',
        section: 'basic',
        moduleId: 'mod-3',
        code: '3.5',
        title: 'Validador de inicio de sesión',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Intermedio',
        conceptTitle: 'Validación defensiva con truthy/falsy y and',
        microExplanation:
          'Un string con solo espacios ("   ") es truthy en Python, por lo que conviene aplicar .strip() antes de evaluarlo en un if. Combinar las tres condiciones con and exige que todas se cumplan para permitir el acceso.',
        statement:
          'Escribe desde cero la función validar_login(usuario, activo, intentos) que verifique que usuario no esté vacío tras limpiar espacios (usando truthy/falsy), que activo sea True y que intentos < 3; debe devolver "Acceso permitido" o "Acceso denegado".',
        rules: [
          'Limpia usuario con .strip() y evalúalo directamente como condición truthy/falsy.',
          'Verifica que activo sea verdadero y que intentos sea estrictamente menor que 3.',
          'Devuelve exactamente "Acceso permitido" si cumple todo, o "Acceso denegado" si falla alguna condición.',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: validar_login(usuario, activo, intentos)

`,
        tests: [
          {
            id: 'mod3-scratch-login-t1',
            name: 'Credenciales válidas con espacios alrededor del usuario',
            description: 'validar_login("  carlos  ", True, 2) debe devolver "Acceso permitido".',
            actualExpr: 'validar_login("  carlos  ", True, 2)',
            expectedExpr: '"Acceso permitido"',
          },
          {
            id: 'mod3-scratch-login-t2',
            name: 'Usuario con solo espacios (falsy tras .strip())',
            description: 'validar_login("   ", True, 0) debe devolver "Acceso denegado".',
            actualExpr: 'validar_login("   ", True, 0)',
            expectedExpr: '"Acceso denegado"',
          },
          {
            id: 'mod3-scratch-login-t3',
            name: 'Límite de intentos alcanzado (intentos == 3)',
            description: 'validar_login("ana", True, 3) debe devolver "Acceso denegado".',
            actualExpr: 'validar_login("ana", True, 3)',
            expectedExpr: '"Acceso denegado"',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-4',
    number: 4,
    title: 'Listas y tuplas',
    summary: 'Domina indexación negativa, slicing, .append(), .pop(), sorted() y la diferencia entre listas mutables y tuplas inmutables.',
    status: 'available',
    exercises: [
      {
        id: 'mod4-predict',
        section: 'basic',
        moduleId: 'mod-4',
        code: '4.1',
        title: 'Slicing, índice negativo y .pop() en listas',
        kind: 'predict',
        kindLabel: 'Predice la salida',
        difficulty: 'Inicial',
        conceptTitle: 'Mutación con .pop(), indexación negativa y slicing [inicio:fin]',
        microExplanation:
          'Las listas son mutables: .pop() elimina el último elemento de la lista original y lo devuelve. A partir de esa línea, los índices negativos como [-1] y cualquier slicing [inicio:fin] operan sobre la lista ya modificada.',
        statement:
          'Analiza mentalmente el código del editor y escribe abajo la salida exacta que imprimirá en consola (incluyendo corchetes, comas y espacios de la sublista). Luego pulsa «Evaluar Tests» para verificar tu predicción con Python real.',
        rules: [
          'datos.pop() extrae y elimina el último elemento de datos.',
          'datos[-1] accede al nuevo último elemento después de ejecutar .pop().',
          'datos[1:3] incluye los índices 1 y 2 (el límite 3 es exclusivo).',
        ],
        starterCode: `datos = [10, 20, 30, 40, 50]
ultimo = datos.pop()
penultimo = datos[-1]
sub = datos[1:3]

print(f"{ultimo}|{penultimo}|{sub}")`,
        expectedStdout: '50|40|[20, 30]',
        tests: [
          {
            id: 'mod4-predict-t1',
            name: 'Salida exacta completa',
            description: 'Tu predicción coincide exactamente con la salida estándar de Python.',
            actualExpr: '__prediction__.strip()',
            expectedExpr: '__actual_stdout__.strip()',
          },
          {
            id: 'mod4-predict-t2',
            name: 'Elemento extraído con .pop() y nuevo [-1]',
            description: 'Las dos primeras secciones reflejan 50 y el nuevo último elemento 40.',
            actualExpr: '"|".join(__prediction__.strip().split("|")[:2])',
            expectedExpr: '"|".join(__actual_stdout__.strip().split("|")[:2])',
          },
          {
            id: 'mod4-predict-t3',
            name: 'Sublista obtenida con slicing [1:3]',
            description: 'La tercera sección refleja datos[1:3] -> [20, 30].',
            actualExpr: '__prediction__.strip().split("|")[-1] if "|" in __prediction__ else ""',
            expectedExpr: '__actual_stdout__.strip().split("|")[-1]',
          },
        ],
      },
      {
        id: 'mod4-debug',
        section: 'basic',
        moduleId: 'mod-4',
        code: '4.2',
        title: 'El clásico bug de .append() que devuelve None',
        kind: 'debug',
        kindLabel: 'Caza el bug',
        difficulty: 'Básico',
        conceptTitle: 'Mutabilidad en sitio de .append() frente a retorno None',
        microExplanation:
          'A diferencia de los métodos de strings, .append() modifica la lista directamente en memoria y siempre devuelve None. Si haces productos = productos.append("Café"), sobrescribes tu lista con None y pierdes la referencia.',
        statement:
          'La función agregar_cafe(productos) debe añadir "Café" al final de la lista recibida y devolver la lista actualizada. Ejecuta el código, observa por qué imprime None y corrige el error.',
        rules: [
          'Llama a productos.append("Café") sin reasignar su valor de retorno.',
          'Devuelve la lista productos actualizada con "Café" al final.',
          'Debe funcionar incluso si la lista inicial está vacía.',
        ],
        starterCode: `def agregar_cafe(productos):
    productos = productos.append("Café")
    return productos


print(agregar_cafe(["Té", "Pan"]))`,
        tests: [
          {
            id: 'mod4-debug-t1',
            name: 'Lista con productos existentes',
            description: 'agregar_cafe(["Té", "Pan"]) debe devolver ["Té", "Pan", "Café"].',
            actualExpr: 'agregar_cafe(["Té", "Pan"])',
            expectedExpr: '["Té", "Pan", "Café"]',
          },
          {
            id: 'mod4-debug-t2',
            name: 'Lista vacía',
            description: 'agregar_cafe([]) debe devolver ["Café"].',
            actualExpr: 'agregar_cafe([])',
            expectedExpr: '["Café"]',
          },
          {
            id: 'mod4-debug-t3',
            name: 'Lista con un solo elemento',
            description: 'agregar_cafe(["Leche"]) debe devolver ["Leche", "Café"].',
            actualExpr: 'agregar_cafe(["Leche"])',
            expectedExpr: '["Leche", "Café"]',
          },
        ],
      },
      {
        id: 'mod4-complete',
        section: 'basic',
        moduleId: 'mod-4',
        code: '4.3',
        title: 'Extraer primera y última tarea en una tupla',
        kind: 'complete',
        kindLabel: 'Completa la lógica',
        difficulty: 'Básico',
        conceptTitle: 'Combinación de .pop() en listas y retorno inmutable con tuplas',
        microExplanation:
          'Las listas son ideales para colecciones que cambian (como quitar el último elemento con .pop()), mientras que las tuplas (a, b) son inmutables y perfectas para devolver registros fijos de tamaño conocido.',
        statement:
          'Completa los bloques TODO dentro de extraer_extremos_tareas(tareas) para eliminar la última tarea de la lista con .pop() y devolver una tupla con (primera_tarea, tarea_eliminada).',
        rules: [
          'tareas siempre contiene al menos 2 elementos.',
          'Usa tareas.pop() para extraer y eliminar la última tarea.',
          'Devuelve exactamente una tupla (primera_tarea, tarea_eliminada), no una lista.',
        ],
        starterCode: `def extraer_extremos_tareas(tareas):
    # TODO 1: Elimina la última tarea con .pop() y guárdala
    tarea_eliminada = ""

    # TODO 2: Obtén la primera tarea de la lista
    primera_tarea = ""

    return (primera_tarea, tarea_eliminada)


print(extraer_extremos_tareas(["Diseñar", "Programar", "Probar"]))`,
        tests: [
          {
            id: 'mod4-complete-t1',
            name: 'Lista de tres tareas',
            description: 'extraer_extremos_tareas(["Diseñar", "Programar", "Probar"]) debe devolver ("Diseñar", "Probar").',
            actualExpr: 'extraer_extremos_tareas(["Diseñar", "Programar", "Probar"])',
            expectedExpr: '("Diseñar", "Probar")',
          },
          {
            id: 'mod4-complete-t2',
            name: 'Lista mínima de dos tareas',
            description: 'extraer_extremos_tareas(["Abrir", "Cerrar"]) debe devolver ("Abrir", "Cerrar").',
            actualExpr: 'extraer_extremos_tareas(["Abrir", "Cerrar"])',
            expectedExpr: '("Abrir", "Cerrar")',
          },
          {
            id: 'mod4-complete-t3',
            name: 'Lista de cuatro tareas',
            description: 'extraer_extremos_tareas(["A", "B", "C", "D"]) debe devolver ("A", "D").',
            actualExpr: 'extraer_extremos_tareas(["A", "B", "C", "D"])',
            expectedExpr: '("A", "D")',
          },
        ],
      },
      {
        id: 'mod4-scratch-top3',
        section: 'basic',
        moduleId: 'mod-4',
        code: '4.4',
        title: 'Top 3 puntajes sin mutar el original',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Básico',
        conceptTitle: 'Ordenamiento no destructivo con sorted(..., reverse=True) y slicing',
        microExplanation:
          'Mientras que lista.sort() modifica la lista original en sitio, sorted(lista, reverse=True) crea una nueva lista ordenada de mayor a menor sin tocar el argumento recibido. Combinarlo con [:3] extrae los tres primeros valores.',
        statement:
          'Escribe desde cero la función top_tres(puntajes) que reciba una lista de números y devuelva una nueva lista con los 3 valores más altos ordenados de mayor a menor, sin modificar la lista original.',
        rules: [
          'Usa sorted(puntajes, reverse=True) para no alterar la lista recibida.',
          'Devuelve una nueva lista con los 3 valores más altos usando slicing [:3].',
          'La lista original pasada como argumento debe quedar exactamente igual tras llamar a la función.',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: top_tres(puntajes)

`,
        tests: [
          {
            id: 'mod4-scratch-top3-t1',
            name: 'Lista variada de enteros',
            description: 'top_tres([12, 45, 7, 89, 34, 60]) debe devolver [89, 60, 45].',
            actualExpr: 'top_tres([12, 45, 7, 89, 34, 60])',
            expectedExpr: '[89, 60, 45]',
          },
          {
            id: 'mod4-scratch-top3-t2',
            name: 'Valores decimales con empates',
            description: 'top_tres([10.5, 10.5, 3.2, 18.0]) debe devolver [18.0, 10.5, 10.5].',
            actualExpr: 'top_tres([10.5, 10.5, 3.2, 18.0])',
            expectedExpr: '[18.0, 10.5, 10.5]',
          },
          {
            id: 'mod4-scratch-top3-t3',
            name: 'La lista original permanece intacta',
            description: 'Al evaluar [5, 1, 9, 3, 7], devuelve [9, 7, 5] y la lista original sigue siendo [5, 1, 9, 3, 7].',
            actualExpr: '(lambda orig: (top_tres(orig), orig))([5, 1, 9, 3, 7])',
            expectedExpr: '([9, 7, 5], [5, 1, 9, 3, 7])',
          },
        ],
      },
      {
        id: 'mod4-scratch-extremos',
        section: 'basic',
        moduleId: 'mod-4',
        code: '4.5',
        title: 'Resumen estadístico en tupla inmutable',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Intermedio',
        conceptTitle: 'Agregación con min(), max(), sum(), len() y retorno en tupla',
        microExplanation:
          'Python incluye funciones integradas como min(), max(), sum() y len() que operan directamente sobre listas numéricas. Devolver los resultados empaquetados en una tupla (minimo, maximo, promedio) asegura una estructura fija e inmutable.',
        statement:
          'Escribe desde cero la función resumen_extremos(valores) que reciba una lista no vacía de números y devuelva una tupla (minimo, maximo, promedio) con el promedio redondeado a 2 decimales usando round().',
        rules: [
          'Calcula el mínimo con min(valores) y el máximo con max(valores).',
          'Calcula el promedio con sum(valores) / len(valores) y redondéalo a 2 decimales con round(..., 2).',
          'Devuelve exactamente una tupla (minimo, maximo, promedio), no una lista.',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: resumen_extremos(valores)

`,
        tests: [
          {
            id: 'mod4-scratch-extremos-t1',
            name: 'Promedio exacto con enteros',
            description: 'resumen_extremos([10, 20, 30]) debe devolver (10, 30, 20.0).',
            actualExpr: 'resumen_extremos([10, 20, 30])',
            expectedExpr: '(10, 30, 20.0)',
          },
          {
            id: 'mod4-scratch-extremos-t2',
            name: 'Redondeo periódico a 2 decimales',
            description: 'resumen_extremos([4, 5, 10]) debe devolver (4, 10, 6.33).',
            actualExpr: 'resumen_extremos([4, 5, 10])',
            expectedExpr: '(4, 10, 6.33)',
          },
          {
            id: 'mod4-scratch-extremos-t3',
            name: 'Números negativos y decimales',
            description: 'resumen_extremos([-5.5, 2.5, 8.0, 1.25]) debe devolver (-5.5, 8.0, 1.56).',
            actualExpr: 'resumen_extremos([-5.5, 2.5, 8.0, 1.25])',
            expectedExpr: '(-5.5, 8.0, 1.56)',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-5',
    number: 5,
    title: 'Ciclos',
    summary: 'Domina recorridos con for, while, range(), enumerate() y control de iteración con break y continue.',
    status: 'available',
    exercises: [
      {
        id: 'mod5-predict',
        section: 'basic',
        moduleId: 'mod-5',
        code: '5.1',
        title: 'Control de flujo con range(), continue y break',
        kind: 'predict',
        kindLabel: 'Predice la salida',
        difficulty: 'Inicial',
        conceptTitle: 'Iteración con range(inicio, fin), continue y break',
        microExplanation:
          'range(1, 7) genera los enteros del 1 al 6 (el límite 7 es exclusivo). Dentro de un ciclo, continue salta el resto de la iteración actual y pasa al siguiente elemento, mientras que break detiene el ciclo por completo.',
        statement:
          'Analiza mentalmente el código del editor y escribe abajo la salida exacta que imprimirá en consola. Luego pulsa «Evaluar Tests» para verificar tu predicción ejecutando Python real.',
        rules: [
          'Recuerda que range(1, 7) recorre 1, 2, 3, 4, 5 y 6.',
          'Cuando n es par (n % 2 == 0), continue evita que se agregue a salida.',
          'Al llegar a n == 5, break termina el ciclo antes de agregar el 5.',
        ],
        starterCode: `salida = []
for n in range(1, 7):
    if n == 5:
        break
    if n % 2 == 0:
        continue
    salida.append(str(n))

print("-".join(salida))`,
        expectedStdout: '1-3',
        tests: [
          {
            id: 'mod5-predict-t1',
            name: 'Salida exacta completa',
            description: 'Tu predicción coincide exactamente con la salida estándar de Python.',
            actualExpr: '__prediction__.strip()',
            expectedExpr: '__actual_stdout__.strip()',
          },
          {
            id: 'mod5-predict-t2',
            name: 'Primer impar conservado',
            description: 'El primer valor de la salida corresponde a 1.',
            actualExpr: '__prediction__.strip().split("-")[0]',
            expectedExpr: '__actual_stdout__.strip().split("-")[0]',
          },
          {
            id: 'mod5-predict-t3',
            name: 'Corte en 5 tras omitir pares',
            description: 'El último valor antes del break en 5 es 3.',
            actualExpr: '__prediction__.strip().split("-")[-1] if "-" in __prediction__ else ""',
            expectedExpr: '__actual_stdout__.strip().split("-")[-1]',
          },
        ],
      },
      {
        id: 'mod5-debug',
        section: 'basic',
        moduleId: 'mod-5',
        code: '5.2',
        title: 'Conteo regresivo con límite incorrecto en while',
        kind: 'debug',
        kindLabel: 'Caza el bug',
        difficulty: 'Básico',
        conceptTitle: 'Condición de parada y decremento en ciclos while',
        microExplanation:
          'Un ciclo while repite su bloque mientras la condición sea verdadera, por lo que tanto el límite como la actualización del contador son críticos. Usar > 1 en lugar de >= 1 (o > 0) detiene el ciclo un paso antes y deja fuera el último número.',
        statement:
          'La función suma_regresiva(n) debe sumar todos los enteros desde n bajando hasta 1 (por ejemplo, para 4 debe devolver 4 + 3 + 2 + 1 = 10). El ciclo while actual deja fuera el último número: encuéntralo y corrígelo.',
        rules: [
          'Mantén la estructura con ciclo while y decremento contador -= 1.',
          'Asegúrate de incluir el 1 en la suma regresiva.',
          'Si n es 0 o negativo, la función debe devolver 0.',
        ],
        starterCode: `def suma_regresiva(n):
    total = 0
    contador = n
    while contador > 1:
        total += contador
        contador -= 1
    return total


print(suma_regresiva(4))`,
        tests: [
          {
            id: 'mod5-debug-t1',
            name: 'Suma regresiva desde 4 (4 + 3 + 2 + 1)',
            description: 'suma_regresiva(4) debe devolver 10.',
            actualExpr: 'suma_regresiva(4)',
            expectedExpr: '10',
          },
          {
            id: 'mod5-debug-t2',
            name: 'Caso límite con n = 1',
            description: 'suma_regresiva(1) debe devolver 1.',
            actualExpr: 'suma_regresiva(1)',
            expectedExpr: '1',
          },
          {
            id: 'mod5-debug-t3',
            name: 'Caso base con n = 0',
            description: 'suma_regresiva(0) debe devolver 0.',
            actualExpr: 'suma_regresiva(0)',
            expectedExpr: '0',
          },
        ],
      },
      {
        id: 'mod5-complete',
        section: 'basic',
        moduleId: 'mod-5',
        code: '5.3',
        title: 'Lista numerada con enumerate()',
        kind: 'complete',
        kindLabel: 'Completa la lógica',
        difficulty: 'Básico',
        conceptTitle: 'Desempaquetado de índice y valor con enumerate(..., start=1)',
        microExplanation:
          'enumerate(iterable, start=1) entrega pares (indice, elemento) comenzando en 1 sin necesidad de llevar un contador manual. Es la forma idiomática y limpia de numerar elementos al recorrer una lista.',
        statement:
          'Completa los bloques TODO dentro de numerar_nombres(nombres) usando enumerate(..., start=1) para devolver una lista de strings con formato "1. Ana", "2. Luis", etc.',
        rules: [
          'Usa un ciclo for con enumerate(nombres, start=1).',
          'Cada elemento de la lista resultante debe tener el formato exacto "<numero>. <nombre>".',
          'Si la lista nombres está vacía, devuelve [].',
        ],
        starterCode: `def numerar_nombres(nombres):
    resultado = []

    # TODO 1: Recorre nombres con enumerate(nombres, start=1)
    # TODO 2: Agrega cada texto formateado "1. Ana" a resultado

    return resultado


print(numerar_nombres(["Ana", "Luis", "Sofía"]))`,
        tests: [
          {
            id: 'mod5-complete-t1',
            name: 'Lista con tres nombres',
            description: 'numerar_nombres(["Ana", "Luis", "Sofía"]) debe devolver ["1. Ana", "2. Luis", "3. Sofía"].',
            actualExpr: 'numerar_nombres(["Ana", "Luis", "Sofía"])',
            expectedExpr: '["1. Ana", "2. Luis", "3. Sofía"]',
          },
          {
            id: 'mod5-complete-t2',
            name: 'Lista con un solo nombre',
            description: 'numerar_nombres(["Carlos"]) debe devolver ["1. Carlos"].',
            actualExpr: 'numerar_nombres(["Carlos"])',
            expectedExpr: '["1. Carlos"]',
          },
          {
            id: 'mod5-complete-t3',
            name: 'Lista vacía',
            description: 'numerar_nombres([]) debe devolver [].',
            actualExpr: 'numerar_nombres([])',
            expectedExpr: '[]',
          },
        ],
      },
      {
        id: 'mod5-scratch-negativo',
        section: 'basic',
        moduleId: 'mod-5',
        code: '5.4',
        title: 'Primer número negativo con break',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Básico',
        conceptTitle: 'Búsqueda temprana con for y break',
        microExplanation:
          'Cuando buscas la primera coincidencia en una lista, usar break detiene el recorrido apenas la encuentras, evitando trabajo innecesario. Inicializar el resultado en None cubre automáticamente el caso en que ningún elemento cumple la condición.',
        statement:
          'Escribe desde cero la función primer_negativo(numeros) que recorra la lista y use break para devolver el primer número menor que 0 que encuentre, o None si todos son positivos o cero.',
        rules: [
          'Recorre numeros en orden y detén el ciclo con break en cuanto encuentres un valor < 0.',
          'El 0 no es negativo; solo cuentan valores estrictamente menores que 0.',
          'Si no hay negativos o la lista está vacía, devuelve None.',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: primer_negativo(numeros)

`,
        tests: [
          {
            id: 'mod5-scratch-negativo-t1',
            name: 'Devuelve el primer negativo aunque haya varios',
            description: 'primer_negativo([4, 0, -3, -9, 2]) debe devolver -3.',
            actualExpr: 'primer_negativo([4, 0, -3, -9, 2])',
            expectedExpr: '-3',
          },
          {
            id: 'mod5-scratch-negativo-t2',
            name: 'Solo positivos y cero',
            description: 'primer_negativo([0, 5, 12]) debe devolver None.',
            actualExpr: 'primer_negativo([0, 5, 12])',
            expectedExpr: 'None',
          },
          {
            id: 'mod5-scratch-negativo-t3',
            name: 'Lista vacía',
            description: 'primer_negativo([]) debe devolver None.',
            actualExpr: 'primer_negativo([])',
            expectedExpr: 'None',
          },
        ],
      },
      {
        id: 'mod5-scratch-validos',
        section: 'basic',
        moduleId: 'mod-5',
        code: '5.5',
        title: 'Suma de montos válidos con continue',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Intermedio',
        conceptTitle: 'Filtrado de iteraciones con continue y acumulador',
        microExplanation:
          'La sentencia continue omite el resto del cuerpo del ciclo para los elementos que no cumplen una regla, manteniendo el código plano sin if anidados. Un acumulador inicializado en 0 garantiza un resultado correcto incluso sin montos válidos.',
        statement:
          'Escribe desde cero la función sumar_validos(montos) que recorra una lista de números, ignore con continue los valores negativos o iguales a cero y devuelva la suma total de los montos válidos.',
        rules: [
          'Ignora cualquier monto <= 0 utilizando continue.',
          'Acumula únicamente los montos estrictamente mayores que 0.',
          'Si ningún monto es válido o la lista está vacía, devuelve 0.',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: sumar_validos(montos)

`,
        tests: [
          {
            id: 'mod5-scratch-validos-t1',
            name: 'Mezcla de positivos, ceros y negativos',
            description: 'sumar_validos([100, -20, 0, 50, -5]) debe devolver 150.',
            actualExpr: 'sumar_validos([100, -20, 0, 50, -5])',
            expectedExpr: '150',
          },
          {
            id: 'mod5-scratch-validos-t2',
            name: 'Todos inválidos (negativos y cero)',
            description: 'sumar_validos([-10, 0, -3.5]) debe devolver 0.',
            actualExpr: 'sumar_validos([-10, 0, -3.5])',
            expectedExpr: '0',
          },
          {
            id: 'mod5-scratch-validos-t3',
            name: 'Montos decimales válidos con ceros y negativos',
            description: 'sumar_validos([12.5, 0, 7.5, -1]) debe devolver 20.0.',
            actualExpr: 'sumar_validos([12.5, 0, 7.5, -1])',
            expectedExpr: '20.0',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-6',
    number: 6,
    title: 'Diccionarios y conjuntos',
    summary: 'Domina diccionarios (dict), acceso seguro con .get(), iteración con .items() y conjuntos (set) para deduplicar y comparar grupos.',
    status: 'available',
    exercises: [
      {
        id: 'mod6-predict',
        section: 'basic',
        moduleId: 'mod-6',
        code: '6.1',
        title: 'Acceso seguro con .get() y deduplicación con set()',
        kind: 'predict',
        kindLabel: 'Predice la salida',
        difficulty: 'Inicial',
        conceptTitle: 'Diccionarios con .get(clave, defecto) y conjuntos únicos (set)',
        microExplanation:
          'El método dict.get(clave, defecto) devuelve el valor asociado si la clave existe, o el valor por defecto sin lanzar KeyError si falta. Convertir una lista a set() elimina automáticamente los elementos repetidos.',
        statement:
          'Analiza mentalmente el código del editor y escribe abajo la salida exacta que imprimirá en consola (tres enteros separados por "|"). Luego pulsa «Evaluar Tests» para verificar tu predicción ejecutando Python real.',
        rules: [
          'stock.get("azucar", 0) devuelve 0 porque "azucar" no existe en stock.',
          'stock.get("cafe", 0) devuelve el valor real de "cafe", ignorando el valor por defecto.',
          'set(etiquetas) conserva únicamente los elementos distintos antes de medir con len().',
        ],
        starterCode: `stock = {"cafe": 12, "te": 5}
azucar = stock.get("azucar", 0)
cafe = stock.get("cafe", 0)
etiquetas = ["vip", "nuevo", "vip", "online", "nuevo"]
unicas = len(set(etiquetas))

print(f"{azucar}|{cafe}|{unicas}")`,
        expectedStdout: '0|12|3',
        tests: [
          {
            id: 'mod6-predict-t1',
            name: 'Salida exacta completa',
            description: 'Tu predicción coincide exactamente con la salida estándar de Python.',
            actualExpr: '__prediction__.strip()',
            expectedExpr: '__actual_stdout__.strip()',
          },
          {
            id: 'mod6-predict-t2',
            name: 'Resultados de .get() en clave ausente y presente',
            description: 'Las dos primeras secciones reflejan 0 y 12.',
            actualExpr: '"|".join(__prediction__.strip().split("|")[:2])',
            expectedExpr: '"|".join(__actual_stdout__.strip().split("|")[:2])',
          },
          {
            id: 'mod6-predict-t3',
            name: 'Cantidad de etiquetas únicas con set()',
            description: 'La tercera sección refleja len(set(etiquetas)) -> 3.',
            actualExpr: '__prediction__.strip().split("|")[-1] if "|" in __prediction__ else ""',
            expectedExpr: '__actual_stdout__.strip().split("|")[-1]',
          },
        ],
      },
      {
        id: 'mod6-debug',
        section: 'basic',
        moduleId: 'mod-6',
        code: '6.2',
        title: 'Contador de votos con KeyError',
        kind: 'debug',
        kindLabel: 'Caza el bug',
        difficulty: 'Básico',
        conceptTitle: 'Conteo seguro en diccionarios con .get(clave, 0) + 1',
        microExplanation:
          'Ejecutar conteo[voto] += 1 intenta leer primero conteo[voto], lo cual dispara KeyError si la clave aún no existe. Reemplazarlo por conteo[voto] = conteo.get(voto, 0) + 1 inicializa en 0 y suma 1 en una sola línea segura.',
        statement:
          'La función contar_votos(votos) debe devolver un diccionario con la cantidad de votos recibidos por cada candidato. Ejecuta el código, inspecciona el KeyError y corrígelo usando .get(voto, 0) + 1.',
        rules: [
          'Usa conteo.get(voto, 0) + 1 para acumular cada voto sin lanzar KeyError.',
          'Devuelve el diccionario conteo con las frecuencias exactas.',
          'Si la lista votos está vacía, devuelve {}.',
        ],
        starterCode: `def contar_votos(votos):
    conteo = {}
    for voto in votos:
        conteo[voto] += 1
    return conteo


print(contar_votos(["Ana", "Luis", "Ana"]))`,
        tests: [
          {
            id: 'mod6-debug-t1',
            name: 'Conteo básico con repetidos',
            description: 'contar_votos(["Ana", "Luis", "Ana"]) debe devolver {"Ana": 2, "Luis": 1}.',
            actualExpr: 'contar_votos(["Ana", "Luis", "Ana"])',
            expectedExpr: '{"Ana": 2, "Luis": 1}',
          },
          {
            id: 'mod6-debug-t2',
            name: 'Varios candidatos con distintas frecuencias',
            description: 'contar_votos(["A", "B", "A", "C", "A"]) debe devolver {"A": 3, "B": 1, "C": 1}.',
            actualExpr: 'contar_votos(["A", "B", "A", "C", "A"])',
            expectedExpr: '{"A": 3, "B": 1, "C": 1}',
          },
          {
            id: 'mod6-debug-t3',
            name: 'Lista de votos vacía',
            description: 'contar_votos([]) debe devolver {}.',
            actualExpr: 'contar_votos([])',
            expectedExpr: '{}',
          },
        ],
      },
      {
        id: 'mod6-complete',
        section: 'basic',
        moduleId: 'mod-6',
        code: '6.3',
        title: 'Filtrar catálogo por precio con .items()',
        kind: 'complete',
        kindLabel: 'Completa la lógica',
        difficulty: 'Básico',
        conceptTitle: 'Iteración de pares clave-valor con dict.items()',
        microExplanation:
          'El método .items() permite recorrer un diccionario desempaquetando directamente cada clave y su valor: for producto, precio in catalogo.items():. Así evitas búsquedas repetidas por clave dentro del ciclo.',
        statement:
          'Completa los bloques TODO dentro de productos_premium(catalogo) recorriendo el diccionario {producto: precio} con .items() para devolver una lista con los nombres de los productos cuyo precio sea estrictamente mayor a 20.',
        rules: [
          'Itera sobre catalogo.items() para obtener producto y precio.',
          'Incluye únicamente productos con precio > 20 (si cuesta exactamente 20, no se incluye).',
          'Devuelve una lista con los nombres de los productos en el orden del diccionario.',
        ],
        starterCode: `def productos_premium(catalogo):
    premium = []

    # TODO 1: Recorre catalogo con .items() desempaquetando producto y precio
    # TODO 2: Agrega producto a premium solo si precio > 20

    return premium


print(productos_premium({"Mouse": 18, "Teclado": 45, "Monitor": 210}))`,
        tests: [
          {
            id: 'mod6-complete-t1',
            name: 'Catálogo mixto con productos mayores a 20',
            description: 'productos_premium({"Mouse": 18, "Teclado": 45, "Monitor": 210}) debe devolver ["Teclado", "Monitor"].',
            actualExpr: 'productos_premium({"Mouse": 18, "Teclado": 45, "Monitor": 210})',
            expectedExpr: '["Teclado", "Monitor"]',
          },
          {
            id: 'mod6-complete-t2',
            name: 'Límite estricto en precio igual a 20',
            description: 'productos_premium({"Cable": 20, "Funda": 15, "Dock": 20.5}) debe devolver ["Dock"].',
            actualExpr: 'productos_premium({"Cable": 20, "Funda": 15, "Dock": 20.5})',
            expectedExpr: '["Dock"]',
          },
          {
            id: 'mod6-complete-t3',
            name: 'Ningún producto supera 20',
            description: 'productos_premium({"Lápiz": 5, "Cuaderno": 12}) debe devolver [].',
            actualExpr: 'productos_premium({"Lápiz": 5, "Cuaderno": 12})',
            expectedExpr: '[]',
          },
        ],
      },
      {
        id: 'mod6-scratch-frecuencias',
        section: 'basic',
        moduleId: 'mod-6',
        code: '6.4',
        title: 'Contador de frecuencias normalizado',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Básico',
        conceptTitle: 'Normalización de claves y acumulación en diccionarios',
        microExplanation:
          'En un diccionario de Python, "Python" y "python" son claves distintas porque se distinguen mayúsculas y minúsculas. Normalizar cada palabra con .lower() antes de contar con .get(clave, 0) + 1 agrupa todas las variantes bajo una misma clave.',
        statement:
          'Escribe desde cero la función contar_frecuencias(palabras) que reciba una lista de strings, normalice cada palabra a minúsculas y devuelva un diccionario con el conteo de cada una.',
        rules: [
          'Convierte cada palabra a minúsculas con .lower() antes de acumularla.',
          'Devuelve un diccionario {palabra_en_minusculas: cantidad}.',
          'Si la lista está vacía, devuelve {}.',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: contar_frecuencias(palabras)

`,
        tests: [
          {
            id: 'mod6-scratch-frecuencias-t1',
            name: 'Agrupa variantes con distintas mayúsculas',
            description: 'contar_frecuencias(["Python", "python", "PYTHON", "datos"]) debe devolver {"python": 3, "datos": 1}.',
            actualExpr: 'contar_frecuencias(["Python", "python", "PYTHON", "datos"])',
            expectedExpr: '{"python": 3, "datos": 1}',
          },
          {
            id: 'mod6-scratch-frecuencias-t2',
            name: 'Múltiples palabras repetidas',
            description: 'contar_frecuencias(["Sol", "Luna", "sol", "Mar", "LUNA"]) debe devolver {"sol": 2, "luna": 2, "mar": 1}.',
            actualExpr: 'contar_frecuencias(["Sol", "Luna", "sol", "Mar", "LUNA"])',
            expectedExpr: '{"sol": 2, "luna": 2, "mar": 1}',
          },
          {
            id: 'mod6-scratch-frecuencias-t3',
            name: 'Lista vacía',
            description: 'contar_frecuencias([]) debe devolver {}.',
            actualExpr: 'contar_frecuencias([])',
            expectedExpr: '{}',
          },
        ],
      },
      {
        id: 'mod6-scratch-comunes',
        section: 'basic',
        moduleId: 'mod-6',
        code: '6.5',
        title: 'Clientes en común con conjuntos (set)',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Intermedio',
        conceptTitle: 'Intersección de conjuntos (&) y ordenamiento con sorted()',
        microExplanation:
          'La intersección de dos conjuntos set(lista_a) & set(lista_b) obtiene en una sola operación los elementos presentes en ambos grupos sin duplicados. Como los sets no mantienen orden, envolver el resultado en sorted(...) devuelve una lista ordenada alfabéticamente.',
        statement:
          'Escribe desde cero la función clientes_en_comun(lista_a, lista_b) que use conjuntos (set) para devolver una lista ordenada alfabéticamente con los clientes que aparecen en ambas listas, sin duplicados.',
        rules: [
          'Convierte ambas listas a set y calcula su intersección (& o .intersection()).',
          'Devuelve el resultado como una lista ordenada alfabéticamente con sorted(...).',
          'Si no hay clientes en común, devuelve [].',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: clientes_en_comun(lista_a, lista_b)

`,
        tests: [
          {
            id: 'mod6-scratch-comunes-t1',
            name: 'Elimina duplicados y ordena alfabéticamente',
            description: 'clientes_en_comun(["Luis", "Ana", "Sofía", "Ana"], ["Sofía", "Carlos", "Ana", "Sofía"]) debe devolver ["Ana", "Sofía"].',
            actualExpr: 'clientes_en_comun(["Luis", "Ana", "Sofía", "Ana"], ["Sofía", "Carlos", "Ana", "Sofía"])',
            expectedExpr: '["Ana", "Sofía"]',
          },
          {
            id: 'mod6-scratch-comunes-t2',
            name: 'Grupos sin coincidencias',
            description: 'clientes_en_comun(["Pedro", "Marta"], ["Lucía", "Diego"]) debe devolver [].',
            actualExpr: 'clientes_en_comun(["Pedro", "Marta"], ["Lucía", "Diego"])',
            expectedExpr: '[]',
          },
          {
            id: 'mod6-scratch-comunes-t3',
            name: 'Todos los clientes coinciden en distinto orden',
            description: 'clientes_en_comun(["Zoe", "Beto", "Alba"], ["Alba", "Zoe", "Beto"]) debe devolver ["Alba", "Beto", "Zoe"].',
            actualExpr: 'clientes_en_comun(["Zoe", "Beto", "Alba"], ["Alba", "Zoe", "Beto"])',
            expectedExpr: '["Alba", "Beto", "Zoe"]',
          },
        ],
      },
    ],
  },
  {
    id: 'mod-7',
    number: 7,
    title: 'Funciones y List Comprehensions',
    summary: 'Domina def, argumentos por defecto, return frente a print(), alcance de variables (scope) y list comprehensions con condición.',
    status: 'available',
    exercises: [
      {
        id: 'mod7-predict',
        section: 'basic',
        moduleId: 'mod-7',
        code: '7.1',
        title: 'Scope local vs global y retorno implícito None',
        kind: 'predict',
        kindLabel: 'Predice la salida',
        difficulty: 'Inicial',
        conceptTitle: 'Alcance de variables (scope) y funciones sin return',
        microExplanation:
          'Asignar una variable dentro de una función crea una variable local independiente que no modifica la variable global del mismo nombre. Además, toda función en Python sin sentencia return devuelve None automáticamente.',
        statement:
          'Analiza mentalmente el código del editor y escribe abajo la salida exacta que imprimirá en consola. Luego pulsa «Evaluar Tests» para verificar tu predicción ejecutando Python real.',
        rules: [
          'precio = 80 dentro de aplicar_promo() solo existe en el ámbito local de esa función.',
          'Al no existir un return en aplicar_promo(), resultado recibe None.',
          'Respeta las mayúsculas en None y el separador "|" sin espacios extra.',
        ],
        starterCode: `precio = 100

def aplicar_promo():
    precio = 80

resultado = aplicar_promo()
print(f"{precio}|{resultado}")`,
        expectedStdout: '100|None',
        tests: [
          {
            id: 'mod7-predict-t1',
            name: 'Salida exacta completa',
            description: 'Tu predicción coincide exactamente con la salida estándar de Python.',
            actualExpr: '__prediction__.strip()',
            expectedExpr: '__actual_stdout__.strip()',
          },
          {
            id: 'mod7-predict-t2',
            name: 'Variable global sin modificar (scope)',
            description: 'La primera sección conserva el valor global 100.',
            actualExpr: '__prediction__.strip().split("|")[0]',
            expectedExpr: '__actual_stdout__.strip().split("|")[0]',
          },
          {
            id: 'mod7-predict-t3',
            name: 'Retorno implícito sin return',
            description: 'La segunda sección refleja None.',
            actualExpr: '__prediction__.strip().split("|")[-1] if "|" in __prediction__ else ""',
            expectedExpr: '__actual_stdout__.strip().split("|")[-1]',
          },
        ],
      },
      {
        id: 'mod7-debug',
        section: 'basic',
        moduleId: 'mod-7',
        code: '7.2',
        title: 'print() en lugar de return provoca TypeError',
        kind: 'debug',
        kindLabel: 'Caza el bug',
        difficulty: 'Básico',
        conceptTitle: 'Diferencia entre print() y return en funciones',
        microExplanation:
          'print() solo muestra texto en la consola, pero hace que la función devuelva None. Si necesitas reutilizar el resultado en cálculos posteriores como calcular_descuento(100) + 5, debes devolver el valor con return.',
        statement:
          'La función calcular_descuento(precio, porcentaje=10) imprime el precio con descuento en vez de retornarlo, provocando un TypeError al sumarle 5. Ejecuta el código, inspecciona el error y corrige la función.',
        rules: [
          'Mantén el parámetro por defecto porcentaje=10.',
          'Reemplaza print(...) por return para devolver el float redondeado a 2 decimales.',
          'Verifica que total = calcular_descuento(100) + 5 se ejecute sin errores y valga 95.0.',
        ],
        starterCode: `def calcular_descuento(precio, porcentaje=10):
    final = precio * (1 - porcentaje / 100)
    print(round(final, 2))


total = calcular_descuento(100) + 5
print(total)`,
        tests: [
          {
            id: 'mod7-debug-t1',
            name: 'Descuento con porcentaje por defecto (10%)',
            description: 'calcular_descuento(100) debe devolver 90.0.',
            actualExpr: 'calcular_descuento(100)',
            expectedExpr: '90.0',
          },
          {
            id: 'mod7-debug-t2',
            name: 'Reutilización del valor retornado en una suma',
            description: 'calcular_descuento(100) + 5 debe devolver 95.0 sin TypeError.',
            actualExpr: 'calcular_descuento(100) + 5',
            expectedExpr: '95.0',
          },
          {
            id: 'mod7-debug-t3',
            name: 'Descuento con porcentaje personalizado (25%)',
            description: 'calcular_descuento(200, 25) debe devolver 150.0.',
            actualExpr: 'calcular_descuento(200, 25)',
            expectedExpr: '150.0',
          },
        ],
      },
      {
        id: 'mod7-complete',
        section: 'basic',
        moduleId: 'mod-7',
        code: '7.3',
        title: 'Cuadrados de pares con list comprehension',
        kind: 'complete',
        kindLabel: 'Completa la lógica',
        difficulty: 'Básico',
        conceptTitle: 'List comprehension con transformación y filtro [expr for x in ... if cond]',
        microExplanation:
          'Una list comprehension condensa en una sola línea un ciclo for, un filtro if y la creación de la lista nueva: [n ** 2 for n in numeros if n % 2 == 0]. Es más legible y concisa que construir la lista con .append().',
        statement:
          'Completa el bloque TODO dentro de cuadrados_pares(numeros) usando una list comprehension que devuelva los cuadrados (n ** 2) únicamente de los números pares.',
        rules: [
          'Usa la sintaxis [expresion for n in numeros if condicion].',
          'Un número es par cuando n % 2 == 0 (incluye 0 y pares negativos).',
          'Si no hay números pares, la función debe devolver [].',
        ],
        starterCode: `def cuadrados_pares(numeros):
    # TODO: Devuelve los cuadrados de los números pares usando una list comprehension
    return []


print(cuadrados_pares([1, 2, 3, 4, 5, 6]))`,
        tests: [
          {
            id: 'mod7-complete-t1',
            name: 'Secuencia mixta de pares e impares',
            description: 'cuadrados_pares([1, 2, 3, 4, 5, 6]) debe devolver [4, 16, 36].',
            actualExpr: 'cuadrados_pares([1, 2, 3, 4, 5, 6])',
            expectedExpr: '[4, 16, 36]',
          },
          {
            id: 'mod7-complete-t2',
            name: 'Lista solo con impares',
            description: 'cuadrados_pares([1, 3, 5, 7]) debe devolver [].',
            actualExpr: 'cuadrados_pares([1, 3, 5, 7])',
            expectedExpr: '[]',
          },
          {
            id: 'mod7-complete-t3',
            name: 'Pares negativos y cero',
            description: 'cuadrados_pares([-4, 0, 3, 2]) debe devolver [16, 0, 4].',
            actualExpr: 'cuadrados_pares([-4, 0, 3, 2])',
            expectedExpr: '[16, 0, 4]',
          },
        ],
      },
      {
        id: 'mod7-scratch-impuesto',
        section: 'basic',
        moduleId: 'mod-7',
        code: '7.4',
        title: 'Calculadora de impuesto con valor por defecto',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Básico',
        conceptTitle: 'Parámetros por defecto en def y retorno redondeado',
        microExplanation:
          'Definir un parámetro por defecto como def aplicar_impuesto(monto, tasa=0.16): permite llamar a la función con uno o dos argumentos. Si no se pasa tasa, Python usa 0.16 automáticamente.',
        statement:
          'Escribe desde cero la función aplicar_impuesto(monto, tasa=0.16) que utilice el argumento por defecto tasa=0.16 y devuelva el monto final con impuesto redondeado a 2 decimales.',
        rules: [
          'Define la firma exacta: def aplicar_impuesto(monto, tasa=0.16):.',
          'Calcula el monto final como monto * (1 + tasa).',
          'Devuelve el resultado redondeado a 2 decimales usando round(..., 2).',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: aplicar_impuesto(monto, tasa=0.16)

`,
        tests: [
          {
            id: 'mod7-scratch-impuesto-t1',
            name: 'Usa tasa por defecto de 16%',
            description: 'aplicar_impuesto(100) debe devolver 116.0.',
            actualExpr: 'aplicar_impuesto(100)',
            expectedExpr: '116.0',
          },
          {
            id: 'mod7-scratch-impuesto-t2',
            name: 'Redondeo a 2 decimales con tasa por defecto',
            description: 'aplicar_impuesto(49.99) debe devolver 57.99.',
            actualExpr: 'aplicar_impuesto(49.99)',
            expectedExpr: '57.99',
          },
          {
            id: 'mod7-scratch-impuesto-t3',
            name: 'Sobrescribe el parámetro por defecto',
            description: 'aplicar_impuesto(250, 0.08) debe devolver 270.0.',
            actualExpr: 'aplicar_impuesto(250, 0.08)',
            expectedExpr: '270.0',
          },
        ],
      },
      {
        id: 'mod7-scratch-correos',
        section: 'basic',
        moduleId: 'mod-7',
        code: '7.5',
        title: 'Limpieza de correos con list comprehension',
        kind: 'scratch',
        kindLabel: 'Reto desde cero',
        difficulty: 'Intermedio',
        conceptTitle: 'Transformación de strings y filtrado en una list comprehension',
        microExplanation:
          'En una list comprehension puedes encadenar métodos de string en la expresión de salida y filtrar al final con if: [c.strip().lower() for c in lista if "@" in c]. Solo los elementos que pasan el if se transforman e incluyen.',
        statement:
          'Escribe desde cero la función limpiar_correos(lista) usando una list comprehension que reciba una lista de strings, descarte los que no contengan "@" y devuelva los válidos sin espacios sobrantes y en minúsculas.',
        rules: [
          'Descarta cualquier string que no contenga el carácter "@".',
          'Limpia espacios, tabulaciones y saltos de línea en los extremos con .strip() y convierte a minúsculas con .lower().',
          'Resuélvelo mediante una list comprehension y devuelve la nueva lista.',
        ],
        starterCode: `# Escribe tu solución desde cero aquí.
# Define la función: limpiar_correos(lista)

`,
        tests: [
          {
            id: 'mod7-scratch-correos-t1',
            name: 'Filtra inválidos y normaliza correos válidos',
            description: 'limpiar_correos(["  Ana@Mail.COM ", "invalido.com", "Luis@Py.IO\\n"]) debe devolver ["ana@mail.com", "luis@py.io"].',
            actualExpr: 'limpiar_correos(["  Ana@Mail.COM ", "invalido.com", "Luis@Py.IO\\n"])',
            expectedExpr: '["ana@mail.com", "luis@py.io"]',
          },
          {
            id: 'mod7-scratch-correos-t2',
            name: 'Ningún elemento contiene "@"',
            description: 'limpiar_correos(["sin-arroba", "   ", "texto"]) debe devolver [].',
            actualExpr: 'limpiar_correos(["sin-arroba", "   ", "texto"])',
            expectedExpr: '[]',
          },
          {
            id: 'mod7-scratch-correos-t3',
            name: 'Correo con tabulaciones y mayúsculas',
            description: 'limpiar_correos(["\\tVENTAS@EMPRESA.ORG  "]) debe devolver ["ventas@empresa.org"].',
            actualExpr: 'limpiar_correos(["\\tVENTAS@EMPRESA.ORG  "])',
            expectedExpr: '["ventas@empresa.org"]',
          },
        ],
      },
    ],
  },
];

export const ALL_MODULE_EXERCISES = MODULES.flatMap((m) => m.exercises);
