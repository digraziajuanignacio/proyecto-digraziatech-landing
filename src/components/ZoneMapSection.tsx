"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, MapPin } from "lucide-react";
import { brandConfig } from "@/config/brand.config";

function MapSkeleton() {
  return (
    <div
      className="flex h-full w-full items-center justify-center rounded-2xl bg-[#eceae3] text-xs font-medium text-[#525459]"
      aria-busy="true"
    >
      Cargando mapa de Floresta…
    </div>
  );
}

const FlorestaLeafletMap = dynamic(
  () =>
    import("./FlorestaLeafletMap").then((mod) => mod.FlorestaLeafletMap),
  {
    ssr: false,
    loading: () => <MapSkeleton />,
  }
);

interface ZoneMapSectionProps {
  onJumpToQuote: () => void;
}

export function ZoneMapSection({ onJumpToQuote }: ZoneMapSectionProps) {
  const { nearbyZones, map } = brandConfig.contact.location;

  return (
    <section
      id="ubicacion"
      className="border-y border-[#dfddd5] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Columna izquierda: Referencia de zona sin exponer dirección exacta */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#525459]">
              <MapPin className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
              <span>Zona de atención · Sin dirección exacta</span>
            </div>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#141517] sm:text-3xl">
              Taller de referencia en Floresta, CABA
            </h2>

            <p className="mt-3 text-[15px] leading-relaxed text-[#525459]">
              {map.privacyNote}
            </p>

            {/* Referencias prácticas de ubicación */}
            <ul className="mt-5 space-y-2.5 border-t border-[#eceae3] pt-4 text-sm text-[#141517]">
              {map.landmarks.map((landmark) => (
                <li key={landmark} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>{landmark}</span>
                </li>
              ))}
            </ul>

            {/* Barrios cercanos */}
            <div className="mt-5">
              <p className="text-xs font-semibold text-[#525459]">
                Cerca de:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {nearbyZones.map((zone) => (
                  <span
                    key={zone}
                    className="rounded-lg border border-[#dfddd5] bg-[#faf9f6] px-2.5 py-1 text-xs font-medium text-[#141517]"
                  >
                    {zone}
                  </span>
                ))}
              </div>
            </div>

            {/* Acciones compactas */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onJumpToQuote}
                className="btn-primary !min-h-[44px] !text-sm"
              >
                <span>Coordinar turno por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={map.googleMapsAreaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !min-h-[44px] !text-sm"
              >
                <span>Ver en Google Maps</span>
                <ArrowUpRight className="h-4 w-4 text-[#525459]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Columna derecha: Mapa interactivo enmarcado */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#dfddd5] bg-[#faf9f6] p-2.5 shadow-[0_2px_6px_rgba(20,21,23,0.04),0_18px_36px_-18px_rgba(20,21,23,0.10)]">
              <div className="h-[290px] w-full sm:h-[350px]">
                <FlorestaLeafletMap />
              </div>
              <p className="px-2 pb-1 pt-2.5 text-xs text-[#525459]">
                Radio aproximado (~{map.approxRadiusMeters} m) en Floresta ·
                Arrastrá el mapa o usá + / − para ubicar avenidas y barrios
                cercanos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
