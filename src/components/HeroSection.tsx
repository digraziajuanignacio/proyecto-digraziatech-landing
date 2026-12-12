"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { brandConfig } from "@/config/brand.config";

interface HeroSectionProps {
  onJumpToQuote: () => void;
}

const HERO_PROOFS = [
  {
    id: "limpieza",
    tab: "Limpieza interna",
    image: "/media/trabajos/limpieza-ryzen/06-gabinete-limpio.webp",
    alt: "Interior de PC limpio, con pasta térmica renovada y cables ordenados",
    tag: "Trabajo real en taller · PC AMD Ryzen",
    caption:
      "Desarme completo, eliminación de polvo compacto y pasta térmica nueva: menos temperatura y cero ruido.",
  },
  {
    id: "velocidad",
    tab: "Velocidad (100% → 6%)",
    image: "/media/trabajos/optimizacion-notebook/02-despues-cpu-6.webp",
    alt: "Notebook Lenovo optimizada funcionando al 6% de procesador",
    tag: "Trabajo real · Notebook Lenovo Celeron",
    caption:
      "Estaba clavada al 100% y tardaba minutos en abrir cualquier cosa. Sin comprar piezas nuevas, bajó al 6%.",
  },
] as const;

export function HeroSection({ onJumpToQuote }: HeroSectionProps) {
  const [activeProofId, setActiveProofId] = useState<string>("limpieza");
  const activeProof =
    HERO_PROOFS.find((p) => p.id === activeProofId) ?? HERO_PROOFS[0];

  return (
    <section id="inicio" className="pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna editorial izquierda: clara, humana y sin ruido */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[#525459]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#15803D] opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#15803D]" />
              </span>
              <span>
                Taller en <strong className="font-semibold text-[#141517]">Floresta, CABA</strong>{" "}
                y soporte remoto{" "}
                <span aria-hidden="true" className="mx-1 text-[#c7c4b8]">
                  ·
                </span>
                <a
                  href="#ubicacion"
                  className="underline decoration-[#c7c4b8] underline-offset-4 transition hover:text-[#141517] hover:decoration-[#141517]"
                >
                  Ver mapa
                </a>
              </span>
            </div>

            <h1 className="mt-5 text-[2.25rem] leading-[1.08] font-bold tracking-tight text-[#141517] sm:text-5xl lg:text-[3.35rem]">
              Tu computadora vuelve a andar rápido, fresca y sin vueltas.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525459] sm:text-[17px]">
              Reparamos, limpiamos por dentro y aceleramos PCs y Notebooks
              cuidando tus fotos y documentos. Sin palabras raras: elegís qué le
              pasa a tu equipo y coordinamos directo por WhatsApp.
            </p>

            {/* Acciones táctiles principales */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="#servicios" className="btn-graphite btn-hero">
                <span>Elegir mi servicio</span>
                <span className="btn-icon-cap" aria-hidden="true">
                  <ArrowDownRight className="h-4 w-4" />
                </span>
              </a>

              <button
                type="button"
                onClick={onJumpToQuote}
                className="btn-primary btn-hero"
              >
                <span>Hablar por WhatsApp</span>
                <span className="btn-icon-cap" aria-hidden="true">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>

            {/* Datos reales separados por líneas finas (cero tarjetas ni viñetas) */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#dfddd5] pt-6">
              <div>
                <dt className="text-xs text-[#525459]">Procesador optimizado</dt>
                <dd className="mt-1 font-display text-lg font-bold tracking-tight text-[#141517] tabular-nums sm:text-2xl">
                  100% → 6%
                </dd>
              </div>
              <div className="border-l border-[#dfddd5] pl-4">
                <dt className="text-xs text-[#525459]">Encendido en video</dt>
                <dd className="mt-1 font-display text-lg font-bold tracking-tight text-[#141517] tabular-nums sm:text-2xl">
                  ~11 seg
                </dd>
              </div>
              <div className="border-l border-[#dfddd5] pl-4">
                <dt className="text-xs text-[#525459]">Formación técnica</dt>
                <dd className="mt-1 font-display text-lg font-bold tracking-tight text-[#141517] sm:text-2xl">
                  {brandConfig.metrics[3].value}
                </dd>
              </div>
            </dl>
          </div>

          {/* Columna derecha: Marco fotográfico real de estudio */}
          <div className="lg:col-span-6">
            <div className="rounded-[26px] border border-[#dfddd5] bg-white p-3 shadow-[0_2px_6px_rgba(20,21,23,0.04),0_20px_44px_-18px_rgba(20,21,23,0.12)] sm:p-4">
              {/* Barra superior del marco con selector táctil */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="font-mono text-xs font-medium text-[#525459]">
                  {activeProof.tag}
                </span>

                <div
                  className="inline-flex rounded-xl border border-[#e6e4dc] bg-[#f5f4f0] p-1"
                  role="tablist"
                  aria-label="Ejemplos reales de taller"
                >
                  {HERO_PROOFS.map((proof) => {
                    const selected = proof.id === activeProof.id;
                    return (
                      <button
                        key={proof.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveProofId(proof.id)}
                        className={`min-h-[34px] cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition ${
                          selected
                            ? "bg-white text-[#141517] shadow-2xs"
                            : "text-[#525459] hover:text-[#141517]"
                        }`}
                      >
                        {proof.tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Foto real sin filtros ni brillos artificiales */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#eceae3] bg-[#141517]">
                <Image
                  src={activeProof.image}
                  alt={activeProof.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Pie editorial simple */}
              <div className="mt-3 flex items-start justify-between gap-4 px-1.5 pb-1">
                <p className="text-sm leading-snug text-[#525459]">
                  {activeProof.caption}
                </p>
                <a
                  href="#resultados"
                  className="shrink-0 text-xs font-semibold text-[#141517] underline decoration-[#c7c4b8] underline-offset-4 transition hover:decoration-[#141517]"
                >
                  Comparar →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
