"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import {
  portfolioCases,
  videoShowcases,
  type PortfolioCase,
} from "@/data/portfolio";

interface PortfolioAndVideosSectionProps {
  activeModalCaseId: string | null;
  onOpenCaseModal: (caseId: string | null) => void;
  onSelectServiceAndQuote: (serviceId: string) => void;
}

type CaseFilter = "todos" | "hardware" | "optimizacion" | "datos";

const CASE_FILTERS: { id: CaseFilter; label: string }[] = [
  { id: "todos", label: `Todos (${portfolioCases.length})` },
  { id: "hardware", label: "Limpieza" },
  { id: "optimizacion", label: "Velocidad" },
  { id: "datos", label: "Backup y Acceso" },
];

export function PortfolioAndVideosSection({
  activeModalCaseId,
  onOpenCaseModal,
  onSelectServiceAndQuote,
}: PortfolioAndVideosSectionProps) {
  const [filter, setFilter] = useState<CaseFilter>("todos");
  const [photoIndex, setPhotoIndex] = useState(0);

  const visibleCases =
    filter === "todos"
      ? portfolioCases
      : portfolioCases.filter((item) => item.category === filter);

  const activeCase: PortfolioCase | null =
    portfolioCases.find((c) => c.id === activeModalCaseId) ?? null;

  useEffect(() => {
    setPhotoIndex(0);
  }, [activeModalCaseId]);

  useEffect(() => {
    if (!activeCase) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenCaseModal(null);
      if (e.key === "ArrowRight") {
        setPhotoIndex((prev) => (prev + 1) % activeCase.photos.length);
      }
      if (e.key === "ArrowLeft") {
        setPhotoIndex(
          (prev) =>
            (prev - 1 + activeCase.photos.length) % activeCase.photos.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCase, onOpenCaseModal]);

  return (
    <section id="trabajos" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Encabezado limpio */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#dfddd5] pb-7 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#525459]">
              04 / Trabajos documentados
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
              Así cuidamos cada equipo en el taller
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 rounded-xl border border-[#dfddd5] bg-white p-1"
            role="tablist"
            aria-label="Filtrar trabajos reales"
          >
            {CASE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-[36px] cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  filter === f.id
                    ? "bg-[#141517] text-white"
                    : "text-[#525459] hover:text-[#141517]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grilla fotográfica editorial (sin listas de viñetas) */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCases.map((item) => (
            <article
              key={item.id}
              className="bento-card group flex flex-col overflow-hidden"
            >
              <button
                type="button"
                onClick={() => onOpenCaseModal(item.id)}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#141517] text-left"
                aria-label={`Abrir las ${item.photos.length} fotos de ${item.title}`}
              >
                <Image
                  src={item.coverImage}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(20,21,23,0.62) 0%, transparent 45%)",
                  }}
                />
                <span className="absolute left-3.5 top-3.5 rounded-lg bg-white/92 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#141517] shadow-2xs backdrop-blur-sm">
                  {item.shortTag}
                </span>
                <span className="absolute bottom-3 left-3.5 font-mono text-xs font-medium text-white">
                  {item.photos.length === 1
                    ? "1 foto real →"
                    : `${item.photos.length} fotos reales →`}
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="font-mono text-[11px] text-[#6e7178]">
                    {item.equipment}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#141517]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525459]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[#eceae3] pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenCaseModal(item.id)}
                    className="btn-secondary flex-1 !min-h-[42px] !px-3 !py-2 !text-xs"
                  >
                    {item.photos.length === 1
                      ? "Ver captura (1)"
                      : `Ver paso a paso (${item.photos.length})`}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectServiceAndQuote(item.serviceId)}
                    className="btn-primary !min-h-[42px] !px-3.5 !py-2 !text-xs"
                    aria-label={`Pedir un servicio como ${item.title}`}
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pedir</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bloque cálido arena para los 2 Videos Reales de Arranque */}
        <div
          id="videos"
          className="mt-16 rounded-[28px] border border-[#dcd7ca] bg-[#e9e5db] p-6 text-[#141517] sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#d6d1c3] pb-7 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#525459]">
                Videos sin cortes ni aceleración
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#141517] sm:text-3xl">
                Velocidad real de encendido después del servicio
              </h3>
            </div>
            <p className="max-w-sm text-sm text-[#525459]">
              Dos casos reales grabados en el taller para que veas cómo responde
              el equipo al prenderlo.
            </p>
          </div>

          <div className="mt-8 grid gap-7 lg:grid-cols-2">
            {videoShowcases.map((vid) => (
              <div
                key={vid.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#dcd7ca] bg-white shadow-[0_1px_2px_rgba(20,21,23,0.04),0_10px_28px_-12px_rgba(20,21,23,0.08)]"
              >
                <div className="relative aspect-video bg-[#2b2926]">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={vid.posterSrc}
                    className="h-full w-full object-contain"
                  >
                    <source src={vid.videoSrc} type="video/mp4" />
                    Tu navegador no soporta video HTML5.
                  </video>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#525459]">
                        {vid.badge}
                      </span>
                      <span className="rounded-md border border-[#bbf7d0] bg-[#eefbf2] px-2.5 py-1 font-mono text-xs font-semibold text-[#15803D] tabular-nums">
                        {vid.highlightMetric}
                      </span>
                    </div>

                    <h4 className="mt-3 text-lg font-bold text-[#141517]">
                      {vid.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#525459]">
                      {vid.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#eceae3] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectServiceAndQuote(vid.serviceId)}
                      className="btn-primary w-full !min-h-[44px] !text-xs sm:!text-sm"
                    >
                      <span>Quiero acelerar el encendido de mi compu</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Lightbox limpio en grafito mate */}
      {activeCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141517]/85 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Fotos del trabajo: ${activeCase.title}`}
          onClick={() => onOpenCaseModal(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#1c1e21] text-[#faf9f6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-mono text-xs text-[#a1a3a8]">
                  {activeCase.equipment} · {activeCase.date}
                </p>
                <h3 className="mt-0.5 text-base font-bold text-white sm:text-lg">
                  {activeCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenCaseModal(null)}
                aria-label="Cerrar galería"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white transition hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1 overflow-y-auto p-4 sm:p-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-black">
                <Image
                  src={activeCase.photos[photoIndex]?.src ?? activeCase.coverImage}
                  alt={activeCase.photos[photoIndex]?.caption ?? activeCase.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 850px"
                  className="object-contain"
                />

                {activeCase.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIndex(
                          (prev) =>
                            (prev - 1 + activeCase.photos.length) %
                            activeCase.photos.length
                        )
                      }
                      aria-label="Foto anterior"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#141517]/85 text-white ring-1 ring-white/20 transition hover:bg-[#141517]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIndex((prev) => (prev + 1) % activeCase.photos.length)
                      }
                      aria-label="Foto siguiente"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#141517]/85 text-white ring-1 ring-white/20 transition hover:bg-[#141517]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}

                {activeCase.photos[photoIndex] && (
                  <span className="absolute left-3 top-3 rounded-lg bg-[#141517]/85 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase text-white backdrop-blur-sm tabular-nums">
                    {activeCase.photos[photoIndex].stage} · {photoIndex + 1} /{" "}
                    {activeCase.photos.length}
                  </span>
                )}
              </div>

              <p className="mt-3 text-center text-sm text-[#e2e3e6]">
                {activeCase.photos[photoIndex]?.caption}
              </p>

              <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                {activeCase.photos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setPhotoIndex(idx)}
                    aria-label={`Ver foto ${idx + 1}`}
                    className={`relative h-16 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                      idx === photoIndex
                        ? "border-[#15803D]"
                        : "border-transparent opacity-55 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.caption}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 bg-[#141517] px-5 py-3.5 sm:flex-row">
              <p className="text-xs text-[#a1a3a8]">
                ¿Necesitás este mismo trabajo en tu computadora?
              </p>
              <button
                type="button"
                onClick={() => {
                  const sid = activeCase.serviceId;
                  onOpenCaseModal(null);
                  onSelectServiceAndQuote(sid);
                }}
                className="btn-primary w-full !min-h-[42px] !text-xs sm:w-auto"
              >
                <span>Sumar este servicio a mi consulta</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
