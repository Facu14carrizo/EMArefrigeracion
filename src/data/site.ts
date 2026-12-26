// ============================================================
//  EMA REFRIGERACIÓN — Datos editables del sitio
//  Cambiá acá textos, teléfono, servicios, reseñas y FAQ.
// ============================================================

export const site = {
  name: 'EMA Refrigeración',
  shortName: 'EMA',
  tagline: 'Tu confort, nuestra prioridad.',
  kicker: 'Instalación · Mantenimiento · Reparación',
  description:
    'Instalación, mantenimiento y reparación de aires acondicionados y diagnóstico de heladeras. Técnico capacitado, herramientas profesionales y garantía sobre cada trabajo.',
  city: 'Zona Norte · Pacheco, Tigre y alrededores', // zona de cobertura
  zones: ['General Pacheco', 'Benavídez', 'Tigre', 'San Isidro', 'San Fernando', 'Las Tunas', 'Delfino', 'El Talar', 'Ricardo Rojas', 'Los Troncos', 'Beccar'],
  phoneDisplay: '11 3075-0586',
  phoneTel: '+541130750586',
  whatsapp: '5491130750586', // formato internacional sin "+" ni espacios
  whatsappDefaultMsg: 'Hola EMA Refrigeración! Quisiera consultar por un servicio.',
  hours: 'Lun a Sáb · 8 a 20 h',
  url: 'https://emarefrigeracion.com.ar',
};

export const waLink = (msg: string = site.whatsappDefaultMsg) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'La diferencia', href: '#diferencia' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Garantía', href: '#garantia' },
  { label: 'FAQ', href: '#faq' },
];

export type IconName =
  | 'snowflake' | 'wrench' | 'settings' | 'fridge' | 'check' | 'x' | 'shield'
  | 'phone' | 'whatsapp' | 'clock' | 'award' | 'thermometer' | 'zap' | 'wind'
  | 'chevron' | 'pin' | 'arrow' | 'gauge' | 'droplet' | 'file' | 'star' | 'search';

export const services: {
  icon: IconName;
  title: string;
  lead: string;
  items: string[];
  size: 'lg' | 'md';
  comingSoon?: boolean;
}[] = [
  {
    icon: 'snowflake',
    title: 'Instalación de equipos',
    lead: 'Instalaciones conforme a las especificaciones del fabricante, con vacío y puesta en marcha profesional.',
    items: [
      'Instalación de equipos Split',
      'Fijación de unidades interiores y exteriores',
      'Cañerías de cobre y aislación térmica',
      'Conexiones y desagües',
      'Vacío del circuito y puesta en marcha',
      'Verificación del funcionamiento general',
    ],
    size: 'lg',
  },
  {
    icon: 'settings',
    title: 'Mantenimiento preventivo',
    lead: 'Más frío, menos consumo y mayor vida útil.',
    items: [
      'Limpieza de filtros',
      'Limpieza de unidades interior y exterior',
      'Limpieza de serpentinas y componentes',
      'Revisión de desagües',
      'Control de funcionamiento y rendimiento',
    ],
    size: 'md',
  },
  {
    icon: 'wrench',
    title: 'Reparación y diagnóstico',
    lead: 'Detectamos la falla real antes de tocar nada.',
    items: [
      'Detección de fallas',
      'Control de componentes y conexiones',
      'Evaluación del circuito frigorífico',
      'Reparación según diagnóstico técnico',
    ],
    size: 'md',
  },
  {
    icon: 'fridge',
    title: 'Heladeras domésticas',
    lead: 'Revisión y diagnóstico de refrigeración doméstica, con presupuesto según la reparación requerida.',
    items: [
      'Evaluación del funcionamiento',
      'Detección inicial de fallas',
      'Revisión del sistema de refrigeración',
      'Presupuesto según diagnóstico',
    ],
    size: 'lg',
    comingSoon: true,
  },
];

export const processSteps = [
  {
    n: '01',
    title: 'Evaluación y diagnóstico',
    text: 'Analizamos el equipo, el espacio y la complejidad del trabajo. Medimos, revisamos y te explicamos qué necesita realmente.',
    icon: 'search' as IconName,
  },
  {
    n: '02',
    title: 'Trabajo técnico',
    text: 'Instalación, limpieza profunda o reparación con herramientas específicas de refrigeración e instrumentos de medición.',
    icon: 'wrench' as IconName,
  },
  {
    n: '03',
    title: 'Vacío y puesta en marcha',
    text: 'Respetamos los procedimientos: vacío correcto del circuito, conexiones, drenaje y aislación. Sin atajos.',
    icon: 'gauge' as IconName,
  },
  {
    n: '04',
    title: 'Prueba de rendimiento y garantía',
    text: 'Verificamos temperaturas y funcionamiento general. Te entregamos el trabajo con respaldo y garantía.',
    icon: 'shield' as IconName,
  },
];

