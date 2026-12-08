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
    tabLabel: "Velocidad Notebook (100% → 6%)",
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
    id: "limpieza-pc-intel",
    tabLabel: "Limpieza Extrema PC Intel",
    categoryBadge: "Mantenimiento Preventivo · Hardware Real",
    title: "Disipador tapado por polvo vs. interior impecable",
    subtitle:
      "Cuando el polvo forma una capa sólida sobre el disipador y la pasta térmica se seca, el procesador recalienta y baja su velocidad para protegerse. Mirá el antes y el después real.",
    equipment: "PC de escritorio Intel LGA 1150 · Motherboard ECS · Fuente EXO",
    beforeImage: "/media/trabajos/recuperacion-limpieza/01-interior-polvo.webp",
    afterImage: "/media/trabajos/recuperacion-limpieza/04-interior-limpio.webp",
    beforeLabel: "ANTES · Polvo acumulado y pasta seca",
    afterLabel: "DESPUÉS · Limpia + pasta térmica nueva",
    metrics: [
      { label: "Flujo de aire", before: "Obstruido", after: "100% libre", highlight: "Menos ruido" },
      { label: "Pasta térmica", before: "Reseca", after: "Renovada", highlight: "Menor temp." },
      { label: "Usuario Windows", before: "Bloqueado", after: "Recuperado", highlight: "0 datos perdidos" },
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
    id: "limpieza-ryzen",
    title: "Limpieza Profunda, Pasta Térmica y Optimización Completa",
    shortTag: "Hardware + Velocidad",
    date: "Nov 2024",
    equipment: "PC AMD Ryzen 3 3200G · Gigabyte A320M · SSD 240 GB + HDD 500 GB",
    category: "hardware",
    summary:
      "Desarme completo del cooler y filtros inferiores obstruidos por polvo, cambio de pasta térmica sobre el procesador Ryzen, actualización de drivers y optimización de Windows sobre SSD.",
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
        src: "/media/trabajos/limpieza-ryzen/05-filtro-polvo.webp",
        caption: "Antes: filtro inferior de la fuente tapado impidiendo el ingreso de aire",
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
      {
        src: "/media/trabajos/limpieza-ryzen/07-drivers.webp",
        caption: "Instalación y actualización de controladores del sistema",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/limpieza-ryzen/08-optimizacion.webp",
        caption: "Ajustes de optimización e instalación de apps útiles",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/limpieza-ryzen/09-discos-listos.webp",
        caption: "Sistema limpio instalado en SSD (C:) + disco de archivos (D:) listo",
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
      {
        src: "/media/trabajos/optimizacion-notebook/04-limpieza-sistema.webp",
        caption: "Limpieza de registro, temporales y programas de inicio",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/optimizacion-notebook/05-instalacion-windows.webp",
        caption: "Instalación limpia de Windows liviano adaptado al hardware",
        stage: "proceso",
      },
    ],
  },
  {
    id: "recuperacion-limpieza",
    title: "Limpieza Interna + Recuperación de Usuario y Contraseña",
    shortTag: "Acceso Recuperado",
    date: "Feb 2025",
    equipment: "PC Intel LGA 1150 · Motherboard ECS H81H3-M4",
    category: "datos",
    summary:
      "El cliente no podía ingresar a su usuario de Windows y la PC tenía años de polvo bloqueando la refrigeración. Se limpió todo a fondo, se renovó la pasta térmica y se recuperó el acceso sin perder datos.",
    results: [
      "Acceso a la cuenta de Windows recuperado sin formatear",
      "Disipador Intel y gabinete completamente descontaminados",
      "Pasta térmica nueva aplicada sobre el procesador",
      "Todos los archivos personales conservados intactos",
    ],
    coverImage: "/media/trabajos/recuperacion-limpieza/04-interior-limpio.webp",
    serviceId: "recuperacion-usuario-clave",
    photos: [
      {
        src: "/media/trabajos/recuperacion-limpieza/01-interior-polvo.webp",
        caption: "Antes: disipador Intel cubierto por una gruesa capa de polvo",
        stage: "antes",
      },
      {
        src: "/media/trabajos/recuperacion-limpieza/02-cooler-limpio.webp",
        caption: "Desarme y limpieza total del ventilador y bloque de aluminio",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/recuperacion-limpieza/03-pasta-termica.webp",
        caption: "Renovación de pasta térmica sobre el procesador Intel",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/recuperacion-limpieza/04-interior-limpio.webp",
        caption: "Después: equipo rearmado, limpio y listo para operar fresco",
        stage: "despues",
      },
      {
        src: "/media/trabajos/recuperacion-limpieza/05-registro-sistema.webp",
        caption: "Intervención técnica desde entorno WinPE para restaurar acceso",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/recuperacion-limpieza/06-desbloqueo-usuario.webp",
        caption: "Desbloqueo y conversión segura de cuenta a usuario local sin borrar archivos",
        stage: "despues",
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
        src: "/media/trabajos/formateo-backup/03-instalacion-windows.webp",
        caption: "Instalación limpia de Windows desde cero",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/formateo-backup/04-instalacion-office.webp",
        caption: "Instalación del paquete Microsoft Office, Chrome y lector PDF",
        stage: "despues",
      },
      {
        src: "/media/trabajos/formateo-backup/05-office-activado.webp",
        caption: "Paquete Office verificado y listo para trabajar",
        stage: "despues",
      },
    ],
  },
  {
    id: "windows-optimizado",
    title: "Windows 10 Pro Optimizado + Paquete de Estudio y Gaming",
    shortTag: "Windows + Apps",
    date: "Nov 2024",
    equipment: "PC de escritorio Intel · Motherboard Gigabyte Ultra Durable",
    category: "optimizacion",
    summary:
      "Puesta a punto integral: chequeo de hardware, instalación de Windows 10 Pro ajustado sin telemetría ni procesos pesados, y entrega lista con Office, Chrome, Steam, Discord y Spotify.",
    results: [
      "Windows 10 Pro optimizado para baja latencia y fluidez",
      "Telemetría y servicios basura desactivados",
      "Entregada con Office + apps de uso diario y juegos instaladas",
      "Verificación física interna del equipo",
    ],
    coverImage: "/media/trabajos/windows-optimizado/01-apps-office.webp",
    serviceId: "windows-office-apps",
    photos: [
      {
        src: "/media/trabajos/windows-optimizado/04-gabinete-interno.webp",
        caption: "Revisión física del gabinete y componentes Intel / Gigabyte",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/windows-optimizado/02-inspeccion-hardware.webp",
        caption: "Inspección de hardware y preparación del entorno de sistema",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/windows-optimizado/03-optimizador-win10.webp",
        caption: "Ajustes avanzados de rendimiento y privacidad en Windows 10 Pro",
        stage: "proceso",
      },
      {
        src: "/media/trabajos/windows-optimizado/01-apps-office.webp",
        caption: "Equipo listo con Microsoft Office, Chrome, Steam, Discord y Spotify",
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
