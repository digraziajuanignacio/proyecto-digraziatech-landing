"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { beforeAfterComparisons } from "@/data/portfolio";

interface BeforeAfterSectionProps {
  onSelectServiceAndQuote: (serviceId: string) => void;
}

export function BeforeAfterSection({
  onSelectServiceAndQuote,
}: BeforeAfterSectionProps) {
  const [activeId, setActiveId] = useState(beforeAfterComparisons[0].id);
  const [position, setPosition] = useState(50);

  const current =
    beforeAfterComparisons.find((item) => item.id === activeId) ??
    beforeAfterComparisons[0];

  const handleSelectTab = (id: string) => {
    setActiveId(id);
    setPosition(50);
  };

  return (
    <section
      id="resultados"
      className="border-y border-[#dfddd5] bg-[#eceae3]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Encabezado editorial con selector segmentado */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#525459]">
              03 / Pruebas reales
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
              El antes y el después en equipos reales
            </h2>
          </div>

          {/* Selector táctil de caso */}
          <div
            className="no-scrollbar flex max-w-full flex-nowrap gap-1 overflow-x-auto rounded-2xl border border-[#dfddd5] bg-white p-1.5"
            role="tablist"
            aria-label="Elegir ejemplo de antes y después"
          >
            {beforeAfterComparisons.map((item) => {
              const isActive = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectTab(item.id)}
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-semibold transition sm:text-[13px] ${
                    isActive
                      ? "bg-[#141517] text-white shadow-xs"
                      : "text-[#525459] hover:bg-[#f5f4f0] hover:text-[#141517]"
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Contenido: Comparador con alternativa de botones + Datos limpios */}
        <div className="mt-9 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="rounded-[26px] border border-[#dfddd5] bg-white p-3 shadow-[0_2px_6px_rgba(20,21,23,0.04),0_20px_40px_-20px_rgba(20,21,23,0.12)] sm:p-4">
              <div className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl bg-[#141517]">
                {/* Capa base: DESPUÉS */}
                <Image
                  src={current.afterImage}
                  alt={current.afterLabel}
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="pointer-events-none object-cover"
                />

                {/* Capa recortada: ANTES */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <Image
                    src={current.beforeImage}
                    alt={current.beforeLabel}
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover"
                  />
                </div>

                {/* Etiquetas sobrias */}
                <span className="pointer-events-none absolute left-3 top-3 rounded-lg bg-[#141517]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
                  ANTES
                </span>
                <span className="pointer-events-none absolute right-3 top-3 rounded-lg bg-[#15803D] px-2.5 py-1 font-mono text-[11px] font-semibold text-white shadow-xs">
                  DESPUÉS
                </span>

                {/* Divisor y manija táctil */}
                <div
                  className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                  style={{ left: `${position}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#dfddd5] bg-white text-[#141517] shadow-lg">
                    <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <input
                  type="range"
                  min={2}
                  max={98}
                  value={position}
                  onChange={(e) => setPosition(Number(e.target.value))}
                  aria-label={`Deslizar para comparar antes y después de ${current.title}`}
                  className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>

              {/* Botones directos (accesibles y obvios para quien no arrastra sliders) */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="text-xs text-[#525459]">
                  Arrastrá la imagen o tocá un botón:
                </span>

                <div className="inline-flex rounded-xl border border-[#e6e4dc] bg-[#f5f4f0] p-1">
                  <button
                    type="button"
                    onClick={() => setPosition(96)}
                    className={`min-h-[32px] cursor-pointer rounded-lg px-3 text-xs font-semibold transition ${
                      position > 75
                        ? "bg-white text-[#141517] shadow-2xs"
                        : "text-[#525459] hover:text-[#141517]"
                    }`}
                  >
                    Ver Antes
                  </button>
                  <button
                    type="button"
                    onClick={() => setPosition(50)}
                    className={`min-h-[32px] cursor-pointer rounded-lg px-3 text-xs font-semibold transition ${
                      position >= 25 && position <= 75
                        ? "bg-white text-[#141517] shadow-2xs"
                        : "text-[#525459] hover:text-[#141517]"
                    }`}
                  >
                    Mitad
                  </button>
                  <button
                    type="button"
                    onClick={() => setPosition(4)}
                    className={`min-h-[32px] cursor-pointer rounded-lg px-3 text-xs font-semibold transition ${
                      position < 25
                        ? "bg-white text-[#15803D] shadow-2xs"
                        : "text-[#525459] hover:text-[#141517]"
                    }`}
                  >
                    Ver Después
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Ficha explicativa limpia con líneas divisorias (sin grillas recargadas) */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#525459]">
              {current.equipment}
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#141517] sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525459]">
              {current.subtitle}
            </p>

            {/* Tabla editorial limpia de resultados */}
            <dl className="mt-6 divide-y divide-[#dfddd5] border-y border-[#dfddd5]">
              {current.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <dt className="text-sm font-medium text-[#141517]">
                    {m.label}
                  </dt>
                  <dd className="flex items-center gap-2.5 font-mono text-sm tabular-nums">
                    <span className="text-[#6e7178] line-through">
                      {m.before}
                    </span>
                    <span className="text-[#6e7178]" aria-hidden="true">
                      →
                    </span>
                    <span className="font-bold text-[#15803D]">{m.after}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <button
              type="button"
              onClick={() => onSelectServiceAndQuote(current.relatedServiceId)}
              className="btn-primary mt-7 w-full sm:w-auto"
            >
              <span>Quiero este resultado en mi equipo</span>
              <span className="btn-icon-cap" aria-hidden="true">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
