import type { PracticeItem } from '../types/curriculum';

export const BUSINESS_CASES: PracticeItem[] = [
  {
    id: 'biz-sales-kpis',
    section: 'business',
    code: 'Caso 01',
    title: 'Limpieza y KPIs de ventas multicanal',
    kindLabel: 'Caso de Negocio · Nivel Extremo',
    difficulty: 'Extremo',
    conceptTitle: 'Pipeline de saneamiento y agregación en Python puro',
    businessContext:
      'Eres analista de datos en una cadena retail multicanal. El ERP acaba de exportar un lote de ventas crudas con espacios sobrantes, mayúsculas mezcladas, tildes inconsistentes en categorías, precios formateados como texto con símbolo de moneda, pedidos cancelados y órdenes duplicadas por reintentos de red. Dirección necesita un reporte limpio de KPIs usando únicamente Python puro.',
    microExplanation:
      'En entornos reales, el 80% de los errores silenciosos ocurren antes de calcular un KPI: un duplicado no filtrado infla ingresos, una tilde divide la misma categoría en dos filas y un lote sin ventas válidas provoca ZeroDivisionError.',
    statement:
      'Implementa analizar_ventas(registros) recibiendo una lista de diccionarios con claves "order_id", "categoria", "estado", "precio_unitario" y "cantidad". Devuelve un diccionario con los 6 KPIs exactos tras limpiar y validar los datos.',
    rules: [
      'Deduplicación: normaliza order_id con strip().upper(). Si un order_id ya apareció antes en registros, descarta el duplicado y suma 1 a "pedidos_descartados".',
      'Estado válido: normaliza estado con strip().lower(). Solo cuentan "completado" y "pagado"; cualquier otro estado se descarta.',
      'Limpieza numérica: precio_unitario puede venir como int, float o str con espacios, "$" o "," (ej. " $1,250.50 "). Si no es convertible o <= 0, descarta. cantidad debe ser entera/numérica > 0 (rechaza bool o texto no numérico).',
      'Categoría normalizada: strip(), minúsculas y reemplaza vocales acentuadas (á->a, é->e, í->i, ó->o, ú->u). Si queda vacía, usa "sin_categoria".',
      'Retorna exactamente: {"ingresos_totales": float(2 dec), "ticket_promedio": float(2 dec), "pedidos_validos": int, "pedidos_descartados": int, "ingresos_por_categoria": dict, "categoria_lider": str | None}.',
      'Si no hay pedidos válidos: ingresos_totales = 0.0, ticket_promedio = 0.0, ingresos_por_categoria = {} y categoria_lider = None. En empate de ingresos, elige la categoría primera en orden alfabético.',
    ],
    starterCode: `def analizar_ventas(registros):
    # Implementa el pipeline de limpieza, deduplicación y cálculo de KPIs
    # usando únicamente Python puro (listas, dicts, strings, ciclos y condicionales).
    pass


# Datos "sucios" de muestra para probar en consola
muestra_ventas = [
    {"order_id": " ord-001 ", "categoria": "  Electrónica ", "estado": "Completado", "precio_unitario": "$1,200.50", "cantidad": 1},
    {"order_id": "ORD-002", "categoria": "electronica", "estado": "PAGADO ", "precio_unitario": 300, "cantidad": 2},
    {"order_id": "ORD-001", "categoria": "ELECTRONICA", "estado": "pagado", "precio_unitario": 1200.5, "cantidad": 1},
    {"order_id": "ORD-003", "categoria": "Hogar", "estado": "Cancelado", "precio_unitario": "450.00", "cantidad": 1},
    {"order_id": "ORD-004", "categoria": " hogar ", "estado": "completado", "precio_unitario": "250.00", "cantidad": 2},
    {"order_id": "ORD-005", "categoria": "Oficina", "estado": "pagado", "precio_unitario": "N/A", "cantidad": 3},
]

print(analizar_ventas(muestra_ventas))`,
    architectureHints: [
      {
        title: '1. Helpers puros de normalización',
        detail:
          'Crea dos funciones pequeñas internas: una para limpiar strings de categoría (recorriendo un diccionario de tildes {"á": "a", ...}) y otra para parsear precio_unitario y cantidad dentro de try/except devolviendo None si son inválidos o booleanos.',
      },
      {
        title: '2. Deduplicación antes de sumar',
        detail:
          'Mantén un conjunto ordenes_vistas = set(). Para cada registro, normaliza order_id; si ya está en ordenes_vistas, incrementa pedidos_descartados y haz continue. Si no está, añádelo a ordenes_vistas antes de validar estado y montos.',
      },
      {
        title: '3. Agregación y desempate determinista',
        detail:
          'Acumula ingresos por categoría sin redondear en cada paso y redondea a 2 decimales al construir el diccionario final. Para categoria_lider, ordena los pares por (-monto, categoria) o recorre las claves ordenadas alfabéticamente.',
      },
    ],
    tests: [
      {
        id: 'biz1-t1',
        name: 'Lote sucio principal con duplicados, moneda y cancelados',
        description:
          'Normaliza "Electrónica"/"electronica", descarta duplicado ORD-001, cancelado ORD-003 y precio "N/A" ORD-005.',
        actualExpr: `analizar_ventas([
    {"order_id": " ord-001 ", "categoria": "  Electrónica ", "estado": "Completado", "precio_unitario": "$1,200.50", "cantidad": 1},
    {"order_id": "ORD-002", "categoria": "electronica", "estado": "PAGADO ", "precio_unitario": 300, "cantidad": 2},
    {"order_id": "ORD-001", "categoria": "ELECTRONICA", "estado": "pagado", "precio_unitario": 1200.5, "cantidad": 1},
    {"order_id": "ORD-003", "categoria": "Hogar", "estado": "Cancelado", "precio_unitario": "450.00", "cantidad": 1},
    {"order_id": "ORD-004", "categoria": " hogar ", "estado": "completado", "precio_unitario": "250.00", "cantidad": 2},
    {"order_id": "ORD-005", "categoria": "Oficina", "estado": "pagado", "precio_unitario": "N/A", "cantidad": 3},
])`,
        expectedExpr: `{
    "ingresos_totales": 2300.5,
    "ticket_promedio": 766.83,
    "pedidos_validos": 3,
    "pedidos_descartados": 3,
    "ingresos_por_categoria": {"electronica": 1800.5, "hogar": 500.0},
    "categoria_lider": "electronica",
}`,
      },
      {
        id: 'biz1-t2',
        name: 'Consolidación de tildes y desempate alfabético de líder',
        description:
          'Unifica "Cómputo" y "computo", y desempata alfabéticamente cuando dos categorías empatan en ingresos.',
        actualExpr: `analizar_ventas([
    {"order_id": "A1", "categoria": "Música", "estado": "pagado", "precio_unitario": 100, "cantidad": 2},
    {"order_id": "A2", "categoria": " Cómputo ", "estado": "completado", "precio_unitario": "100.00", "cantidad": 1},
    {"order_id": "A3", "categoria": "COMPUTO", "estado": "pagado", "precio_unitario": "$100", "cantidad": 1},
])`,
        expectedExpr: `{
    "ingresos_totales": 400.0,
    "ticket_promedio": 133.33,
    "pedidos_validos": 3,
    "pedidos_descartados": 0,
    "ingresos_por_categoria": {"musica": 200.0, "computo": 200.0},
    "categoria_lider": "computo",
}`,
      },
      {
        id: 'biz1-t3',
        name: 'Caso borde oculto: lote vacío o sin pedidos válidos',
        description: 'Debe evitar ZeroDivisionError y devolver estructura limpia cuando nada es válido.',
        hidden: true,
        actualExpr: `(analizar_ventas([]), analizar_ventas([
    {"order_id": "X1", "categoria": "Libros", "estado": "cancelado", "precio_unitario": 50, "cantidad": 2},
    {"order_id": "X2", "categoria": "Libros", "estado": "pagado", "precio_unitario": -10, "cantidad": 1},
]))`,
        expectedExpr: `(
    {
        "ingresos_totales": 0.0,
        "ticket_promedio": 0.0,
        "pedidos_validos": 0,
        "pedidos_descartados": 0,
        "ingresos_por_categoria": {},
        "categoria_lider": None,
    },
    {
        "ingresos_totales": 0.0,
        "ticket_promedio": 0.0,
        "pedidos_validos": 0,
        "pedidos_descartados": 2,
        "ingresos_por_categoria": {},
        "categoria_lider": None,
    },
)`,
      },
      {
        id: 'biz1-t4',
        name: 'Caso borde oculto: categoría vacía, cantidades inválidas y duplicado tras cancelación',
        description: 'Verifica manejo de textos vacíos, cantidades <= 0/booleanas y order_id repetido.',
        hidden: true,
        actualExpr: `analizar_ventas([
    {"order_id": "D1", "categoria": "   ", "estado": "pagado", "precio_unitario": " 50.25 ", "cantidad": "2"},
    {"order_id": "D2", "categoria": "Salud", "estado": "cancelado", "precio_unitario": 100, "cantidad": 1},
    {"order_id": "d2 ", "categoria": "Salud", "estado": "pagado", "precio_unitario": 100, "cantidad": 1},
    {"order_id": "D3", "categoria": "Salud", "estado": "pagado", "precio_unitario": 40, "cantidad": 0},
    {"order_id": "D4", "categoria": "Salud", "estado": "pagado", "precio_unitario": 40, "cantidad": True},
])`,
        expectedExpr: `{
    "ingresos_totales": 100.5,
    "ticket_promedio": 100.5,
    "pedidos_validos": 1,
    "pedidos_descartados": 4,
    "ingresos_por_categoria": {"sin_categoria": 100.5},
    "categoria_lider": "sin_categoria",
}`,
      },
    ],
  },
  {
    id: 'biz-insurance-audit',
    section: 'business',
    code: 'Caso 02',
    title: 'Auditoría de reclamos de aseguradora',
    kindLabel: 'Caso de Negocio · Nivel Extremo',
    difficulty: 'Extremo',
    conceptTitle: 'Scoring de riesgo por cliente y detección de anomalías',
    businessContext:
      'Formas parte del equipo de auditoría y prevención de fraude de una aseguradora. Cada cierre semanal recibes un archivo con reclamos reportados por clientes. Debes calcular el monto real aprobado respetando deducibles, topes de cobertura y documentación, detectar anomalías operativas o sospechosas y clasificar el nivel de riesgo de cada cliente.',
    microExplanation:
      'Los sistemas de liquidación combinan dos niveles de análisis en paralelo: reglas por transacción (aprobación, deducible, tope y anomalías) y agregación por entidad (historial acumulado del cliente para asignar riesgo).',
    statement:
      'Implementa auditar_reclamos(reclamos) recibiendo una lista de diccionarios con claves "reclamo_id", "cliente_id", "monto", "deducible", "tope", "dias_poliza" y "docs_completos". Devuelve el diccionario de auditoría con las 4 métricas exactas.',
    rules: [
      'Normaliza reclamo_id y cliente_id con strip().upper().',
      'Si monto no es un número real (int/float, excluyendo bool) o es <= 0, registra {"reclamo_id": rid, "motivo": "monto_invalido"} en "anomalias" y omite ese reclamo del resto de cálculos y del conteo del cliente.',
      'Para reclamos con monto > 0: si dias_poliza < 15 y monto > 2000, registra {"reclamo_id": rid, "motivo": "reclamo_temprano"} en "anomalias".',
      'Liquidación del reclamo válido: si docs_completos es False, aprobado = 0.0 y suma 1 a "pendientes_documentacion". Si es True, aprobado = round(min(max(0.0, monto - deducible), tope), 2).',
      'Riesgo por cliente (solo clientes con al menos 1 reclamo de monto > 0): "ALTO" si tiene al menos una anomalía "reclamo_temprano" O acumula >= 3 reclamos válidos O su suma reclamada > 10000; "MEDIO" si no es ALTO y tiene 2 reclamos válidos O suma reclamada > 4000; "BAJO" en otro caso.',
      'Retorna exactamente: {"total_aprobado": float(2 dec), "pendientes_documentacion": int, "riesgo_por_cliente": dict, "anomalias": list}.',
    ],
    starterCode: `def auditar_reclamos(reclamos):
    # Calcula montos aprobados, pendientes de documentación,
    # clasificación de riesgo por cliente y lista de anomalías.
    pass


# Datos "sucios" de muestra para probar en consola
muestra_reclamos = [
    {"reclamo_id": " r-101 ", "cliente_id": " cli-01", "monto": 3500, "deducible": 500, "tope": 2500, "dias_poliza": 120, "docs_completos": True},
    {"reclamo_id": "R-102", "cliente_id": "CLI-01 ", "monto": 1200, "deducible": 200, "tope": 2000, "dias_poliza": 150, "docs_completos": False},
    {"reclamo_id": "R-103", "cliente_id": "cli-02", "monto": 2500, "deducible": 300, "tope": 3000, "dias_poliza": 10, "docs_completos": True},
    {"reclamo_id": "R-104", "cliente_id": "CLI-03", "monto": -150, "deducible": 100, "tope": 1000, "dias_poliza": 90, "docs_completos": True},
]

print(auditar_reclamos(muestra_reclamos))`,
    architectureHints: [
      {
        title: '1. Validación estricta de montos en Python',
        detail:
          'Recuerda que en Python isinstance(True, int) es True. Valida con isinstance(monto, (int, float)) and not isinstance(monto, bool) and monto > 0 antes de operar.',
      },
      {
        title: '2. Estado acumulado por cliente',
        detail:
          'Guarda en un diccionario por cliente_id normalizado: conteo de reclamos válidos, suma de montos reclamados (no aprobados) y un booleano indicando si disparó "reclamo_temprano".',
      },
      {
        title: '3. Liquidación acotada en dos límites',
        detail:
          'Aplica primero max(0.0, monto - deducible) para evitar pagos negativos cuando el deducible supera al reclamo, y luego min(base, tope) para respetar el límite de cobertura.',
      },
    ],
    tests: [
      {
        id: 'biz2-t1',
        name: 'Cartera mixta: tope, deducible, docs pendientes y anomalías',
        description:
          'Evalúa liquidación con tope (CLI-01), reclamo temprano (CLI-02) y monto negativo inválido (CLI-03).',
        actualExpr: `auditar_reclamos([
    {"reclamo_id": " r-101 ", "cliente_id": " cli-01", "monto": 3500, "deducible": 500, "tope": 2500, "dias_poliza": 120, "docs_completos": True},
    {"reclamo_id": "R-102", "cliente_id": "CLI-01 ", "monto": 1200, "deducible": 200, "tope": 2000, "dias_poliza": 150, "docs_completos": False},
    {"reclamo_id": "R-103", "cliente_id": "cli-02", "monto": 2500, "deducible": 300, "tope": 3000, "dias_poliza": 10, "docs_completos": True},
    {"reclamo_id": "R-104", "cliente_id": "CLI-03", "monto": -150, "deducible": 100, "tope": 1000, "dias_poliza": 90, "docs_completos": True},
])`,
        expectedExpr: `{
    "total_aprobado": 4700.0,
    "pendientes_documentacion": 1,
    "riesgo_por_cliente": {"CLI-01": "MEDIO", "CLI-02": "ALTO"},
    "anomalias": [
        {"reclamo_id": "R-103", "motivo": "reclamo_temprano"},
        {"reclamo_id": "R-104", "motivo": "monto_invalido"},
    ],
}`,
      },
      {
        id: 'biz2-t2',
        name: 'Clasificación de riesgo por frecuencia y monto acumulado',
        description:
          'Clasifica ALTO por >= 3 reclamos (CLI-A), ALTO por > 10000 (CLI-B), MEDIO por > 4000 (CLI-C) y BAJO (CLI-D).',
        actualExpr: `auditar_reclamos([
    {"reclamo_id": "C1", "cliente_id": "cli-a", "monto": 500, "deducible": 100, "tope": 1000, "dias_poliza": 40, "docs_completos": True},
    {"reclamo_id": "C2", "cliente_id": "CLI-A", "monto": 600, "deducible": 100, "tope": 1000, "dias_poliza": 60, "docs_completos": True},
    {"reclamo_id": "C3", "cliente_id": " cli-a ", "monto": 700, "deducible": 100, "tope": 1000, "dias_poliza": 80, "docs_completos": True},
    {"reclamo_id": "C4", "cliente_id": "CLI-B", "monto": 10500, "deducible": 500, "tope": 8000, "dias_poliza": 200, "docs_completos": True},
    {"reclamo_id": "C5", "cliente_id": "CLI-C", "monto": 4200, "deducible": 200, "tope": 5000, "dias_poliza": 15, "docs_completos": True},
    {"reclamo_id": "C6", "cliente_id": "CLI-D", "monto": 1500, "deducible": 250, "tope": 2000, "dias_poliza": 10, "docs_completos": True},
])`,
        expectedExpr: `{
    "total_aprobado": 14750.0,
    "pendientes_documentacion": 0,
    "riesgo_por_cliente": {
        "CLI-A": "ALTO",
        "CLI-B": "ALTO",
        "CLI-C": "MEDIO",
        "CLI-D": "BAJO",
    },
    "anomalias": [],
}`,
      },
      {
        id: 'biz2-t3',
        name: 'Caso borde oculto: deducible mayor al monto y tipos corruptos',
        description: 'Nunca aprueba montos negativos y detecta montos en texto o booleanos como monto_invalido.',
        hidden: true,
        actualExpr: `auditar_reclamos([
    {"reclamo_id": "E1", "cliente_id": "CLI-X", "monto": 300, "deducible": 500, "tope": 1000, "dias_poliza": 50, "docs_completos": True},
    {"reclamo_id": "E2", "cliente_id": "CLI-Y", "monto": "500", "deducible": 50, "tope": 1000, "dias_poliza": 50, "docs_completos": True},
    {"reclamo_id": "E3", "cliente_id": "CLI-Z", "monto": True, "deducible": 0, "tope": 1000, "dias_poliza": 50, "docs_completos": True},
])`,
        expectedExpr: `{
    "total_aprobado": 0.0,
    "pendientes_documentacion": 0,
    "riesgo_por_cliente": {"CLI-X": "BAJO"},
    "anomalias": [
        {"reclamo_id": "E2", "motivo": "monto_invalido"},
        {"reclamo_id": "E3", "motivo": "monto_invalido"},
    ],
}`,
      },
      {
        id: 'biz2-t4',
        name: 'Caso borde oculto: lista vacía y reclamos válidos sin documentación',
        description: 'Maneja entrada vacía y clasifica riesgo aunque todos los reclamos queden pendientes de documentación.',
        hidden: true,
        actualExpr: `(auditar_reclamos([]), auditar_reclamos([
    {"reclamo_id": "F1", "cliente_id": "CLI-W", "monto": 3000, "deducible": 100, "tope": 5000, "dias_poliza": 5, "docs_completos": False},
    {"reclamo_id": "F2", "cliente_id": "CLI-W", "monto": 2000, "deducible": 100, "tope": 5000, "dias_poliza": 40, "docs_completos": False},
]))`,
        expectedExpr: `(
    {
        "total_aprobado": 0.0,
        "pendientes_documentacion": 0,
        "riesgo_por_cliente": {},
        "anomalias": [],
    },
    {
        "total_aprobado": 0.0,
        "pendientes_documentacion": 2,
        "riesgo_por_cliente": {"CLI-W": "ALTO"},
        "anomalias": [{"reclamo_id": "F1", "motivo": "reclamo_temprano"}],
    },
)`,
      },
    ],
  },
];
