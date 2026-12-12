export interface BeforeAfterComparison {
  id: string;
  tabLabel: string;
  categoryBadge: string;
  title: string;
  subtitle: string;
  equipment: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  metrics: {
    label: string;
    before: string;
    after: string;
    highlight: string;
  }[];
  relatedServiceId: string;
}

export interface PortfolioPhoto {
  src: string;
  caption: string;
  stage: "antes" | "proceso" | "despues";
}

export interface PortfolioCase {
  id: string;
  title: string;
  shortTag: string;
  date: string;
  equipment: string;
  category: "hardware" | "optimizacion" | "datos";
  summary: string;
  results: string[];
  coverImage: string;
  photos: PortfolioPhoto[];
  serviceId: string;
}

export interface VideoShowcase {
  id: string;
  title: string;
  badge: string;
  durationLabel: string;
  equipment: string;
  videoSrc: string;
  posterSrc: string;
  highlightMetric: string;
  description: string;
  takeaways: string[];
  serviceId: string;
}

export const beforeAfterComparisons: BeforeAfterComparison[] = [
  {
    id: "cpu-notebook",
    tabLabel: "Velocidad notebook",
    categoryBadge: "Optimización Real · Medida en Administrador de Tareas",
    title: "De una notebook imposible de usar a fluida y liviana",
    subtitle:
      "Mismo equipo, mismo hardware (Intel Celeron N4020, 4 GB RAM, disco mecánico HDD). Sin gastar en piezas nuevas, bajamos la saturación del procesador del 100% al 6%.",
    equipment: "Notebook Lenovo · Intel Celeron N4020 · 4 GB RAM · HDD 500 GB",
    beforeImage: "/media/trabajos/optimizacion-notebook/01-antes-cpu-100.webp",
    afterImage: "/media/trabajos/optimizacion-notebook/02-despues-cpu-6.webp",
    beforeLabel: "ANTES · CPU 100% / RAM 84%",
    afterLabel: "DESPUÉS · CPU 6% / RAM 43%",
    metrics: [
      { label: "Uso de CPU", before: "100%", after: "6%", highlight: "-94% carga" },
      { label: "Memoria RAM", before: "84%", after: "43%", highlight: "Mitad de uso" },
      { label: "Disco en reposo", before: "67%", after: "0%", highlight: "Sin trabas" },
      { label: "Procesos activos", before: "192", after: "107", highlight: "-85 procesos" },
    ],
    relatedServiceId: "optimizacion-rendimiento",
  },
  {
    id: "limpieza-pasta-i5",
    tabLabel: "Pasta térmica i5",
    categoryBadge: "Mantenimiento Profundo · Hardware Real",
    title: "Pasta térmica reseca y polvo vs. placa limpia y fresca",
    subtitle:
      "Desarme completo del disipador obstruido, limpieza profunda de placa madre, memorias RAM y gabinete, renovación de pasta térmica sobre el Intel Core i5 y prueba térmica final en HWMonitor.",
    equipment: "PC Intel Core i5-4460 · 16 GB RAM Kingston · SSD 256 GB + HDD 500 GB",
    beforeImage: "/media/trabajos/limpieza-pasta-i5/03-pasta-seca-antes.webp",
    afterImage: "/media/trabajos/limpieza-pasta-i5/06-pasta-termica-nueva.webp",
    beforeLabel: "ANTES · Pasta reseca y polvo en socket",
    afterLabel: "DESPUÉS · Placa limpia + pasta térmica nueva",
    metrics: [
      { label: "Pasta térmica", before: "Reseca", after: "Renovada", highlight: "Mejor transferencia" },
      { label: "Polvo interno", before: "Acumulado", after: "0% limpio", highlight: "Flujo libre" },
      { label: "Temperatura CPU", before: "Alta", after: "36–39 °C", highlight: "HWMonitor" },
      { label: "Ventilador CPU", before: "Exigido", after: "~1030 RPM", highlight: "Silencioso" },
    ],
    relatedServiceId: "limpieza-pasta-termica",
  },
  {
    id: "limpieza-ryzen-cooler",
    tabLabel: "Cooler AMD Ryzen",
    categoryBadge: "Limpieza + Pasta Térmica · PC AMD",
    title: "Disipador AMD Ryzen devuelto a estado de fábrica",
    subtitle:
      "Desarme completo del cooler AMD, limpieza a fondo entre cada lámina de aluminio, cambio de pasta térmica sobre el Ryzen 3 3200G y optimización completa del sistema.",
    equipment: "PC AMD Ryzen 3 3200G · Gigabyte A320M · RAM HyperX · SSD Kingston",
    beforeImage: "/media/trabajos/limpieza-ryzen/01-cooler-polvo.webp",
    afterImage: "/media/trabajos/limpieza-ryzen/03-disipador-limpio.webp",
    beforeLabel: "ANTES · Láminas tapadas de polvo",
    afterLabel: "DESPUÉS · Aluminio reluciente",
    metrics: [
      { label: "Disipador", before: "Tapado", after: "Impecable", highlight: "Aire libre" },
      { label: "Pasta térmica", before: "Gastada", after: "Nueva", highlight: "Ryzen 3 3200G" },
      { label: "Arranque final", before: "Lento", after: "~11 seg", highlight: "Video abajo" },
    ],
    relatedServiceId: "limpieza-pasta-termica",
  },
];

