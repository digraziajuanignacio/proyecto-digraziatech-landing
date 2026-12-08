# Guía Rápida de Rebranding y Escalabilidad

Esta landing page en **Next.js + React + TypeScript + Tailwind CSS** está estructurada bajo el sistema de diseño **UI/UX Pro Max** (`design-system/di-grazia-tech/MASTER.md`) para que un futuro rebranding (nombre, logo, acento de color o servicios) tome solo minutos.

---

## 1. Cambiar Nombre, Marca, Contacto o Redes

Abrí **`src/config/brand.config.ts`** y editá:

- `brand.name` → Nuevo nombre comercial (actualiza automáticamente Navbar, Footer, `<title>`, SEO, Schema JSON-LD y el saludo en WhatsApp Business).
- `brand.tagline` → Bajada o descripción corta.
- `contact.whatsappNumber` → Número en formato internacional sin `+` ni guiones (ej. `"5491127703621"`).
- `contact.whatsappDisplay` → Formato visible en pantalla.
- `contact.email` e `instagramHandle` / `instagramUrl`.
- `contact.location` → Barrio, ciudad y zonas cercanas.

## 2. Cambiar el Logo por uno Nuevo

1. Guardá tu nuevo logo en **`public/`** (ej. `public/logo.svg` y opcionalmente `public/logo-light.svg` para el footer oscuro).
2. En **`src/config/brand.config.ts`**, cambiá `brand.logo`:

```ts
logo: {
  type: "image",
  src: "/logo.svg",
  srcDark: "/logo-light.svg",
  width: 150,
  height: 38,
},
```

3. Opcional: reemplazá **`src/app/icon.svg`** para actualizar el favicon de la pestaña del navegador.

## 3. Cambiar Colores o Tipografías (Tokens de 3 Capas)

Abrí **`src/app/globals.css`** y modificá los tokens semánticos en `:root`:

- `--surface-canvas`: fondo piedra cálido principal (`#f5f4f0`).
- `--graphite-950`: tinta carbón principal (`#141517`).
- `--accent-primary` / `--accent-primary-hover`: único color de acento para selección y acción principal (`#15803d`).

Las fuentes (`Space Grotesk`, `DM Sans` e `IBM Plex Mono`) están centralizadas en **`src/app/layout.tsx`**.

## 4. Editar Tarjetas del Bento Grid de Servicios

Abrí **`src/data/services.ts`**:

- Cada ítem de `servicesCatalog` controla su tarjeta en el Bento Grid (`everydayTitle`, `title`, `plainSummary`, `bentoImage`, `bentoSpan` y `whatsappLabel`).

## 5. Sumar Nuevos Trabajos, Fotos, Videos o Certificados

- **Fotos optimizadas**: guardalas en `public/media/trabajos/<nuevo-caso>/` (`.webp`) y agregalas en **`src/data/portfolio.ts`**.
- **Videos**: guardalos en `public/media/videos/` y agregalos a `videoShowcases` en **`src/data/portfolio.ts`**.
- **Certificados**: convertilos a `.webp` censurando siempre datos sensibles (DNI) en `public/media/certificados/` y sumalos en **`src/data/credentials.ts`**.

---

## Comandos

```bash
npm run dev    # Servidor local en http://localhost:3000
npm run build  # Build de producción optimizado
npm run start  # Ejecutar build de producción
```