export const risks = [
  'Pérdidas de refrigerante',
  'Vacío deficiente en el circuito',
  'Conexiones incorrectas',
  'Problemas de drenaje',
  'Mayor consumo energético',
  'Fallas prematuras del equipo',
];

export const guarantees = [
  { icon: 'check' as IconName, text: 'Trabajos realizados siguiendo criterios técnicos' },
  { icon: 'file' as IconName, text: 'Instalaciones conforme a especificaciones del fabricante' },
  { icon: 'award' as IconName, text: 'Documentación y certificación técnica cuando corresponda' },
  { icon: 'shield' as IconName, text: 'Respeto por las condiciones de garantía de cada equipo' },
  { icon: 'star' as IconName, text: 'Garantía sobre los trabajos realizados' },
];

// ⚠️ Métricas de EJEMPLO: reemplazar por números reales.
export const stats = [
  { value: 20, prefix: '+', suffix: '', label: 'Equipos atendidos' },
  { value: 100, prefix: '', suffix: '%', label: 'Trabajos con garantía' },
  { value: 24, prefix: '', suffix: 'h', label: 'Tiempo de respuesta' },
  { value: 5, prefix: '', suffix: '★', label: 'Atención personalizada' },
];

// ⚠️ Reseñas de EJEMPLO: reemplazar por reseñas reales de clientes.
export const reviews = [
  {
    name: 'Laura González',
    zone: 'General Pacheco',
    text: 'Me explicó todo lo que hacía. El aire volvió a enfriar como nuevo y dejó todo limpio. Súper recomendable.',
  },
  {
    name: 'Martín Rodríguez',
    zone: 'Benavídez',
    text: 'Instalación prolija, con vacío y prueba de funcionamiento. Se nota que sabe. Puntual y responsable.',
  },
  {
    name: 'Carolina Pereyra',
    zone: 'Tigre',
    text: 'Tenía goteo y olor feo. Hizo el mantenimiento completo y quedó perfecto. Ya lo agendé para el año que viene.',
  },
  {
    name: 'Diego Morales',
    zone: 'San Isidro',
    text: 'Me arregló un split que en otro lado me querían cambiar. En dos horas quedó tirando aire frío y silencioso.',
  },
  {
    name: 'Sofía Ledesma',
    zone: 'San Fernando',
    text: 'Muy buena atención y trato claro desde el primer mensaje. Cumplió con el horario y el presupuesto acordado.',
  },
  {
    name: 'Nicolás Vázquez',
    zone: 'Las Tunas · Delfino',
    text: 'Me solucionó una pérdida en el aire y le hizo limpieza profunda. Quedó enfriando bárbaro y con garantía.',
  },
];

export const faqs: { q: string; a: string; comingSoon?: boolean }[] = [
  {
    q: '¿Cada cuánto conviene hacer el mantenimiento del aire?',
    a: 'Recomendamos un mantenimiento preventivo al menos una vez al año, idealmente antes de la temporada de calor. Si el equipo se usa mucho o está en un ambiente con polvo, cada 6 meses.',
  },
  {
    q: '¿Por qué es importante hacer vacío en la instalación?',
    a: 'El vacío elimina la humedad y el aire del circuito frigorífico. Un vacío deficiente reduce el rendimiento, aumenta el consumo y puede dañar el compresor a mediano plazo.',
  },
  {
    q: '¿La instalación mantiene la garantía del fabricante?',
    a: 'Realizamos las instalaciones conforme a las especificaciones del fabricante y, cuando se cumplen los requisitos de la marca, se puede respaldar con la documentación o firma técnica correspondiente.',
  },
  {
    q: '¿Cómo se calcula el presupuesto?',
    a: 'Cada trabajo se evalúa previamente según su complejidad y características técnicas. Escribinos por WhatsApp con fotos del equipo y del lugar y te pasamos un presupuesto claro.',
  },
  {
    q: '¿También reparan heladeras?',
    a: 'Sí. Hacemos revisión y diagnóstico de heladeras domésticas, y te pasamos el presupuesto según el diagnóstico y la reparación requerida.',
    comingSoon: true,
  },
];

export const brands = ['Samsung', 'LG', 'BGH', 'Surrey', 'Midea', 'Carrier', 'Philco', 'Hitachi', 'Daikin', 'TCL', 'Noblex', 'Electrolux'];
