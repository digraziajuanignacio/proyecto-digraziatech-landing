import Image from "next/image";
import { brandConfig } from "@/config/brand.config";

interface BrandLogoProps {
  /** 'light' = sobre fondo claro (tinta carbón), 'dark' = sobre fondo grafito */
  surface?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

/**
 * Componente centralizado de marca (listo para futuro rebranding en brand.config.ts).
 */
export function BrandLogo({
  surface = "light",
  showTagline = false,
  className = "",
}: BrandLogoProps) {
  const { name, tagline, logo } = brandConfig.brand;

  if (logo.type === "image") {
    const src = surface === "dark" && logo.srcDark ? logo.srcDark : logo.src;
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <Image
          src={src}
          alt={name}
          width={logo.width}
          height={logo.height}
          className="h-9 w-auto object-contain"
          priority
        />
      </span>
    );
  }

  const isDarkSurface = surface === "dark";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Marca física tipo tecla/módulo de precisión en grafito monocromático */}
      <span
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border font-display text-xs font-bold tracking-tight ${
          isDarkSurface
            ? "border-white/15 bg-white text-[#141517] shadow-xs"
            : "border-[#0a0b0c] bg-[#141517] text-[#faf9f6] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_1px_2px_rgba(20,21,23,0.16)]"
        }`}
        aria-hidden="true"
      >
        <span>{logo.monogram}</span>
        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#15803D]" />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-bold tracking-tight ${
            isDarkSurface ? "text-[#faf9f6]" : "text-[#141517]"
          }`}
        >
          {name}
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-xs ${
              isDarkSurface ? "text-[#a1a3a8]" : "text-[#525459]"
            }`}
          >
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}