export const portfolioCases: PortfolioCase[] = [
  {
    id: "limpieza-pasta-i5",
    title: "Limpieza Profunda, Pasta Térmica y Control Térmico · PC Intel i5",
    shortTag: "Último trabajo",
    date: "Reciente",
    equipment: "PC Intel Core i5-4460 · Motherboard ECS H81 · 16 GB Kingston DDR3 · SSD 256 GB",
    category: "hardware",
    summary:
      "Servicio integral en una PC saturada de polvo compacto en disipador, placa madre, memorias RAM y piso del gabinete. Se limpió componente por componente, se renovó la pasta térmica y se verificaron temperaturas estables entre 36 y 39 °C.",
    results: [
      "Disipador Intel con núcleo de cobre y ventilador descontaminados a cero",
      "Pasta térmica reseca reemplazada sobre procesador Intel Core i5-4460",
      "Limpieza individual de los 2 módulos Kingston DDR3 (16 GB), placa y SSD",
      "Control térmico verificado en HWMonitor: CPU 36–39 °C en reposo / 46 °C máx",
    ],
    coverImage: "/media/trabajos/limpieza-pasta-i5/07-interior-limpio.webp",
    serviceId: "limpieza-pasta-termica",
    photos: [
      {
        src: "/media/trabajos/limpieza-pasta-i5/01-interior-polvo.webp",
        caption: "Antes: interior completo con capa gruesa de polvo en gabinete, cooler y SSD Kingston",
        stage: "antes",
      },
      {
        src: "/media/trabajos/limpieza-pasta-i5/02-cooler-polvo.webp",
        caption: "Antes: detalle del disipador Intel y placa madre ECS H81 cargados de polvo",
        stage: "antes",
      },
      {
        src: "/media/trabajos/limpieza-pasta-i5/04-disipador-tapado.webp",
        caption: "Desarme del cooler: bloque radial de aluminio con núcleo de cobre obstruido por pelusa",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/limpieza-pasta-i5/03-pasta-seca-antes.webp",
        caption: "Antes: pasta térmica vieja completamente reseca y suciedad alrededor del socket LGA 1150",
        stage: "antes",
      },
      {
        src: "/media/trabajos/limpieza-pasta-i5/05-ram-limpias.webp",
        caption: "Limpieza individual de los 2 módulos de memoria Kingston DDR3 (16 GB)",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/limpieza-pasta-i5/06-pasta-termica-nueva.webp",
        caption: "Después de limpiar la placa: pasta térmica nueva aplicada sobre el Intel Core i5",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/limpieza-pasta-i5/07-interior-limpio.webp",
        caption: "Después: gabinete impecable, cooler limpio, SSD Kingston y placa relucientes",
        stage: "despues",
      },
      {
        src: "/media/trabajos/limpieza-pasta-i5/08-temperaturas-hwmonitor.webp",
        caption: "Control final en HWMonitor: Intel Core i5-4460 entre 36 y 39 °C en reposo (46 °C máx.)",
        stage: "despues",
      },
    ],
  },
  {
    id: "limpieza-ryzen",
    title: "Limpieza Profunda, Pasta Térmica y Optimización Completa",
    shortTag: "Hardware + Velocidad",
    date: "Nov 2024",
    equipment: "PC AMD Ryzen 3 3200G · Gigabyte A320M · SSD 240 GB + HDD 500 GB",
    category: "hardware",
    summary:
      "Desarme completo del cooler y disipador de aluminio obstruidos por polvo, cambio de pasta térmica sobre el procesador Ryzen, actualización de drivers y optimización de Windows sobre SSD.",
    results: [
      "Cooler y disipador de aluminio limpios a cero",
      "Pasta térmica renovada y gabinete ordenado",
      "Windows limpio en SSD + disco de datos separado",
      "Arranque comprobado en ~11 segundos (ver video)",
    ],
    coverImage: "/media/trabajos/limpieza-ryzen/06-gabinete-limpio.webp",
    serviceId: "limpieza-pasta-termica",
    photos: [
      {
        src: "/media/trabajos/limpieza-ryzen/01-cooler-polvo.webp",
        caption: "Antes: disipador y ventilador saturados de polvo compacto",
        stage: "antes",
      },
      {
        src: "/media/trabajos/limpieza-ryzen/02-cooler-limpio.webp",
        caption: "Después: aspas del cooler AMD limpias en detalle",
        stage: "despues",
      },
      {
        src: "/media/trabajos/limpieza-ryzen/03-disipador-limpio.webp",
        caption: "Después: bloque de aluminio sin restos de suciedad ni pasta vieja",
        stage: "despues",
      },
      {
        src: "/media/trabajos/limpieza-ryzen/04-pasta-termica.webp",
        caption: "Aplicación de pasta térmica nueva sobre AMD Ryzen 3 3200G",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/limpieza-ryzen/06-gabinete-limpio.webp",
        caption: "Resultado final: interior limpio, ordenado y con flujo de aire óptimo",
        stage: "despues",
      },
    ],
  },
  {
    id: "optimizacion-notebook",
    title: "Rescate y Optimización Total de Notebook Lenta",
    shortTag: "CPU 100% → 6%",
    date: "Ene 2025",
    equipment: "Notebook Lenovo · Intel Celeron N4020 · 4 GB RAM · HDD 500 GB",
    category: "optimizacion",
    summary:
      "La notebook estaba inutilizable por el consumo constante de CPU al 100% y RAM al 84%. Se realizó chequeo de salud del disco (S.M.A.R.T.), instalación limpia optimizada y depuración completa.",
    results: [
      "CPU en reposo bajó de 100% a solo 6%",
      "Consumo de RAM reducido del 84% al 43%",
      "Uso de disco en reposo bajó del 67% a 0%",
      "Chequeo de disco saludable (45 °C) con CrystalDiskInfo",
    ],
    coverImage: "/media/trabajos/optimizacion-notebook/02-despues-cpu-6.webp",
    serviceId: "optimizacion-rendimiento",
    photos: [
      {
        src: "/media/trabajos/optimizacion-notebook/01-antes-cpu-100.webp",
        caption: "Antes: CPU al 100%, memoria al 84% y 192 procesos colapsando el equipo",
        stage: "antes",
      },
      {
        src: "/media/trabajos/optimizacion-notebook/02-despues-cpu-6.webp",
        caption: "Después: CPU al 6%, RAM al 43% y disco en 0% — totalmente fluida",
        stage: "despues",
      },
      {
        src: "/media/trabajos/optimizacion-notebook/03-salud-disco.webp",
        caption: "Diagnóstico S.M.A.R.T. con CrystalDiskInfo: disco en estado Bueno (45 °C)",
        stage: "proceso",
      },
    ],
  },
  {
    id: "formateo-backup",
    title: "Formateo Completo + Backup de 15.373 Archivos + Office",
    shortTag: "Backup Seguro",
    date: "Feb 2025",
    equipment: "PC Lenovo ThinkCentre · Disco WD Blue 1 TB",
    category: "datos",
    summary:
      "Revisión física interna, respaldo íntegro de más de 15.000 archivos de trabajo y personales antes de formatear, instalación limpia de Windows y puesta a punto con Office y Adobe Acrobat.",
    results: [
      "15.373 archivos personales resguardados y devueltos intactos",
      "Instalación limpia y prolija de Windows",
      "Microsoft Office, Chrome y Acrobat DC instalados y listos",
      "Revisión interna de disco y conexiones",
    ],
    coverImage: "/media/trabajos/formateo-backup/02-backup-datos.webp",
    serviceId: "formateo-backup",
    photos: [
      {
        src: "/media/trabajos/formateo-backup/01-hardware-check.webp",
        caption: "Inspección física interna de la PC Lenovo ThinkCentre y disco 1 TB",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/formateo-backup/02-backup-datos.webp",
        caption: "Respaldo verificado de 15.373 archivos antes de tocar el sistema",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/formateo-backup/04-instalacion-office.webp",
        caption: "Instalación del paquete Microsoft Office, Chrome y lector PDF",
        stage: "despues",
      },
    ],
  },
  {
    id: "recuperacion-limpieza",
    title: "Recuperación de Usuario y Contraseña de Windows sin Perder Datos",
    shortTag: "Acceso Recuperado",
    date: "Feb 2025",
    equipment: "PC de escritorio con cuenta Microsoft / Windows bloqueada",
    category: "datos",
    summary:
      "El cliente no podía ingresar a su usuario de Windows y necesitaba conservar todos sus archivos. Se intervino el acceso desde entorno técnico para desbloquear la cuenta y convertirla de forma segura sin formatear.",
    results: [
      "Acceso a la cuenta de Windows recuperado sin formatear",
      "Desbloqueo y conversión segura a usuario local",
      "Todos los archivos personales conservados intactos",
    ],
    coverImage: "/media/trabajos/recuperacion-limpieza/06-desbloqueo-usuario.webp",
    serviceId: "recuperacion-usuario-clave",
    photos: [
      {
        src: "/media/trabajos/recuperacion-limpieza/06-desbloqueo-usuario.webp",
        caption: "Desbloqueo y conversión segura de cuenta a usuario local sin borrar archivos",
        stage: "despues",
      },
    ],
  },
];

