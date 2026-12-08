"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Minus, Plus } from "lucide-react";
import { brandConfig } from "@/config/brand.config";
import { faqItems } from "@/data/credentials";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "./BrandLogo";

interface LocationFaqFooterProps {
  onJumpToQuote: () => void;
}

export function LocationFaqFooter({ onJumpToQuote }: LocationFaqFooterProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const directWhatsappUrl = buildQuickWhatsAppUrl();

  return (
    <>
      {/* Ubicación Floresta + Canales sobrios */}
      <section className="border-t border-[#dfddd5] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Zona de atención */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#525459]">
                <MapPin className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                <span>{brandConfig.contact.location.fullLabel}</span>
              </div>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
                Taller en Floresta y atención remota
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#525459]">
                Recibimos equipos con turno coordinado en Floresta, Capital
                Federal (te pasamos la dirección exacta por WhatsApp al agendar).
                Y si tu problema es de lentitud, Windows o programas, también lo
                resolvemos a distancia sin que te muevas.
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold text-[#525459]">
                  Barrios cercanos habituales:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {brandConfig.contact.location.nearbyZones.map((zone) => (
                    <span
                      key={zone}
                      className="rounded-lg border border-[#dfddd5] bg-[#faf9f6] px-3 py-1 text-xs font-medium text-[#141517]"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Canales directos (coherencia monocromática + verde principal) */}
            <div className="flex flex-col justify-center divide-y divide-[#dfddd5] rounded-[24px] border border-[#dfddd5] bg-[#faf9f6] px-6 py-2 lg:col-span-5">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[76px] items-center justify-between gap-4 py-4"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                    WhatsApp Business (respuesta rápida)
                  </span>
                  <p className="mt-0.5 font-display text-lg font-bold text-[#141517] tabular-nums">
                    {brandConfig.contact.whatsappDisplay}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15803D] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={brandConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[76px] items-center justify-between gap-4 py-4"
              >
                <div>
                  <span className="text-xs font-medium text-[#525459]">
                    Instagram · Más trabajos y videos
                  </span>
                  <p className="mt-0.5 font-display text-lg font-bold text-[#141517]">
                    {brandConfig.contact.instagramHandle}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#dfddd5] bg-white text-[#141517] transition group-hover:border-[#141517]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={`mailto:${brandConfig.contact.email}`}
                className="group flex min-h-[76px] items-center justify-between gap-4 py-4"
              >
                <div className="min-w-0">
                  <span className="text-xs font-medium text-[#525459]">
                    Correo electrónico
                  </span>
                  <p className="mt-0.5 truncate font-display text-base font-bold text-[#141517] sm:text-lg">
                    {brandConfig.contact.email}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#dfddd5] bg-white text-[#141517] transition group-hover:border-[#141517]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes editoriales con líneas limpias */}
      <section id="faq" className="border-t border-[#dfddd5] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#525459]">
            06 / Preguntas frecuentes
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
            Dudas habituales antes de consultar
          </h2>

          <div className="mt-8 divide-y divide-[#dfddd5] border-y border-[#dfddd5]">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold text-[#141517] sm:text-lg">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#dfddd5] bg-white text-[#141517]">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-10 text-[15px] leading-relaxed text-[#525459]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer sobrio en Grafito Carbón Mate */}
      <footer className="bg-[#141517] text-[#a1a3a8]">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pb-16">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 md:flex-row md:items-center">
            <div className="max-w-lg">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                ¿Hablamos sobre lo que necesita tu computadora?
              </h2>
              <p className="mt-2 text-sm text-[#a1a3a8]">
                Presupuesto gratis, trato directo y explicaciones claras.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onJumpToQuote}
                className="btn-secondary !bg-white/10 !border-white/15 !text-white hover:!bg-white/15"
              >
                Elegir servicios
              </button>
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Escribir por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <BrandLogo surface="dark" showTagline />

            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {brandConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[#a1a3a8] transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#6e7178] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {brandConfig.brand.name} ·{" "}
              {brandConfig.contact.location.fullLabel}
            </p>
            <p>
              {brandConfig.contact.instagramHandle} · {brandConfig.contact.email}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
