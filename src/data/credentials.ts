export interface CertificateItem {
  id: string;
  title: string;
  institution: string;
  program: string;
  date: string;
  tier: "primary" | "complementary";
  badge: string;
  summary: string;
  skills: string[];
  imageSrc: string;
  redactedDni: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const certificatesCatalog: CertificateItem[] = [
  {
    id: "utn-ayrc-certificado",
    title: "Armado y Reparación de Computadoras",
    institution: "UTN.BA · Docente Técnico FRBA",
    program: "Certificado de Aprobación — Examen Evaluador",
    date: "Marzo 2026",
    tier: "primary",
    badge: "Certificación Principal · Hardware",
    summary:
      "Aprobación de examen teórico-práctico en armado, diagnóstico, configuración de BIOS/UEFI, sistemas operativos, drivers, resolución de fallas, malware e introducción a microsoldadura.",
    skills: [
      "Diagnóstico y reparación",
      "Configuración BIOS/UEFI",
      "Sistemas operativos y drivers",
      "Remoción de virus y malware",
      "Intro. a microsoldadura",
    ],
    imageSrc: "/media/certificados/utn-armado-reparacion-certificado.webp",
    redactedDni: true,
  },
  {
    id: "utn-ayrc-constancia",
    title: "Constancia de Finalización — UTN.BA (FRBA)",
    institution: "Universidad Tecnológica Nacional · Facultad Regional Buenos Aires",
    program: "Curso Armado y Reparación de Computadoras (22 hs reloj)",
    date: "Nov 2025 – Mar 2026",
    tier: "primary",
    badge: "Respaldo UTN.BA · 22 hs",
    summary:
      "Constancia oficial emitida por técnico docente de UTN.FRBA avalando la formación en diagnóstico, armado, mantenimiento preventivo y correctivo de equipos informáticos.",
    skills: [
      "Mantenimiento preventivo",
      "Mantenimiento correctivo",
      "Armado de equipos",
      "Diagnóstico de fallas",
    ],
    imageSrc: "/media/certificados/utn-armado-reparacion-constancia.webp",
    redactedDni: true,
  },
  {
    id: "utn-dw1",
    title: "Desarrollo Web 1",
    institution: "UTN · Facultad Regional Avellaneda",
    program: "Secretaría de Cultura y Extensión Universitaria",
    date: "Julio 2023",
    tier: "complementary",
    badge: "UTN Avellaneda",
    summary: "Formación universitaria en fundamentos de desarrollo web y entorno IT.",
    skills: ["Fundamentos Web", "Lógica IT"],
    imageSrc: "/media/certificados/utn-dw1-certificado.webp",
    redactedDni: true,
  },
  {
    id: "utn-dw2",
    title: "Desarrollo Web 2",
    institution: "UTN · Facultad Regional Avellaneda",
    program: "Secretaría de Cultura y Extensión Universitaria",
    date: "Noviembre 2023",
    tier: "complementary",
    badge: "UTN Avellaneda",
    summary: "Continuación de formación en arquitectura web y software.",
    skills: ["Desarrollo Web", "Software"],
    imageSrc: "/media/certificados/utn-dw2-certificado.webp",
    redactedDni: true,
  },
  {
    id: "gcba-dw3",
    title: "Desarrollo Web — Nivel 3 Frontend",
    institution: "Ministerio de Educación GCBA · Agencia de Habilidades",
    program: "Aprendé Programando",
    date: "Julio 2024",
    tier: "complementary",
    badge: "GCBA · Frontend",
    summary: "Especialización en interfaces modernas y resolución de problemas de software.",
    skills: ["Frontend", "Resolución técnica"],
    imageSrc: "/media/certificados/gcba-dw3-frontend.webp",
    redactedDni: true,
  },
  {
    id: "gcba-dw4",
    title: "Desarrollo Web 4 — Talento Tech",
    institution: "Ministerio de Educación · Gobierno de la Ciudad de Buenos Aires",
    program: "Talento Tech",
    date: "Diciembre 2024",
    tier: "complementary",
    badge: "Talento Tech · GCBA",
    summary: "Nivel avanzado en tecnologías web y desarrollo de soluciones digitales.",
    skills: ["Tecnologías Web", "Talento Tech"],
    imageSrc: "/media/certificados/gcba-dw4-talento-tech.webp",
    redactedDni: true,
  },
  {
    id: "gcba-dw1",
    title: "Desarrollo Web 1 — Aprendé Programando",
    institution: "Ministerio de Educación GCBA",
    program: "Aprendé Programando",
    date: "Julio 2023",
    tier: "complementary",
    badge: "GCBA",
    summary: "Certificación oficial del programa de tecnología educativa de la Ciudad.",
    skills: ["Base tecnológica"],
    imageSrc: "/media/certificados/gcba-dw1-certificado.webp",
    redactedDni: false,
  },
  {
    id: "gcba-dw2",
    title: "Desarrollo Web 2 — Aprendé Programando",
    institution: "Ministerio de Educación GCBA",
    program: "Aprendé Programando",
    date: "Diciembre 2023",
    tier: "complementary",
    badge: "GCBA",
    summary: "Segunda etapa completada en tecnología educativa del GCBA.",
    skills: ["Desarrollo de software"],
    imageSrc: "/media/certificados/gcba-dw2-certificado.webp",
    redactedDni: false,
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "¿Voy a perder mis fotos, documentos o archivos importantes?",
    answer:
      "No. Antes de realizar cualquier formateo o cambio profundo, coordinamos con vos un backup completo y verificado de tus carpetas (fotos, documentos, escritorio, descargas). Incluso en casos de contraseñas olvidadas recuperamos el acceso sin borrar tu información.",
  },
  {
    question: "¿Cómo funciona el presupuesto? ¿Tiene costo consultar?",
    answer:
      "Consultar por WhatsApp es totalmente gratis y sin compromiso. Elegís los servicios que necesitás acá en la web, nos contás qué le pasa a tu PC o notebook y te pasamos una orientación clara del trabajo y presupuesto antes de empezar.",
  },
  {
    question: "¿Dónde entrego mi equipo y cómo coordinamos?",
    answer:
      "Trabajamos con recepción y entrega coordinada en Floresta, Capital Federal (CABA). Por seguridad, te pasamos la dirección exacta y el horario por WhatsApp una vez que coordinamos el turno. También ofrecemos soporte remoto si el problema es de software.",
  },
  {
    question: "¿Cuánto tarda una limpieza, formateo u optimización?",
    answer:
      "La mayoría de las optimizaciones, limpiezas con cambio de pasta térmica y formateos con backup se entregan en 24 a 48 horas. Los trabajos de soporte remoto o desbloqueo de usuario suelen resolverse incluso en el mismo día.",
  },
  {
    question: "No entiendo nada de computación, ¿cómo sé qué servicio elegir?",
    answer:
      "¡No hace falta saber términos técnicos! Podés tocar alguno de los síntomas arriba (por ejemplo 'Anda muy lenta' o 'Calienta mucho') o escribirnos directo por WhatsApp contándonos con tus palabras qué está pasando y te guiamos honestamente.",
  },
  {
    question: "¿Cómo funciona el soporte técnico remoto? ¿Es seguro?",
    answer:
      "Es 100% seguro y transparente: te indicamos un programa confiable de acceso temporal, vos nos pasás un código de única vez y ves en vivo en tu pantalla absolutamente todo lo que hacemos. Cuando terminamos, cerrás la app y nadie puede volver a conectarse.",
  },
];
