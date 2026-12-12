"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { LocateFixed, Minus, Plus } from "lucide-react";
import { brandConfig } from "@/config/brand.config";

export function FlorestaLeafletMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  const { centerLat, centerLng, defaultZoom, approxRadiusMeters, areaBadge } =
    brandConfig.contact.location.map;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [centerLat, centerLng],
      zoom: defaultZoom,
      minZoom: 12,
      maxZoom: 16,
      scrollWheelZoom: false,
      zoomControl: false,
      attributionControl: true,
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
    }).addTo(map);

    // Radio aproximado sin pin de calle exacta para proteger privacidad del taller
    L.circle([centerLat, centerLng], {
      radius: approxRadiusMeters,
      color: "#15803D",
      weight: 2,
      opacity: 0.8,
      dashArray: "6 6",
      fillColor: "#15803D",
      fillOpacity: 0.14,
      interactive: false,
    }).addTo(map);

    // Píldora centrada HTML pura (evita depender de los PNG por defecto de Leaflet)
    L.marker([centerLat, centerLng], {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: "",
        iconSize: [148, 32],
        iconAnchor: [74, 16],
        html: `<div style="display:flex;align-items:center;justify-content:center;gap:6px;width:148px;height:32px;border-radius:9999px;background:#ffffff;border:1.5px solid #15803D;box-shadow:0 4px 14px rgba(20,21,23,0.16);font-family:var(--font-dm-sans),system-ui,sans-serif;font-size:12px;font-weight:700;color:#141517;white-space:nowrap;"><span style="width:8px;height:8px;border-radius:9999px;background:#15803D;display:inline-block;flex-shrink:0;"></span><span>Zona Floresta</span></div>`,
      }),
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [approxRadiusMeters, centerLat, centerLng, defaultZoom]);

  const handleZoomIn = () => {
    mapRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapRef.current?.zoomOut();
  };

  const handleRecenter = () => {
    mapRef.current?.setView([centerLat, centerLng], defaultZoom, {
      animate: true,
    });
  };

  return (
    <div className="floresta-map relative z-0 isolate h-full w-full overflow-hidden rounded-2xl bg-[#eceae3]">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label="Mapa interactivo de referencia en Floresta, Capital Federal"
      />

      {/* Indicador superior izquierdo de zona aproximada */}
      <div className="pointer-events-none absolute left-3 top-3 z-[450] inline-flex max-w-[calc(100%-64px)] items-center gap-2 rounded-full border border-[#dfddd5] bg-white/92 px-3 py-1.5 text-xs font-semibold text-[#141517] shadow-xs backdrop-blur-sm">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#15803D] opacity-65" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#15803D]" />
        </span>
        <span className="sm:hidden">Zona aprox. · Floresta</span>
        <span className="hidden sm:inline">{areaBadge}</span>
      </div>

      {/* Controles limpios arriba a la derecha */}
      <div
        className="absolute right-3 top-3 z-[450] flex flex-col gap-1.5"
        role="group"
        aria-label="Controles del mapa"
      >
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Acercar mapa"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#dfddd5] bg-white/95 text-[#141517] shadow-xs backdrop-blur-sm transition hover:border-[#141517] hover:bg-white"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Alejar mapa"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#dfddd5] bg-white/95 text-[#141517] shadow-xs backdrop-blur-sm transition hover:border-[#141517] hover:bg-white"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleRecenter}
          aria-label="Centrar mapa en Floresta"
          title="Volver a centrar en Floresta"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#dfddd5] bg-white/95 text-[#15803D] shadow-xs backdrop-blur-sm transition hover:border-[#141517] hover:bg-white"
        >
          <LocateFixed className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
