"use client";

import Image from "next/image";
import { ArrowUpRight, Check, Eye, MonitorSmartphone, Plus } from "lucide-react";
import { servicesCatalog, type ServiceItem } from "@/data/services";

interface ServicesSectionProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onJumpToQuote: () => void;
  onOpenRelatedCase: (caseId: string) => void;
}

export function ServicesSection({
  selectedServiceIds,
  onToggleService,
  onJumpToQuote,
  onOpenRelatedCase,
}: ServicesSectionProps) {
  const visualCards = servicesCatalog.filter((s) => s.bentoSpan !== "banner");
  const bannerCard = servicesCatalog.find((s) => s.bentoSpan === "banner");

  return (
    <section id="servicios" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Encabezado limpio y humano (sin píldoras IA) */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#dfddd5] pb-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#525459]">
              01 / Elegí tocando las tarjetas
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
              ¿Qué necesita tu PC o Notebook?
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#525459]">
            Tocá una o varias situaciones para sumarlas a tu consulta. Con eso
            armamos el mensaje directo a nuestro WhatsApp Business.
          </p>
        </div>

        {/* Bento Grid Asimétrico protagonizado por fotos reales */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12 sm:gap-5">
          {visualCards.map((service) => (
            <BentoServiceTile
              key={service.id}
              service={service}
              isSelected={selectedServiceIds.includes(service.id)}
              onToggle={() => onToggleService(service.id)}
              onOpenCase={
                service.relatedCaseId
                  ? () => onOpenRelatedCase(service.relatedCaseId!)
                  : undefined
              }
            />
          ))}

          {/* Fila inferior: Tarjeta horizontal de asesoramiento / armado */}
          {bannerCard && (
            <div
              className={`bento-card md:col-span-6 lg:col-span-12 ${
                selectedServiceIds.includes(bannerCard.id)
                  ? "bento-card-selected bg-[#eefbf2]/45"
                  : ""
              }`}
            >
              <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-7">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs font-medium text-[#525459]">
                    {bannerCard.modalityLabel} · {bannerCard.estimatedTime}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-[#141517] sm:text-2xl">
                    {bannerCard.everydayTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#525459] sm:text-[15px]">
                    {bannerCard.plainSummary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleService(bannerCard.id)}
                    aria-pressed={selectedServiceIds.includes(bannerCard.id)}
                    className={
                      selectedServiceIds.includes(bannerCard.id)
                        ? "btn-primary"
                        : "btn-secondary"
                    }
                  >
                    {selectedServiceIds.includes(bannerCard.id) ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Sumado al pedido</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Sumar asesoramiento</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onJumpToQuote}
                    className="btn-graphite"
                  >
                    <span>Ir a WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface BentoServiceTileProps {
  service: ServiceItem;
  isSelected: boolean;
  onToggle: () => void;
  onOpenCase?: () => void;
}

function BentoServiceTile({
  service,
  isSelected,
  onToggle,
  onOpenCase,
}: BentoServiceTileProps) {
  const spanClasses =
    service.bentoSpan === "wide"
      ? "md:col-span-6 lg:col-span-7"
      : service.bentoSpan === "medium"
        ? "md:col-span-6 lg:col-span-5"
        : "md:col-span-3 lg:col-span-4";

  const imageHeightClass =
    service.bentoSpan === "third" ? "aspect-[16/10]" : "aspect-[16/9]";

  return (
    <article
      onClick={onToggle}
      className={`bento-card group relative flex cursor-pointer flex-col overflow-hidden select-none ${spanClasses} ${
        isSelected ? "bento-card-selected" : ""
      }`}
    >
      {/* Bloque visual superior: Foto real del taller o panel limpio de soporte remoto */}
      {service.bentoImage ? (
        <div
          className={`relative w-full overflow-hidden bg-[#141517] ${imageHeightClass}`}
        >
          <Image
            src={service.bentoImage}
            alt={service.bentoImageAlt ?? service.title}
            fill
            sizes={
              service.bentoSpan === "wide"
                ? "(max-width: 1024px) 100vw, 640px"
                : "(max-width: 1024px) 100vw, 420px"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {/* Scrim fotográfico neutro sutil solo para apoyar los chips */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(20,21,23,0.42) 0%, transparent 42%, rgba(20,21,23,0.48) 100%)",
            }}
          />

          {/* Barra superior dentro de la foto: Modalidad + Botón físico de selección */}
          <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
            <span className="rounded-lg bg-[#141517]/80 px-2.5 py-1 text-xs font-medium text-[#faf9f6] backdrop-blur-md">
              {service.modalityLabel}
            </span>

            <SelectionPill
              isSelected={isSelected}
              label={`${isSelected ? "Quitar" : "Elegir"} ${service.shortTitle}`}
              onToggle={onToggle}
            />
          </div>

          {/* Dato real abajo a la izquierda sobre la foto */}
          {service.bentoMetric && (
            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span className="rounded-md bg-white/92 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#141517] shadow-xs backdrop-blur-sm">
                {service.bentoMetric}
              </span>

              {onOpenCase && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenCase();
                  }}
                  className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-md bg-[#141517]/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-[#141517]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ver fotos</span>
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Tarjeta visual de estudio para Soporte Remoto (sin foto de hardware) */
        <div
          className={`relative flex w-full flex-col justify-between border-b border-[#eceae3] bg-[#eceae3]/65 p-4 ${imageHeightClass}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-lg border border-[#dfddd5] bg-white px-2.5 py-1 text-xs font-medium text-[#141517]">
              {service.modalityLabel}
            </span>
            <SelectionPill
              isSelected={isSelected}
              label={`${isSelected ? "Quitar" : "Elegir"} ${service.shortTitle}`}
              onToggle={onToggle}
            />
          </div>

          <div className="my-auto flex items-center gap-3 py-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#dfddd5] bg-white text-[#141517] shadow-2xs">
              <MonitorSmartphone className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-[#15803D]">
                Conexión en vivo supervisada
              </p>
              <p className="text-xs text-[#525459]">
                Ves cada paso en tu pantalla
              </p>
            </div>
          </div>

          {service.bentoMetric && (
            <span className="self-start rounded-md bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#141517] shadow-2xs">
              {service.bentoMetric}
            </span>
          )}
        </div>
      )}

      {/* Texto conciso y súper legible (cero listas de viñetas) */}
      <div
        className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
          isSelected ? "bg-[#eefbf2]/40" : "bg-white"
        }`}
      >
        <div>
          <p className="text-xs font-semibold text-[#525459]">
            {service.title}
          </p>
          <h3 className="mt-1 text-lg font-bold leading-snug text-[#141517] sm:text-xl">
            {service.everydayTitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#525459]">
            {service.plainSummary}
          </p>
        </div>
      </div>
    </article>
  );
}

function SelectionPill({
  isSelected,
  label,
  onToggle,
}: {
  isSelected: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={isSelected}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
        isSelected
          ? "bg-[#15803D] text-white shadow-sm ring-2 ring-white"
          : "border border-[#dfddd5] bg-white/95 text-[#141517] shadow-xs group-hover:border-[#141517]"
      }`}
    >
      {isSelected ? (
        <>
          <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
          <span>Seleccionado</span>
        </>
      ) : (
        <>
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Elegir</span>
        </>
      )}
    </button>
  );
}
