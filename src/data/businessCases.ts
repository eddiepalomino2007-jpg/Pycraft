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
  {
    id: 'biz-saas-churn-mrr',
    section: 'business',
    code: 'Caso 03',
    title: 'Análisis de Churn y MRR en Suscripciones',
    kindLabel: 'Caso de Negocio · Nivel Extremo',
    difficulty: 'Extremo',
    conceptTitle: 'Deduplicación temporal, MRR y cálculo seguro de tasa de cancelación',
    businessContext:
      'Trabajas en el equipo de Revenue Operations de una plataforma SaaS B2B. El historial exportado de facturación contiene múltiples eventos por cliente en orden cronológico, nombres de planes con espacios y mayúsculas inconsistentes, y montos corruptos (None o negativos). Finanzas necesita el MRR activo real, la distribución por plan y el churn rate exacto.',
    microExplanation:
      'En modelos de suscripción, deduplicar conservando el registro más reciente cambia por completo el MRR: un cliente que canceló o se reactivó debe reflejar únicamente su último estado, y una cartera sin clientes válidos nunca debe disparar ZeroDivisionError.',
    statement:
      'Implementa analizar_suscripciones(registros) recibiendo una lista cronológica de diccionarios con claves "cliente_id", "plan", "monto_mensual" y "estado". Devuelve el diccionario consolidado con las 4 métricas exactas.',
    rules: [
      'Normalización: limpia cliente_id con strip().upper(), y plan y estado con strip().lower(). Descarta registros con cliente_id vacío.',
      'Deduplicación (último registro gana): recorre registros en orden y conserva únicamente el registro más reciente para cada cliente_id normalizado.',
      'Validación del estado final del cliente: estado debe estar en {"activo", "cancelado", "pausado"} y monto_mensual debe ser int/float (excluyendo bool) mayor que 0; si no cumple, descarta a ese cliente. Si plan queda vacío, usa "sin_plan".',
      'Calcula "mrr_total" sumando monto_mensual solo de clientes finales con estado == "activo" (float redondeado a 2 decimales).',
      'Calcula "conteo_por_plan" contando todos los clientes válidos finales por plan normalizado, y "churn_rate" como round((cancelados / clientes_validos) * 100, 2) o 0.0 si clientes_validos == 0.',
      'Retorna exactamente: {"mrr_total": float(2 dec), "conteo_por_plan": dict, "churn_rate": float(2 dec), "clientes_validos": int}.',
    ],
    starterCode: `def analizar_suscripciones(registros):
    # Deduplica por cliente_id conservando el registro más reciente,
    # valida montos y estados, y calcula MRR, conteo por plan y churn rate.
    pass


# Datos "sucios" de muestra para probar en consola
muestra_suscripciones = [
    {"cliente_id": " c-01 ", "plan": "  Pro ", "monto_mensual": 49.0, "estado": "activo"},
    {"cliente_id": "C-02", "plan": "BASICO", "monto_mensual": 19.5, "estado": "ACTIVO"},
    {"cliente_id": "C-01", "plan": "pro", "monto_mensual": 59.0, "estado": "cancelado"},
    {"cliente_id": "c-03", "plan": " Enterprise ", "monto_mensual": 199.0, "estado": "Pausado"},
    {"cliente_id": "C-04", "plan": "pro", "monto_mensual": 49.0, "estado": "activo"},
    {"cliente_id": "C-05", "plan": "Basico", "monto_mensual": None, "estado": "activo"},
    {"cliente_id": "C-06", "plan": "Pro", "monto_mensual": -20, "estado": "cancelado"},
]

print(analizar_suscripciones(muestra_suscripciones))`,
    architectureHints: [
      {
        title: '1. Separar deduplicación de validación',
        detail:
          'Recorre primero la lista completa guardando en un diccionario el último registro por cliente_id normalizado. Sobrescribir la clave en cada aparición garantiza que prevalezca el evento más reciente antes de validar o sumar.',
      },
      {
        title: '2. Validación estricta antes de agregar',
        detail:
          'Itera sobre los valores del diccionario deduplicado y verifica que el estado pertenezca al conjunto de estados permitidos y que el monto sea numérico real (descartando None, booleanos y valores <= 0).',
      },
      {
        title: '3. División segura para el churn rate',
        detail:
          'Acumula clientes_validos, cancelados, mrr_total y conteo_por_plan en un solo recorrido. Calcula el porcentaje de churn únicamente cuando clientes_validos sea mayor que cero; en caso contrario devuelve 0.0.',
      },
    ],
    tests: [
      {
        id: 'biz3-t1',
        name: 'Lote sucio con duplicados, planes mixtos y montos inválidos',
        description:
          'Conserva la cancelación más reciente de C-01, descarta C-05 (None) y C-06 (-20), y calcula MRR solo sobre activos.',
        actualExpr: `analizar_suscripciones([
    {"cliente_id": " c-01 ", "plan": "  Pro ", "monto_mensual": 49.0, "estado": "activo"},
    {"cliente_id": "C-02", "plan": "BASICO", "monto_mensual": 19.5, "estado": "ACTIVO"},
    {"cliente_id": "C-01", "plan": "pro", "monto_mensual": 59.0, "estado": "cancelado"},
    {"cliente_id": "c-03", "plan": " Enterprise ", "monto_mensual": 199.0, "estado": "Pausado"},
    {"cliente_id": "C-04", "plan": "pro", "monto_mensual": 49.0, "estado": "activo"},
    {"cliente_id": "C-05", "plan": "Basico", "monto_mensual": None, "estado": "activo"},
    {"cliente_id": "C-06", "plan": "Pro", "monto_mensual": -20, "estado": "cancelado"},
])`,
        expectedExpr: `{
    "mrr_total": 68.5,
    "conteo_por_plan": {"pro": 2, "basico": 1, "enterprise": 1},
    "churn_rate": 25.0,
    "clientes_validos": 4,
}`,
      },
      {
        id: 'biz3-t2',
        name: 'Reactivación de cliente y churn periódico a 2 decimales',
        description:
          'A1 pasa de cancelado a activo en su registro más reciente; 1 de 3 clientes cancelados produce 33.33%.',
        actualExpr: `analizar_suscripciones([
    {"cliente_id": "A1", "plan": "Starter", "monto_mensual": 29.99, "estado": "cancelado"},
    {"cliente_id": "a1 ", "plan": "  STARTER ", "monto_mensual": 29.99, "estado": "activo"},
    {"cliente_id": "A2", "plan": "Pro", "monto_mensual": 79.5, "estado": "cancelado"},
    {"cliente_id": "A3", "plan": "Pro", "monto_mensual": 79.5, "estado": "activo"},
])`,
        expectedExpr: `{
    "mrr_total": 109.49,
    "conteo_por_plan": {"starter": 1, "pro": 2},
    "churn_rate": 33.33,
    "clientes_validos": 3,
}`,
      },
      {
        id: 'biz3-t3',
        name: 'Caso borde oculto: lista vacía y lote sin clientes válidos',
        description: 'Evita ZeroDivisionError y retorna métricas en cero cuando no existen suscripciones válidas.',
        hidden: true,
        actualExpr: `(analizar_suscripciones([]), analizar_suscripciones([
    {"cliente_id": "X1", "plan": "Pro", "monto_mensual": 0, "estado": "activo"},
    {"cliente_id": "X2", "plan": "Pro", "monto_mensual": None, "estado": "cancelado"},
    {"cliente_id": "X3", "plan": "Pro", "monto_mensual": 50, "estado": "pendiente"},
]))`,
        expectedExpr: `(
    {"mrr_total": 0.0, "conteo_por_plan": {}, "churn_rate": 0.0, "clientes_validos": 0},
    {"mrr_total": 0.0, "conteo_por_plan": {}, "churn_rate": 0.0, "clientes_validos": 0},
)`,
      },
      {
        id: 'biz3-t4',
        name: 'Caso borde oculto: registro reciente corrupto, plan vacío y monto booleano',
        description: 'Invalida al cliente cuyo último evento tiene monto None, normaliza plan vacío y rechaza bool.',
        hidden: true,
        actualExpr: `analizar_suscripciones([
    {"cliente_id": "Z1", "plan": "Pro", "monto_mensual": 100, "estado": "activo"},
    {"cliente_id": "z1", "plan": "Pro", "monto_mensual": None, "estado": "activo"},
    {"cliente_id": "Z2", "plan": "   ", "monto_mensual": 40, "estado": "activo"},
    {"cliente_id": "Z3", "plan": "Pro", "monto_mensual": True, "estado": "activo"},
    {"cliente_id": "  ", "plan": "Pro", "monto_mensual": 50, "estado": "activo"},
])`,
        expectedExpr: `{
    "mrr_total": 40.0,
    "conteo_por_plan": {"sin_plan": 1},
    "churn_rate": 0.0,
    "clientes_validos": 1,
}`,
      },
    ],
  },
  {
    id: 'biz-inventory-reconciliation',
    section: 'business',
    code: 'Caso 04',
    title: 'Conciliación de Inventario y Alertas de Reposición',
    kindLabel: 'Caso de Negocio · Nivel Extremo',
    difficulty: 'Extremo',
    conceptTitle: 'Indexación de catálogo por SKU, conciliación sin stock negativo y alertas',
    businessContext:
      'Operas el sistema de almacén de una distribuidora mayorista. Al final del día recibes la foto inicial del catálogo y un registro de ventas y reposiciones provenientes de distintos puntos de venta, donde los SKUs mezclan guiones bajos, espacios y minúsculas, y aparecen referencias inexistentes o cantidades corruptas. Necesitas conciliar el inventario sin alterar el catálogo original.',
    microExplanation:
      'Cruzar movimientos contra un catálogo mediante búsquedas lineales es lento y propenso a errores de formato. Normalizar e indexar el catálogo en un diccionario por SKU permite aplicar cada movimiento en O(1) y proteger el piso de stock en cero.',
    statement:
      'Implementa conciliar_inventario(catalogo, movimientos) recibiendo el catálogo (lista de dicts con "sku", "stock", "stock_minimo", "costo_unitario") y movimientos (lista de dicts con "sku", "tipo", "cantidad"). Devuelve el reporte final de conciliación.',
    rules: [
      'Normaliza todos los SKUs con strip().upper().replace("_", "-") tanto en catalogo como en movimientos. No mutes las listas ni diccionarios recibidos como entrada.',
      'Normaliza tipo con strip().lower(). Solo son válidos "venta" y "reposicion".',
      'Ignora (y suma 1 a "movimientos_ignorados") cualquier movimiento cuyo SKU no exista en el catálogo, cuyo tipo sea inválido o cuya cantidad no sea int/float (excluyendo bool) > 0.',
      'En "reposicion" suma cantidad al stock; en "venta" resta cantidad sin permitir que el stock baje de 0.',
      'Calcula "valor_total_inventario" como la suma de stock_final * costo_unitario de todo el catálogo redondeada a 2 decimales, y "alertas_reposicion" como la lista ordenada alfabéticamente de SKUs cuyo stock_final < stock_minimo.',
      'Retorna exactamente: {"stock_final": dict, "valor_total_inventario": float(2 dec), "alertas_reposicion": list, "movimientos_ignorados": int}.',
    ],
    starterCode: `def conciliar_inventario(catalogo, movimientos):
    # Normaliza SKUs, aplica ventas y reposiciones sin bajar de 0,
    # calcula el valor final del inventario y genera alertas de reposición.
    pass


# Datos "sucios" de muestra para probar en consola
muestra_catalogo = [
    {"sku": " sku_001 ", "stock": 10, "stock_minimo": 5, "costo_unitario": 12.5},
    {"sku": "SKU-002", "stock": 3, "stock_minimo": 4, "costo_unitario": 25.0},
    {"sku": "sku_003", "stock": 8, "stock_minimo": 5, "costo_unitario": 10.0},
]
muestra_movimientos = [
    {"sku": "SKU-001", "tipo": "Venta", "cantidad": 7},
    {"sku": " sku_002 ", "tipo": "VENTA", "cantidad": 10},
    {"sku": "SKU_003", "tipo": "Reposicion", "cantidad": 2},
    {"sku": "SKU-999", "tipo": "venta", "cantidad": 1},
    {"sku": "SKU-001", "tipo": "ajuste", "cantidad": 3},
]

print(conciliar_inventario(muestra_catalogo, muestra_movimientos))`,
    architectureHints: [
      {
        title: '1. Copia indexada por SKU normalizado',
        detail:
          'Construye un diccionario auxiliar indexado por el SKU normalizado donde guardes copias locales de stock, stock_minimo y costo_unitario. Así evitas mutar los diccionarios del catálogo original y habilitas búsquedas directas.',
      },
      {
        title: '2. Cláusulas de guarda en el bucle de movimientos',
        detail:
          'Para cada movimiento, valida primero existencia del SKU normalizado, tipo permitido y cantidad numérica positiva. Si alguna regla falla, incrementa movimientos_ignorados y continúa con el siguiente registro.',
      },
      {
        title: '3. Piso en cero y consolidación ordenada',
        detail:
          'Al restar ventas, acota el resultado con un mínimo de cero. Al terminar todos los movimientos, recorre el diccionario de inventario para sumar la valuación total y ordenar alfabéticamente las claves bajo mínimo.',
      },
    ],
    tests: [
      {
        id: 'biz4-t1',
        name: 'Conciliación principal con normalización SKU y piso en cero',
        description:
          'Normaliza guiones bajos/espacios, acota SKU-002 en 0 y descarta SKU inexistente y tipo "ajuste".',
        actualExpr: `conciliar_inventario(
    [
        {"sku": " sku_001 ", "stock": 10, "stock_minimo": 5, "costo_unitario": 12.5},
        {"sku": "SKU-002", "stock": 3, "stock_minimo": 4, "costo_unitario": 25.0},
        {"sku": "sku_003", "stock": 8, "stock_minimo": 5, "costo_unitario": 10.0},
    ],
    [
        {"sku": "SKU-001", "tipo": "Venta", "cantidad": 7},
        {"sku": " sku_002 ", "tipo": "VENTA", "cantidad": 10},
        {"sku": "SKU_003", "tipo": "Reposicion", "cantidad": 2},
        {"sku": "SKU-999", "tipo": "venta", "cantidad": 1},
        {"sku": "SKU-001", "tipo": "ajuste", "cantidad": 3},
    ],
)`,
        expectedExpr: `{
    "stock_final": {"SKU-001": 3, "SKU-002": 0, "SKU-003": 10},
    "valor_total_inventario": 137.5,
    "alertas_reposicion": ["SKU-001", "SKU-002"],
    "movimientos_ignorados": 2,
}`,
      },
      {
        id: 'biz4-t2',
        name: 'Orden alfabético de alertas y límite estricto (< stock_minimo)',
        description:
          'M-05 queda exactamente en su mínimo (no dispara alerta); A-01 y Z-10 se devuelven ordenados alfabéticamente.',
        actualExpr: `conciliar_inventario(
    [
        {"sku": "Z-10", "stock": 2, "stock_minimo": 5, "costo_unitario": 10.0},
        {"sku": "A-01", "stock": 6, "stock_minimo": 5, "costo_unitario": 20.0},
        {"sku": "M-05", "stock": 5, "stock_minimo": 5, "costo_unitario": 15.0},
    ],
    [
        {"sku": "A-01", "tipo": "venta", "cantidad": 2},
        {"sku": "Z-10", "tipo": "reposicion", "cantidad": 1},
    ],
)`,
        expectedExpr: `{
    "stock_final": {"Z-10": 3, "A-01": 4, "M-05": 5},
    "valor_total_inventario": 185.0,
    "alertas_reposicion": ["A-01", "Z-10"],
    "movimientos_ignorados": 0,
}`,
      },
      {
        id: 'biz4-t3',
        name: 'Caso borde oculto: catálogo vacío y movimientos vacíos',
        description: 'Maneja listas vacías sin errores y contabiliza movimientos sobre catálogo vacío como ignorados.',
        hidden: true,
        actualExpr: `(
    conciliar_inventario([], [{"sku": "A-1", "tipo": "venta", "cantidad": 5}]),
    conciliar_inventario([{"sku": "B_1", "stock": 4, "stock_minimo": 5, "costo_unitario": 9.99}], []),
)`,
        expectedExpr: `(
    {"stock_final": {}, "valor_total_inventario": 0.0, "alertas_reposicion": [], "movimientos_ignorados": 1},
    {"stock_final": {"B-1": 4}, "valor_total_inventario": 39.96, "alertas_reposicion": ["B-1"], "movimientos_ignorados": 0},
)`,
      },
      {
        id: 'biz4-t4',
        name: 'Caso borde oculto: cantidades corruptas e inmutabilidad del catálogo original',
        description: 'Ignora cantidades None, negativas y booleanas, y verifica que el catálogo original no fue mutado.',
        hidden: true,
        actualExpr: `(lambda cat: (
    conciliar_inventario(cat, [
        {"sku": "X_1", "tipo": "venta", "cantidad": None},
        {"sku": "X_1", "tipo": "reposicion", "cantidad": -5},
        {"sku": "X_1", "tipo": "venta", "cantidad": True},
        {"sku": "X_1", "tipo": "venta", "cantidad": 2},
    ]),
    cat[0]["stock"],
))([{"sku": "X_1", "stock": 5, "stock_minimo": 4, "costo_unitario": 10.0}])`,
        expectedExpr: `(
    {"stock_final": {"X-1": 3}, "valor_total_inventario": 30.0, "alertas_reposicion": ["X-1"], "movimientos_ignorados": 3},
    5,
)`,
      },
    ],
  },
  {
    id: 'biz-fraud-engine',
    section: 'business',
    code: 'Caso 05',
    title: 'Motor de Alertas de Fraude en Transacciones',
    kindLabel: 'Caso de Negocio · Nivel Extremo',
    difficulty: 'Extremo',
    conceptTitle: 'Evaluación multirregla por cuenta, frecuencia horaria y listas de riesgo',
    businessContext:
      'Formas parte del equipo de prevención de fraude de una fintech. Cada hora procesas un lote de transacciones con cuenta_id, monto, país y hora junto con una lista dinámica de países de alto riesgo. Debes filtrar registros corruptos y generar un reporte determinista de cuentas sospechosas indicando exactamente qué reglas dispararon cada alerta.',
    microExplanation:
      'Un motor antifraude combina señales individuales (monto extremo o país de riesgo) con señales agregadas en el tiempo (ráfagas de operaciones en la misma hora). Validar los montos antes de evaluar reglas evita falsos positivos por registros corruptos.',
    statement:
      'Implementa detectar_fraude(transacciones, paises_alto_riesgo) recibiendo una lista de transacciones (dicts con "cuenta_id", "monto", "pais", "hora") y un conjunto de países de alto riesgo. Devuelve el reporte de cuentas sospechosas.',
    rules: [
      'Normaliza cuenta_id, pais y cada elemento de paises_alto_riesgo con strip().upper().',
      'Ignora (y suma 1 a "transacciones_ignoradas") cualquier transacción con cuenta_id vacío o con monto que no sea int/float (excluyendo bool) > 0.',
      'Evalúa 3 reglas por cuenta sobre sus transacciones válidas: "monto_alto" (alguna transacción individual > 5000), "frecuencia_horaria" (más de 2 transacciones en la misma hora) y "pais_riesgo" (alguna transacción desde un país en paises_alto_riesgo).',
      'Incluye en "cuentas_sospechosas" solo las cuentas que activen al menos una regla, mapeando cada cuenta_id a {"motivos": list[str] ordenada alfabéticamente y sin duplicados, "monto_total": float(2 dec), "transacciones_validas": int}.',
      'Retorna exactamente: {"cuentas_sospechosas": dict, "total_alertas": int, "transacciones_ignoradas": int}, donde total_alertas es el número de cuentas sospechosas.',
    ],
    starterCode: `def detectar_fraude(transacciones, paises_alto_riesgo):
    # Filtra montos inválidos, evalúa las 3 reglas por cuenta
    # y construye el reporte determinista de cuentas sospechosas.
    pass


# Datos "sucios" de muestra para probar en consola
muestra_tx = [
    {"cuenta_id": " cta-01 ", "monto": 6200.5, "pais": "mx", "hora": 10},
    {"cuenta_id": "CTA-02", "monto": 100, "pais": "co", "hora": 14},
    {"cuenta_id": "cta-02", "monto": 250, "pais": "CO", "hora": 14},
    {"cuenta_id": "CTA-02 ", "monto": 150, "pais": "co", "hora": 14},
    {"cuenta_id": "CTA-03", "monto": 800, "pais": " kp ", "hora": 9},
    {"cuenta_id": "CTA-04", "monto": 400, "pais": "es", "hora": 11},
    {"cuenta_id": "CTA-04", "monto": -50, "pais": "KP", "hora": 11},
    {"cuenta_id": "CTA-04", "monto": None, "pais": "KP", "hora": 11},
]

print(detectar_fraude(muestra_tx, {"kp", " ir "}))`,
    architectureHints: [
      {
        title: '1. Conjunto normalizado de países en O(1)',
        detail:
          'Antes de recorrer las transacciones, construye un set con todos los países de alto riesgo limpios y en mayúsculas para que cada verificación de pertenencia sea instantánea e insensible a espacios o mayúsculas.',
      },
      {
        title: '2. Estructura acumuladora por cuenta',
        detail:
          'Para cada cuenta válida, mantén un registro con su monto acumulado, conteo de transacciones válidas, un conjunto de motivos activados (set para evitar duplicados) y un subdiccionario de conteos por hora.',
      },
      {
        title: '3. Cierre determinista del reporte',
        detail:
          'Al finalizar el recorrido, filtra únicamente las cuentas cuyo conjunto de motivos no esté vacío, ordena sus motivos alfabéticamente con sorted() y redondea monto_total a 2 decimales.',
      },
    ],
    tests: [
      {
        id: 'biz5-t1',
        name: 'Lote principal con las 3 reglas, cuenta limpia y montos corruptos',
        description:
          'Detecta monto_alto (CTA-01), frecuencia_horaria (CTA-02) y pais_riesgo (CTA-03); ignora montos inválidos en CTA-04.',
        actualExpr: `detectar_fraude([
    {"cuenta_id": " cta-01 ", "monto": 6200.5, "pais": "mx", "hora": 10},
    {"cuenta_id": "CTA-02", "monto": 100, "pais": "co", "hora": 14},
    {"cuenta_id": "cta-02", "monto": 250, "pais": "CO", "hora": 14},
    {"cuenta_id": "CTA-02 ", "monto": 150, "pais": "co", "hora": 14},
    {"cuenta_id": "CTA-03", "monto": 800, "pais": " kp ", "hora": 9},
    {"cuenta_id": "CTA-04", "monto": 400, "pais": "es", "hora": 11},
    {"cuenta_id": "CTA-04", "monto": -50, "pais": "KP", "hora": 11},
    {"cuenta_id": "CTA-04", "monto": None, "pais": "KP", "hora": 11},
], {"kp", " ir "})`,
        expectedExpr: `{
    "cuentas_sospechosas": {
        "CTA-01": {"motivos": ["monto_alto"], "monto_total": 6200.5, "transacciones_validas": 1},
        "CTA-02": {"motivos": ["frecuencia_horaria"], "monto_total": 500.0, "transacciones_validas": 3},
        "CTA-03": {"motivos": ["pais_riesgo"], "monto_total": 800.0, "transacciones_validas": 1},
    },
    "total_alertas": 3,
    "transacciones_ignoradas": 2,
}`,
      },
      {
        id: 'biz5-t2',
        name: 'Múltiples reglas simultáneas y límites exactos (5000 y 2 por hora)',
        description:
          'A1 en el límite exacto (5000 y 2 txs/hora) queda limpia; A2 activa las 3 reglas ordenadas alfabéticamente.',
        actualExpr: `detectar_fraude([
    {"cuenta_id": "A1", "monto": 5000, "pais": "US", "hora": 8},
    {"cuenta_id": "A1", "monto": 100, "pais": "US", "hora": 8},
    {"cuenta_id": "A2", "monto": 5500, "pais": "RU", "hora": 22},
    {"cuenta_id": "A2", "monto": 100.25, "pais": "US", "hora": 22},
    {"cuenta_id": "A2", "monto": 50.75, "pais": "US", "hora": 22},
], {"RU"})`,
        expectedExpr: `{
    "cuentas_sospechosas": {
        "A2": {
            "motivos": ["frecuencia_horaria", "monto_alto", "pais_riesgo"],
            "monto_total": 5651.0,
            "transacciones_validas": 3,
        },
    },
    "total_alertas": 1,
    "transacciones_ignoradas": 0,
}`,
      },
      {
        id: 'biz5-t3',
        name: 'Caso borde oculto: historial vacío y registros totalmente inválidos',
        description: 'Maneja entrada vacía y descarta monto 0, booleano o cuenta vacía sin disparar falsas alertas.',
        hidden: true,
        actualExpr: `(
    detectar_fraude([], {"KP"}),
    detectar_fraude([
        {"cuenta_id": "X1", "monto": 0, "pais": "KP", "hora": 1},
        {"cuenta_id": "X1", "monto": True, "pais": "KP", "hora": 1},
        {"cuenta_id": "   ", "monto": 9000, "pais": "KP", "hora": 1},
    ], {"KP"}),
)`,
        expectedExpr: `(
    {"cuentas_sospechosas": {}, "total_alertas": 0, "transacciones_ignoradas": 0},
    {"cuentas_sospechosas": {}, "total_alertas": 0, "transacciones_ignoradas": 3},
)`,
      },
      {
        id: 'biz5-t4',
        name: 'Caso borde oculto: frecuencia repartida en distintas horas y conjunto de riesgo vacío',
        description: '4 transacciones totales repartidas en 2 horas (2 y 2) no disparan frecuencia_horaria.',
        hidden: true,
        actualExpr: `detectar_fraude([
    {"cuenta_id": "B1", "monto": 1000, "pais": "MX", "hora": 9},
    {"cuenta_id": "B1", "monto": 1000, "pais": "MX", "hora": 9},
    {"cuenta_id": "B1", "monto": 1000, "pais": "MX", "hora": 10},
    {"cuenta_id": "B1", "monto": 1000, "pais": "MX", "hora": 10},
    {"cuenta_id": "B2", "monto": 5000.01, "pais": "MX", "hora": 12},
], set())`,
        expectedExpr: `{
    "cuentas_sospechosas": {
        "B2": {"motivos": ["monto_alto"], "monto_total": 5000.01, "transacciones_validas": 1},
    },
    "total_alertas": 1,
    "transacciones_ignoradas": 0,
}`,
      },
    ],
  },
];
