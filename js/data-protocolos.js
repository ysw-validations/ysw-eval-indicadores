// Contenido portado literalmente de docs/crear_formulario_validacion_protocolos.gs
// (4 protocolos de intervención, pesos por categoría clínica).

var VALORACION_PESO = [
  'Sí, el peso actual de esta categoría me parece clínicamente adecuado',
  'Debería pesar MÁS de lo que pesa hoy en este protocolo',
  'Debería pesar MENOS de lo que pesa hoy en este protocolo',
  'No debería formar parte de este protocolo en absoluto'
];

var VALORACION_UMBRAL = [
  'Sí, 10% me parece un umbral razonable',
  'Debería ser más alto (más exigente — exigir más presencia del indicador)',
  'Debería ser más bajo (más permisivo — bastaría con menos presencia)'
];

var PROTOCOLOS = [
  {
    nombre: 'EMDR — Eye Movement Desensitization and Reprocessing',
    descripcion: 'Indicado cuando material traumático no procesado mantiene miedo e indefensión persistentes.',
    fuente: 'Shapiro, F. (1989). Journal of Traumatic Stress, 2(2), 199-223. doi.org/10.1007/BF00974159',
    proxyNota: null,
    categorias: [
      { nombre: 'trauma', pesoTotal: 45, indicadores: [
        { clave: 'intrusion', peso: 25, nota: 'La re-experimentación sugiere material traumático activo sin procesar.' },
        { clave: 'hypervigilance', peso: 20, nota: 'Anticipación sostenida de amenaza, consistente con trauma no resuelto.' }
      ]},
      { nombre: 'emocional', pesoTotal: 40, indicadores: [
        { clave: 'trauma_shame', peso: 25, nota: 'Vergüenza internalizada vinculada a una experiencia traumática no procesada.' },
        { clave: 'fear', peso: 15, nota: 'Respuesta de miedo persistente que indica memorias de amenaza sin procesar.' }
      ]},
      { nombre: 'motivacional', pesoTotal: 15, indicadores: [
        { clave: 'helplessness', peso: 15, nota: 'Pérdida percibida de agencia asociada a creencias inducidas por el trauma.' }
      ]}
    ]
  },
  {
    nombre: 'Barlow — Unified Protocol para Trastornos Emocionales',
    descripcion: 'Dirigido a la evitación emocional, la desregulación y las valoraciones cognitivas desadaptativas que atraviesan ansiedad, depresión y trauma.',
    fuente: 'Barlow et al. (2011). Oxford University Press. doi.org/10.1093/med:psych/9780199772667.001.0001',
    proxyNota: null,
    categorias: [
      { nombre: 'cognitivo', pesoTotal: 45, indicadores: [
        { clave: 'catastrophizing', peso: 25, nota: 'La sobreestimación de la amenaza amplifica la ansiedad y las respuestas de evitación.' },
        { clave: 'emotional_reasoning', peso: 20, nota: 'El razonamiento de "la emoción como evidencia" refuerza creencias desadaptativas.' }
      ]},
      { nombre: 'conductual', pesoTotal: 30, indicadores: [
        { clave: 'avoidance', peso: 30, nota: 'La evitación conductual mantiene los ciclos de desregulación emocional.' }
      ]},
      { nombre: 'emocional', pesoTotal: 25, indicadores: [
        { clave: 'emotional_numbing', peso: 25, nota: 'La supresión afectiva impide el procesamiento emocional adaptativo.' }
      ]}
    ]
  },
  {
    nombre: 'Norton — Modelo de Intolerancia a la Incertidumbre',
    descripcion: 'Aborda la preocupación patológica causada por la incapacidad de tolerar la ambigüedad: ansiedad anticipatoria, conductas de seguridad y dependencia.',
    fuente: 'Dugas, Gagnon, Ladouceur & Freeston (1998). Behaviour Research and Therapy, 36(2), 215-226. doi.org/10.1016/S0005-7967(97)00070-3',
    proxyNota: null,
    categorias: [
      { nombre: 'cognitivo', pesoTotal: 50, indicadores: [
        { clave: 'fortune_telling', peso: 30, nota: 'La predicción de resultados negativos está impulsada por la intolerancia a la incertidumbre.' },
        { clave: 'should_statements', peso: 20, nota: 'Las autoexigencias rígidas reducen la ambigüedad percibida a costa de la flexibilidad.' }
      ]},
      { nombre: 'trauma', pesoTotal: 25, indicadores: [
        { clave: 'hypervigilance', peso: 25, nota: 'El escaneo constante funciona como conducta de seguridad frente a la incertidumbre.' }
      ]},
      { nombre: 'relacional', pesoTotal: 25, indicadores: [
        { clave: 'dependency', peso: 25, nota: 'La dependencia relacional se usa como búsqueda de reaseguro para reducir la incertidumbre.' }
      ]}
    ]
  },
  {
    nombre: 'Worden — Tareas del Duelo',
    descripcion: 'Aborda el procesamiento del duelo y la pérdida a través de cuatro tareas adaptativas.',
    fuente: 'Worden, J. W. (1982). Grief Counseling and Grief Therapy. Springer Publishing Company.',
    proxyNota: '⚠️ El catálogo actual NO tiene indicadores dedicados de duelo/pérdida. Los indicadores de abajo (y las categorías que forman) son los proxies más cercanos disponibles, prestados de TIC y REBT — ninguno fue diseñado originalmente para medir duelo. Tu criterio aquí es especialmente valioso: ¿son categorías razonables para evaluar duelo, o el sistema necesita indicadores de duelo propios?',
    categorias: [
      { nombre: 'emocional', pesoTotal: 40, indicadores: [
        { clave: 'emotional_numbing', peso: 25, nota: 'La constricción afectiva puede reflejar un proceso de duelo bloqueado. (proxy)' },
        { clave: 'hopelessness', peso: 15, nota: 'Pérdida de orientación hacia el futuro asociada a duelo no resuelto. (proxy)' }
      ]},
      { nombre: 'relacional', pesoTotal: 30, indicadores: [
        { clave: 'mistrust', peso: 30, nota: 'La confianza relacional alterada puede indicar una pérdida de apego no resuelta. (proxy)' }
      ]},
      { nombre: 'conductual', pesoTotal: 30, indicadores: [
        { clave: 'isolation', peso: 30, nota: 'El retraimiento social es consistente con la pérdida de red de apoyo relacionada con el duelo. (proxy)' }
      ]}
    ]
  }
];