export const videoShowcases: VideoShowcase[] = [
  {
    id: "video-pc-ssd",
    title: "Arranque en ~11 segundos tras mantenimiento y optimización",
    badge: "PC con SSD + Windows Optimizado",
    durationLabel: "0:22",
    equipment: "PC AMD Ryzen 3 3200G · SSD Kingston 240 GB",
    videoSrc: "/media/videos/booteo-pc-ssd-optimizado.mp4",
    posterSrc: "/media/trabajos/limpieza-ryzen/06-gabinete-limpio.webp",
    highlightMetric: "~11 seg a login · 2 seg al escritorio",
    description:
      "Mirá en tiempo real cuánto tarda en prender una PC correctamente optimizada sobre SSD: desde el logo de Gigabyte hasta el escritorio operativo con todas las apps listas.",
    takeaways: [
      "Encendido rápido sin pantallas eternas de carga",
      "Ingreso instantáneo al escritorio tras poner la clave",
      "Drivers actualizados y cero programas basura al inicio",
    ],
    serviceId: "upgrade-diagnostico-hardware",
  },
  {
    id: "video-notebook-hdd",
    title: "Notebook económica optimizada sin cambiar el disco mecánico",
    badge: "Notebook Celeron · Disco HDD 5400 RPM",
    durationLabel: "0:54",
    equipment: "Notebook Lenovo Intel Celeron N4020 · 4 GB RAM · HDD",
    videoSrc: "/media/videos/booteo-notebook-optimizada.mp4",
    posterSrc: "/media/trabajos/optimizacion-notebook/02-despues-cpu-6.webp",
    highlightMetric: "CPU de 100% → 6% sin cambiar hardware",
    description:
      "Incluso en notebooks básicas con disco rígido tradicional (HDD) y 4 GB de RAM, una optimización profesional marca una diferencia enorme: arranca estable, sin colgarse y lista para usar.",
    takeaways: [
      "Ideal si querés revivir tu notebook sin gastar en repuestos",
      "Sistema liviano pensado para 4 GB de RAM",
      "Y si luego sumás un SSD, el salto es todavía mayor",
    ],
    serviceId: "optimizacion-rendimiento",
  },
];
