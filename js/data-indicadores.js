// Contenido portado literalmente de docs/crear_formulario_validacion.gs
// (58 indicadores, 13 marcos teóricos) — misma fuente, mismas notas.

var ESCALA_HORIZONTE = [
  { valor: 'NOW', etiqueta: 'NOW (minutos/horas — reacción del momento)' },
  { valor: 'SESSION', etiqueta: 'SESSION (días/semanas — patrón reciente, por defecto)' },
  { valor: 'LONGITUDINAL', etiqueta: 'LONGITUDINAL (meses/años — rasgo estable de fondo)' }
];

var FRAMEWORKS_INDICADORES = [
  {
    nombre: 'REBT — Terapia Racional Emotiva Conductual',
    ayuda: 'Fuentes: Test empírico del modelo ABC (pubmed.ncbi.nlm.nih.gov/12674289) · Instituto Albert Ellis (albertellis.org/rebt-in-the-context-of-modern-psychological-research)',
    indicadores: [
      { clave: 'self_blame', sugerido: 'LONGITUDINAL', nota: 'Patrón de creencia nuclear, no una reacción puntual.' },
      { clave: 'helplessness', sugerido: 'SESSION', nota: '🤔 componente de estado y de rasgo a la vez — dudamos.' },
      { clave: 'hopelessness', sugerido: 'SESSION', nota: '🤔 igual que helplessness.' },
      { clave: 'isolation', sugerido: 'SESSION', nota: 'Patrón conductual del período actual.' },
      { clave: 'fear', sugerido: 'NOW', nota: 'Reacción emocional del momento.' },
      { clave: 'dependency', sugerido: 'LONGITUDINAL', nota: 'Estilo relacional, típicamente estable.' },
      { clave: 'minimization', sugerido: 'SESSION', nota: 'Estrategia de afrontamiento puntual.' }
    ]
  },
  {
    nombre: 'CBT Beck — Distorsiones Cognitivas',
    ayuda: 'Fuente: Beck (1963), "Thinking and Depression I" (semanticscholar.org/paper/4fec0600cda359fb20961d370d03491401ef4ce6)',
    indicadores: [
      { clave: 'catastrophizing', sugerido: 'SESSION', nota: '🤔 todas las distorsiones son un "estilo" repetido, ninguna nos pareció claramente NOW/LONGITUDINAL.' },
      { clave: 'black_white_thinking', sugerido: 'SESSION', nota: '🤔 ver nota de catastrophizing.' },
      { clave: 'overgeneralization', sugerido: 'SESSION', nota: '🤔 ver nota de catastrophizing.' },
      { clave: 'mind_reading', sugerido: 'SESSION', nota: '🤔 ver nota de catastrophizing.' },
      { clave: 'fortune_telling', sugerido: 'SESSION', nota: '🤔 ver nota de catastrophizing.' },
      { clave: 'emotional_reasoning', sugerido: 'SESSION', nota: '🤔 ver nota de catastrophizing.' },
      { clave: 'should_statements', sugerido: 'SESSION', nota: '🤔 ver nota de catastrophizing.' },
      { clave: 'labeling', sugerido: 'SESSION', nota: '🤔 ¿quizás más estable (LONGITUDINAL) que las otras 7?' }
    ]
  },
  {
    nombre: 'DSM-5 — Episodio Depresivo',
    ayuda: 'Fuente: NCBI StatPearls — Depression (ncbi.nlm.nih.gov/sites/books/NBK430847). El propio DSM-5 exige 2 semanas de persistencia.',
    indicadores: [
      { clave: 'anhedonia', sugerido: 'SESSION', nota: 'Criterio DSM-5: ventana de 2 semanas.' },
      { clave: 'tristeza_profunda', sugerido: 'SESSION', nota: 'Criterio DSM-5: ventana de 2 semanas.' },
      { clave: 'insomnio', sugerido: 'SESSION', nota: 'Criterio DSM-5: ventana de 2 semanas.' },
      { clave: 'hipersomnia', sugerido: 'SESSION', nota: 'Criterio DSM-5: ventana de 2 semanas.' },
      { clave: 'cambios_apetito', sugerido: 'SESSION', nota: 'Criterio DSM-5: ventana de 2 semanas.' },
      { clave: 'cambios_peso', sugerido: 'SESSION', nota: 'Criterio DSM-5: ventana de 2 semanas.' },
      { clave: 'fatiga_cronica', sugerido: 'SESSION', nota: 'Criterio DSM-5: ventana de 2 semanas.' },
      { clave: 'dificultad_concentracion', sugerido: 'SESSION', nota: 'Criterio DSM-5: ventana de 2 semanas.' },
      { clave: 'agitacion_psicomotora', sugerido: 'SESSION', nota: 'Criterio DSM-5: ventana de 2 semanas.' },
      { clave: 'enlentecimiento_psicomotor', sugerido: 'SESSION', nota: 'Criterio DSM-5: ventana de 2 semanas.' }
    ]
  },
  {
    nombre: 'TIC — Atención Informada en Trauma',
    ayuda: 'Fuente oficial: SAMHSA TIP 57 (library.samhsa.gov/product/samhsas-concept-trauma-and-guidance-trauma-informed-approach/sma14-4884)',
    indicadores: [
      { clave: 'hypervigilance', sugerido: 'NOW', nota: '🤔 respuesta fisiológica que se activa/desactiva, pero en trauma crónico puede ser casi constante — dudamos entre NOW y SESSION.' },
      { clave: 'avoidance', sugerido: 'LONGITUDINAL', nota: 'Patrón conductual duradero tras el trauma.' },
      { clave: 'intrusion', sugerido: 'NOW', nota: 'Los flashbacks/intrusiones son episodios puntuales por definición.' },
      { clave: 'emotional_numbing', sugerido: 'LONGITUDINAL', nota: 'Efecto sostenido del trauma.' },
      { clave: 'trauma_shame', sugerido: 'LONGITUDINAL', nota: 'Efecto sostenido del trauma.' },
      { clave: 'mistrust', sugerido: 'LONGITUDINAL', nota: 'Patrón relacional duradero.' }
    ]
  },
  {
    nombre: 'Indefensión aprendida y activación conductual',
    ayuda: 'Fuente: Seligman & Maier (1967), "Failure to escape traumatic shock" (psych.hanover.edu/classes/Learning/papers/Seligman%20Maier%201967.pdf)',
    indicadores: [
      { clave: 'abandono_responsabilidades', sugerido: 'SESSION', nota: 'Objetivo directo de activación conductual, cambia semana a semana.' },
      { clave: 'descuido_autocuidado', sugerido: 'SESSION', nota: 'Patrón conductual del período actual.' },
      { clave: 'perdida_motivacion', sugerido: 'SESSION', nota: '🤔 el déficit motivacional de Seligman se describe como generalizado/duradero — podría ser LONGITUDINAL.' },
      { clave: 'pasividad_decisiones', sugerido: 'SESSION', nota: '🤔 podría reflejar un locus de control estable (rasgo) en vez de estado episódico.' },
      { clave: 'dificultad_iniciar_tareas', sugerido: 'SESSION', nota: 'Núcleo de lo que mide la activación conductual semana a semana.' },
      { clave: 'desesperanza_futuro', sugerido: 'SESSION', nota: 'Consistente con "hopelessness" de REBT, ya clasificado SESSION.' },
      { clave: 'anhedonia_motivacional', sugerido: 'SESSION', nota: 'Anhedonia evaluada típicamente en ventana de episodio.' }
    ]
  },
  {
    nombre: 'Ansiedad somática — Teoría Polivagal',
    ayuda: 'Fuente: Porges (1995), Psychophysiology 32:301-318 (pubmed.ncbi.nlm.nih.gov/7652107)',
    indicadores: [
      { clave: 'taquicardia', sugerido: 'NOW', nota: 'Activación simpática aguda, inicio en segundos — fenómeno polivagal central.' },
      { clave: 'tension_muscular', sugerido: 'NOW', nota: '🤔 puede ser inmediata o sostenida (estados de inmovilización/freeze prolongados).' },
      { clave: 'quejas_somaticas', sugerido: 'SESSION', nota: 'Las frases describen quejas "frecuentes/recurrentes", patrón del período reciente.' },
      { clave: 'irritabilidad', sugerido: 'SESSION', nota: '🤔 "más irritable de lo normal últimamente" sugiere patrón reciente, no reacción puntual.' },
      { clave: 'ansiedad_generalizada', sugerido: 'SESSION', nota: '🤔 criterio TAG del DSM-5 exige 6 meses (LONGITUDINAL), pero expresado en sesión refleja estado actual — tu criterio clínico importa especialmente aquí.' }
    ]
  },
  {
    nombre: 'Teoría del Apego',
    ayuda: 'Fuente: Bretherton (1992) (psychology.sunysb.edu/attachment/online/inge_origins.pdf)',
    indicadores: [
      { clave: 'conflictos_interpersonales', sugerido: 'LONGITUDINAL', nota: 'Patrón relacional recurrente ligado al estilo de apego.' },
      { clave: 'evitacion_seres_queridos', sugerido: 'LONGITUDINAL', nota: 'Conducta clásica de apego evitativo, patrón estable.' },
      { clave: 'dificultad_pedir_ayuda', sugerido: 'LONGITUDINAL', nota: 'Rasgo nuclear del apego evitativo.' },
      { clave: 'ruptura_vinculos', sugerido: 'SESSION', nota: '🤔 describe un evento/pérdida puntual, no un patrón continuo — distinto en naturaleza a los otros 3 de este framework.' }
    ]
  },
  {
    nombre: 'DBT — Terapia Dialéctico-Conductual',
    ayuda: 'Fuente: Crowell, Beauchaine & Linehan (2009) (psych.utah.edu/_resources/documents/people/crowell/crowell_et_al_2009.pdf)',
    indicadores: [
      { clave: 'labilidad_emocional', sugerido: 'NOW', nota: 'Las frases dicen "cambia en minutos" — coincide con reactividad afectiva marcada (horas) del DSM-5.' },
      { clave: 'vacio_emocional', sugerido: 'LONGITUDINAL', nota: 'DSM-5 usa literalmente "sentimientos crónicos de vacío" como criterio diagnóstico.' },
      { clave: 'ambivalencia_afectiva', sugerido: 'NOW', nota: '🤔 las frases dicen "al mismo tiempo" (simultaneidad momentánea), pero podría ser un patrón relacional recurrente (LONGITUDINAL).' }
    ]
  },
  {
    nombre: 'Teoría Interpersonal del Suicidio (Joiner)',
    ayuda: 'Fuentes: Interpersonal theory of suicide (en.wikipedia.org/wiki/Interpersonal_theory_of_suicide) · Ribeiro & Joiner (2009)',
    indicadores: [
      { clave: 'sensacion_carga', sugerido: 'SESSION', nota: 'Estado cognitivo-afectivo reevaluado en cada contacto clínico.' },
      { clave: 'aislamiento_apoyo', sugerido: 'SESSION', nota: 'Estado de conexión social, se reevalúa periódicamente.' },
      { clave: 'ideacion_suicida', sugerido: 'NOW', nota: 'Indicador de riesgo de seguridad — necesita reactividad inmediata, sin suavizado.' }
    ]
  },
  {
    nombre: 'Modelo Duluth — Violencia de género',
    ayuda: 'Fuentes: theduluthmodel.org/social-change-end-violence-women · Duluth model (en.wikipedia.org/wiki/Duluth_model)',
    indicadores: [
      { clave: 'control_sumision_gbv', sugerido: 'LONGITUDINAL', nota: 'El control coercitivo es por definición un patrón sostenido en la relación.' },
      { clave: 'violencia_pareja_gbv', sugerido: 'NOW', nota: '🤔 riesgo de seguridad pide reactividad inmediata, pero las frases mezclan evento agudo con miedo continuo — podría discutirse SESSION.' }
    ]
  },
  {
    nombre: 'Síntomas Disociativos',
    ayuda: 'Fuente: Van der Hart, Nijenhuis, Steele & Brown (2004) (journals.sagepub.com/doi/10.1080/j.1440-1614.2004.01480.x)',
    indicadores: [
      { clave: 'sintomas_disociativos', sugerido: 'NOW', nota: '🤔 la despersonalización/desrealización son episodios agudos gatillados por estrés, pero en el trastorno DPDR pueden volverse casi constantes (LONGITUDINAL) — único indicador del framework, decisión importante.' }
    ]
  },
  {
    nombre: 'Rumiación Cognitiva',
    ayuda: 'Fuente: Nolen-Hoeksema, Wisco & Lyubomirsky (2008) (journals.sagepub.com/doi/10.1111/j.1745-6924.2008.00088.x)',
    indicadores: [
      { clave: 'rumiacion', sugerido: 'SESSION', nota: '🤔 el RSQ original la mide como estilo de respuesta estable (rasgo, LONGITUDINAL), pero clínicamente se describe como patrón del período reciente ligado al episodio.' }
    ]
  },
  {
    nombre: 'NSSI — Autolesión No Suicida',
    ayuda: 'Fuente: Nock & Prinstein (2004) (nocklab.fas.harvard.edu/file_url/229)',
    indicadores: [
      { clave: 'autolesion', sugerido: 'NOW', nota: 'Indicador de riesgo de seguridad — el modelo de 4 funciones de Nock describe el impulso/acto como respuesta a un pico afectivo momentáneo.' }
    ]
  }
];
