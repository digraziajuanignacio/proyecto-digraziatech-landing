/**
 * ============================================================================
 * CONFIGURACIÓN CENTRAL DE MARCA (SINGLE SOURCE OF TRUTH PARA REBRANDING)
 * ============================================================================
 * Para cambiar el nombre, logo, datos de contacto o textos principales en tu
 * futuro rebranding, solo editás este archivo (y opcionalmente los colores en
 * src/app/globals.css). Todo el sitio, el SEO y los mensajes de WhatsApp se
 * actualizan automáticamente.
 */

export type BrandLogoConfig =
  | {
      type: "svg-default";
      /** Texto corto que aparece dentro del badge/ícono por defecto */
      monogram: string;
    }
  | {
      type: "image";
      /** Ruta dentro de /public, por ejemplo: "/logo.svg" o "/logo.png" */
      src: string;
      /** Ruta opcional para versión clara sobre fondo oscuro */
      srcDark?: string;
      width: number;
      height: number;
    };

export const brandConfig = {
  brand: {
    name: "Di Grazia Tech",
    shortName: "DG Tech",
    tagline: "Servicio Técnico y Optimización de PCs y Notebooks",
    heroBadge: "Soporte Técnico en Floresta, CABA · y Remoto",
    ownerName: "Juan Ignacio Di Grazia",
    ownerShort: "Juan Ignacio",
    role: "Técnico en Armado, Reparación y Optimización de Equipos",
    /**
     * FUTURO REBRANDING DEL LOGO:
     * Cambiá `type` a "image" y colocá tu nuevo archivo en /public/logo.svg
     * Ejemplo:
     * logo: { type: "image", src: "/logo.svg", srcDark: "/logo-light.svg", width: 140, height: 36 }
     */
    logo: {
      type: "svg-default",
      monogram: "DG",
    } as BrandLogoConfig,
  },

  contact: {
    /** Número en formato internacional sin '+', espacios ni guiones (para wa.me) */
    whatsappNumber: "5491127703621",
    /** Formato legible para mostrar en pantalla */
    whatsappDisplay: "+54 9 11 2770-3621",
    email: "digraziatech@gmail.com",
    instagramHandle: "@digrazia.tech",
    instagramUrl: "https://www.instagram.com/digrazia.tech/",
    location: {
      neighborhood: "Floresta",
      city: "Capital Federal (CABA)",
      country: "Argentina",
      shortLabel: "Floresta, CABA",
      fullLabel: "Floresta, Capital Federal, Buenos Aires",
      dropOffNote:
        "Recepción y entrega coordinada en taller (Floresta, CABA) + soporte y optimizaciones de forma remota.",
      nearbyZones: [
        "Floresta",
        "Flores",
        "Vélez Sarsfield",
        "Villa Luro",
        "Monte Castro",
        "Villa Santa Rita",
        "Parque Avellaneda",
        "Caballito",
      ],
      map: {
        centerLat: -34.6281,
        centerLng: -58.4838,
        defaultZoom: 14,
        approxRadiusMeters: 850,
        areaBadge: "Zona aproximada · Floresta, CABA",
        privacyNote:
          "Mostramos solo el radio del barrio como referencia. La dirección exacta se comparte por WhatsApp al coordinar tu turno.",
        googleMapsAreaUrl:
          "https://www.google.com/maps/place/Floresta,+Cdad.+Aut%C3%B3noma+de+Buenos+Aires/@-34.6281,-58.4838,14z",
        landmarks: [
          "Referencia cerca de Av. Rivadavia y Av. Segurola",
          "A minutos de Estación Floresta (Tren Sarmiento)",
          "Accesos rápidos por Av. Gaona, Juan B. Justo y Directorio",
        ],
      },
    },
    availability: "Consultas y turnos por WhatsApp Business · Respuesta rápida",
  },

  metrics: [
    {
      value: "100% → 6%",
      label: "Reducción real de carga de CPU",
      detail: "Caso documentado en notebook Celeron",
    },
    {
      value: "~11 seg",
      label: "Arranque tras optimización",
      detail: "Video real en PC con SSD y Windows limpio",
    },
    {
      value: "+15.000",
      label: "Archivos resguardados",
      detail: "Backup seguro antes de cada formateo",
    },
    {
      value: "UTN.BA",
      label: "Formación certificada",
      detail: "Armado, reparación y desarrollo IT",
    },
  ],

  navigation: [
    { label: "Servicios", href: "#servicios" },
    { label: "Antes y Después", href: "#resultados" },
    { label: "Trabajos Reales", href: "#trabajos" },
    { label: "Certificados", href: "#certificados" },
    { label: "Preguntas", href: "#faq" },
  ],

  seo: {
    siteUrl: "https://digraziatech.com.ar",
    description:
      "Reparación, limpieza profunda, cambio de pasta térmica, formateo con backup seguro y optimización real de PCs y Notebooks en Floresta, Capital Federal (CABA) y soporte remoto. Elegí tu servicio y consultá directo por WhatsApp Business.",
    keywords: [
      "reparacion de pc floresta",
      "servicio tecnico notebook caba",
      "optimizacion de pc lenta",
      "limpieza pc cambio pasta termica",
      "formateo windows backup capital federal",
      "recuperar contraseña windows",
      "tecnico pc floresta",
    ],
  },
} as const;

export type BrandConfig = typeof brandConfig;
