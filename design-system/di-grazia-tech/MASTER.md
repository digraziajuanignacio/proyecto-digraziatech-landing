# MASTER DESIGN SYSTEM — Di Grazia Tech

Generado y curado bajo la arquitectura **UI/UX Pro Max** (*Primitive → Semantic → Component*).

## 1. Dirección Visual
- **Personalidad:** Estudio Técnico Cálido y Humano (inspirado en *iFixit*, *Apple Support* y *Framework*).
- **Principio rector para público no técnico:** *Mostrar antes que explicar*. Las fotos reales del taller protagonizan el Bento Grid; cada servicio se explica en **una sola frase cotidiana**, sin paredes de viñetas ni jerga innecesaria.
- **Anti-patrones eliminados (Zero AI Slop):**
  - Prohibido el texto con gradiente (`bg-clip-text`).
  - Prohibidos los brillos radiales neón/cian y fondos azul marino SaaS.
  - Prohibido repetir píldoras con íconos arriba de cada título de sección.
  - Prohibidas las listas interminables de tildes (`✓`) dentro de las tarjetas.

## 2. Paleta Cromática (Monocromo Cálido + Un Único Acento Funcional)
- **Canvas principal (`--surface-canvas`):** Piedra cálida `#F5F4F0`
- **Canvas secundario (`--surface-subtle`):** Piedra media `#ECEAE3`
- **Tarjetas / Bento (`--surface-card`):** Blanco papel `#FFFFFF`
- **Contraste oscuro puntual (`--surface-ink`):** Grafito carbón mate `#141517` (neutro puro, sin tinte azul)
- **Texto principal (`--text-primary`):** `#141517` (contraste > 14:1)
- **Texto secundario (`--text-secondary`):** `#525459` (contraste > 6.5:1)
- **Bordes (`--border-subtle` / `--border-strong`):** `#DFDDD5` / `#C8C5BA`
- **Único acento cromático (`--accent-primary`):** Verde sobrio `#15803D` (hover `#166534`, superficie suave `#ECFDF3`), reservado **exclusivamente** para estado seleccionado, indicador de disponibilidad y acción principal hacia WhatsApp Business.

## 3. Tipografía
- **Titulares (`--font-heading`):** `Space Grotesk` (600 / 700, `letter-spacing: -0.025em`, `text-wrap: balance`). Carácter técnico auténtico sin frialdad.
- **Cuerpo e Interfaz (`--font-body`):** `DM Sans` (400 / 500 / 600, `16px` base, `line-height: 1.6`). Lectura amable para cualquier edad.
- **Datos puntuales (`--font-mono`):** `IBM Plex Mono` (`tabular-nums`), solo para numeración (`01`–`04`), métricas reales (`100% → 6%`) y teléfono.

## 4. Componentes Táctiles
- **Botones físicos (`.btn-primary`, `.btn-graphite`, `.btn-secondary`):** Altura mínima `46px` (cumple touch target ≥ 44px), bisel superior interno (`inset 0 1px 0`), sombra multicapa sutil, respuesta física `active:translate-y-[1px]` y cápsula interna para el ícono.
- **Navbar flotante:** Contenedor centrado con esquinas `18px`, superficie translúcida cálida, pista segmentada de navegación y CTA táctil con contador en vivo.
- **Accesibilidad:** Alternativas de clic/teclado para el comparador Antes/Después (WCAG 2.2 AA `dragging-alternative`), anillos de foco visibles de `2px`, soporte completo `prefers-reduced-motion`.
