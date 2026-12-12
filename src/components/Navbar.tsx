"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Menu, X } from "lucide-react";
import { brandConfig } from "@/config/brand.config";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  selectedCount: number;
  onJumpToQuote: () => void;
}

export function Navbar({ selectedCount, onJumpToQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#dfddd5] bg-white/90 px-3.5 py-2.5 shadow-[0_2px_8px_-2px_rgba(20,21,23,0.06),0_16px_32px_-16px_rgba(20,21,23,0.10)] backdrop-blur-xl sm:px-5">
          {/* Izquierda: Marca + Ubicación integrada con divisor fino */}
          <div className="flex items-center gap-3.5">
            <a
              href="#inicio"
              aria-label={`Ir al inicio de ${brandConfig.brand.name}`}
              className="rounded-lg"
            >
              <BrandLogo surface="light" />
            </a>

            <span
              className="hidden h-5 w-px bg-[#dfddd5] lg:inline-block"
              aria-hidden="true"
            />

            <a
              href="#ubicacion"
              className="hidden items-center gap-1.5 text-xs font-medium text-[#525459] underline-offset-4 transition hover:text-[#141517] hover:underline lg:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
              <span>{brandConfig.contact.location.shortLabel}</span>
            </a>
          </div>

          {/* Centro: Pista segmentada tipo dock */}
          <nav
            className="hidden items-center gap-0.5 rounded-xl border border-[#e6e4dc] bg-[#f5f4f0] p-1 md:flex"
            aria-label="Navegación principal"
          >
            {brandConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-[#525459] transition-all hover:bg-white hover:text-[#141517] hover:shadow-2xs"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Derecha: Acción táctil principal */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={onJumpToQuote}
              className="btn-primary !min-h-[40px] !px-3.5 !py-2 !text-[13px]"
            >
              {selectedCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-white px-1.5 font-mono text-[11px] font-bold text-[#15803D] tabular-nums">
                  {selectedCount}
                </span>
              )}
              <span>
                {selectedCount > 0 ? "Ver mi pedido" : "Consultar por WhatsApp"}
              </span>
              <ArrowUpRight className="h-4 w-4 opacity-90" aria-hidden="true" />
            </button>
          </div>

          {/* Controles Móviles (touch targets >= 44px) */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onJumpToQuote}
              className="btn-primary !min-h-[42px] !px-3 !py-2 !text-xs"
            >
              {selectedCount > 0 ? (
                <>
                  <span className="inline-flex h-4 min-w-4 items-center justify-center rounded bg-white px-1 font-mono text-[11px] font-bold text-[#15803D] tabular-nums">
                    {selectedCount}
                  </span>
                  <span>Pedido</span>
                </>
              ) : (
                <span>WhatsApp</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-xl border border-[#c7c4b8] bg-[#faf9f6] text-[#141517] transition hover:border-[#141517]"
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Menú desplegable móvil flotante */}
        {mobileOpen && (
          <div className="mt-2 overflow-hidden rounded-2xl border border-[#dfddd5] bg-white p-3 shadow-xl md:hidden">
            <a
              href="#ubicacion"
              onClick={() => setMobileOpen(false)}
              className="mb-2 flex items-center justify-between gap-2 border-b border-[#eceae3] px-3 pb-2.5 text-xs text-[#525459] transition hover:text-[#141517]"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                <span>
                  Atención en {brandConfig.contact.location.shortLabel} y soporte remoto
                </span>
              </span>
              <span className="font-semibold text-[#15803D]">Ver mapa</span>
            </a>

            <nav className="flex flex-col gap-1" aria-label="Menú móvil">
              {brandConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-semibold text-[#141517] transition hover:bg-[#f5f4f0]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#6e7178]" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJumpToQuote();
              }}
              className="btn-primary mt-3 w-full"
            >
              <span>Escribir por WhatsApp Business</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
