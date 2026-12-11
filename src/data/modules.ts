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
    title: 'Control de flujo y condicionales',
    summary: 'Decisiones anidadas, cláusulas de guarda y clasificación de rangos.',
    status: 'coming_soon',
    exercises: [],
  },
  {
    id: 'mod-3',
    number: 3,
    title: 'Ciclos e iteración efectiva',
    summary: 'Recorridos con for, while, acumuladores, enumerate y control con break/continue.',
    status: 'coming_soon',
    exercises: [],
  },
  {
    id: 'mod-4',
    number: 4,
    title: 'Listas, tuplas y slicing',
    summary: 'Transformación de secuencias, mutabilidad, desempaquetado y comprensiones.',
    status: 'coming_soon',
    exercises: [],
  },
  {
    id: 'mod-5',
    number: 5,
    title: 'Diccionarios y conjuntos',
    summary: 'Indexación O(1), agrupación por clave, deduplicación y cruces de datos.',
    status: 'coming_soon',
    exercises: [],
  },
  {
    id: 'mod-6',
    number: 6,
    title: 'Funciones, scope y modularidad',
    summary: 'Diseño de funciones puras, parámetros por defecto y descomposición limpia.',
    status: 'coming_soon',
    exercises: [],
  },
  {
    id: 'mod-7',
    number: 7,
    title: 'Errores y limpieza de strings',
    summary: 'Validación defensiva con try/except y normalización de textos reales.',
    status: 'coming_soon',
    exercises: [],
  },
];

export const ALL_MODULE_EXERCISES = MODULES.flatMap((m) => m.exercises);
