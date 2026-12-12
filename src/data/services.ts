export type ServiceCategory =
  | "todos"
  | "optimizacion"
  | "hardware"
  | "datos"
  | "remoto";

export type ServiceModality = "taller" | "remoto" | "ambos";

export type BentoSpan = "wide" | "medium" | "third" | "banner";

export interface ServiceItem {
  id: string;
  /** Problema dicho en palabras cotidianas para quien no sabe de IT */
  everydayTitle: string;
  /** Nombre técnico claro del servicio */
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, "todos">;
  modality: ServiceModality;
  modalityLabel: string;
  estimatedTime: string;
  /** Una sola oración clara y directa (cero paredes de texto) */
  plainSummary: string;
  whatsappLabel: string;
  bentoSpan: BentoSpan;
  bentoImage?: string;
  bentoImageAlt?: string;
  bentoMetric?: string;
  relatedCaseId?: string;
}

export const servicesCatalog: ServiceItem[] = [
  {
    id: "limpieza-pasta-termica",
    everydayTitle: "Calienta mucho, hace ruido o se apaga",
    title: "Limpieza interna profunda y pasta térmica nueva",
    shortTitle: "Limpieza + Pasta Térmica",
    category: "hardware",
    modality: "taller",
    modalityLabel: "En taller · Floresta",
    estimatedTime: "24 a 48 hs",
    plainSummary:
      "Desarmamos y sacamos todo el polvo acumulado en ventiladores y renovamos la pasta térmica para que trabaje fresca y silenciosa.",
    whatsappLabel: "Limpieza profunda de componentes + cambio de pasta térmica",
    bentoSpan: "wide",
    bentoImage: "/media/trabajos/limpieza-pasta-i5/06-pasta-termica-nueva.webp",
    bentoImageAlt:
      "Placa madre limpia con pasta térmica nueva aplicada sobre procesador Intel Core i5",
    bentoMetric: "Último trabajo · Antes y después",
    relatedCaseId: "limpieza-pasta-i5",
  },
  {
    id: "optimizacion-rendimiento",
    everydayTitle: "Anda muy lenta o tarda en prender",
    title: "Optimización profunda de velocidad",
    shortTitle: "Optimización de Velocidad",
    category: "optimizacion",
    modality: "ambos",
    modalityLabel: "Floresta o Remoto",
    estimatedTime: "En el día / 24 hs",
    plainSummary:
      "Eliminamos procesos pesados y basura oculta que traban tu compu para que vuelva a responder al instante, sin cambiar repuestos.",
    whatsappLabel: "Optimización de rendimiento y velocidad del sistema",
    bentoSpan: "medium",
    bentoImage: "/media/trabajos/optimizacion-notebook/02-despues-cpu-6.webp",
    bentoImageAlt: "Notebook optimizada bajando del 100% al 6% de uso de procesador",
    bentoMetric: "Caso real: CPU de 100% a 6%",
    relatedCaseId: "optimizacion-notebook",
  },
  {
    id: "formateo-backup",
    everydayTitle: "Empezar de cero sin perder mis fotos",
    title: "Formateo completo con backup seguro",
    shortTitle: "Formateo + Backup",
    category: "datos",
    modality: "taller",
    modalityLabel: "En taller · Floresta",
    estimatedTime: "24 a 48 hs",
    plainSummary:
      "Guardamos cada foto, documento y carpeta antes de reinstalar el sistema desde cero para que quede impecable y no pierdas nada.",
    whatsappLabel: "Formateo completo con backup seguro de datos",
    bentoSpan: "medium",
    bentoImage: "/media/trabajos/formateo-backup/02-backup-datos.webp",
    bentoImageAlt: "Copia de seguridad verificada de más de 15.000 archivos personales",
    bentoMetric: "+15.000 archivos resguardados",
    relatedCaseId: "formateo-backup",
  },
  {
    id: "windows-office-apps",
    everydayTitle: "Lista para trabajar, estudiar o jugar",
    title: "Instalación de Windows optimizado, Office y programas",
    shortTitle: "Windows + Office + Apps",
    category: "optimizacion",
    modality: "ambos",
    modalityLabel: "Floresta o Remoto",
    estimatedTime: "En el día / 24 hs",
    plainSummary:
      "Dejamos Windows liviano, Word, Excel, lector PDF, navegadores y tus programas habituales listos para encender y usar.",
    whatsappLabel: "Instalación de Windows optimizado, Office y programas",
    bentoSpan: "wide",
    bentoImage: "/media/trabajos/formateo-backup/04-instalacion-office.webp",
    bentoImageAlt:
      "Instalación limpia de Microsoft Office, navegador Chrome y lector PDF",
    bentoMetric: "Sistema liviano + programas listos",
    relatedCaseId: "formateo-backup",
  },
  {
    id: "recuperacion-usuario-clave",
    everydayTitle: "Olvidé mi contraseña de Windows",
    title: "Recuperación de usuario y acceso",
    shortTitle: "Recuperar Contraseña",
    category: "datos",
    modality: "taller",
    modalityLabel: "En taller · Floresta",
    estimatedTime: "En el día / 24 hs",
    plainSummary:
      "Destrabamos tu cuenta o contraseña olvidada para que vuelvas a entrar a tu usuario sin borrar ni un solo archivo.",
    whatsappLabel: "Recuperación de usuario perdido / reset de contraseña de Windows",
    bentoSpan: "third",
    bentoImage: "/media/trabajos/recuperacion-limpieza/06-desbloqueo-usuario.webp",
    bentoImageAlt: "Herramienta técnica desbloqueando cuenta de Windows sin perder archivos",
    bentoMetric: "Sin borrar tus archivos",
    relatedCaseId: "recuperacion-limpieza",
  },
  {
    id: "upgrade-diagnostico-hardware",
    everydayTitle: "Mejorarla con disco SSD o más memoria",
    title: "Actualización de piezas y diagnóstico",
    shortTitle: "Mejora SSD / RAM",
    category: "hardware",
    modality: "taller",
    modalityLabel: "En taller · Floresta",
    estimatedTime: "24 a 48 hs",
    plainSummary:
      "Cambiar un disco viejo por un SSD multiplica la velocidad por diez y cuesta mucho menos que comprar una computadora nueva.",
    whatsappLabel: "Upgrade de hardware (SSD / RAM) o diagnóstico técnico de falla",
    bentoSpan: "third",
    bentoImage: "/media/trabajos/limpieza-ryzen/06-gabinete-limpio.webp",
    bentoImageAlt:
      "Interior de PC con disco sólido SSD Kingston, memoria HyperX y disco rígido instalados",
    bentoMetric: "Arranque en ~11 segundos",
    relatedCaseId: "limpieza-ryzen",
  },
  {
    id: "soporte-remoto",
    everydayTitle: "Solucionar un problema hoy desde casa",
    title: "Soporte técnico remoto en vivo",
    shortTitle: "Soporte a Distancia",
    category: "remoto",
    modality: "remoto",
    modalityLabel: "100% a distancia",
    estimatedTime: "Turno en el día",
    plainSummary:
      "Si prende y tiene internet, entramos con tu permiso para optimizarla o arreglar errores mientras mirás todo en tu pantalla.",
    whatsappLabel: "Soporte técnico / optimización de forma remota",
    bentoSpan: "third",
    bentoMetric: "Sin trasladar el equipo",
  },
  {
    id: "asesoramiento-armado",
    everydayTitle: "¿No sabés qué tiene o querés armar una PC?",
    title: "Diagnóstico honesto y armado de PC a medida",
    shortTitle: "Asesoramiento / Armado",
    category: "hardware",
    modality: "ambos",
    modalityLabel: "Floresta o Remoto",
    estimatedTime: "Sin cargo inicial",
    plainSummary:
      "Si no sabés qué opción elegir o querés comprar componentes compatibles sin gastar de más, te orientamos en palabras simples.",
    whatsappLabel: "Asesoramiento técnico / armado de PC a medida",
    bentoSpan: "banner",
  },
];
