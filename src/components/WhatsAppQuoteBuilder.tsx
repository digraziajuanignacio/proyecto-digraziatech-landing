"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";
import { brandConfig } from "@/config/brand.config";
import { servicesCatalog } from "@/data/services";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  type DeviceType,
  type ModalityPreference,
} from "@/lib/whatsapp";

interface WhatsAppQuoteBuilderProps {
  selectedServiceIds: string[];
  deviceType: DeviceType;
  modality: ModalityPreference;
  clientName: string;
  customNote: string;
  onToggleService: (serviceId: string) => void;
  onClearServices: () => void;
  onChangeDevice: (device: DeviceType) => void;
  onChangeModality: (modality: ModalityPreference) => void;
  onChangeClientName: (name: string) => void;
  onChangeCustomNote: (note: string) => void;
}

const DEVICE_OPTIONS: { value: DeviceType; label: string }[] = [
  { value: "Notebook", label: "Notebook" },
  { value: "PC de escritorio", label: "PC de escritorio" },
  { value: "No estoy seguro / Ambos", label: "No estoy seguro" },
];

const MODALITY_OPTIONS: { value: ModalityPreference; label: string }[] = [
  {
    value: "Llevar el equipo a Floresta (CABA)",
    label: "Llevar a Floresta",
  },
  {
    value: "Soporte remoto (a distancia)",
    label: "A distancia (Remoto)",
  },
  {
    value: "Necesito que me asesores",
    label: "Que me asesoren",
  },
];

export function WhatsAppQuoteBuilder({
  selectedServiceIds,
  deviceType,
  modality,
  clientName,
  customNote,
  onToggleService,
  onClearServices,
  onChangeDevice,
  onChangeModality,
  onChangeClientName,
  onChangeCustomNote,
}: WhatsAppQuoteBuilderProps) {
  const [copied, setCopied] = useState(false);

  const previewMessage = buildWhatsAppMessage({
    selectedServiceIds,
    deviceType,
    modality,
    clientName,
    customNote,
  });

  const whatsappUrl = buildWhatsAppUrl(previewMessage);

  const selectedItems = servicesCatalog.filter((s) =>
    selectedServiceIds.includes(s.id)
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Silencioso si el navegador restringe portapapeles
    }
  };

  return (
    <section id="cotizador" className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-[28px] border border-[#dfddd5] bg-white shadow-[0_2px_6px_rgba(20,21,23,0.04),0_24px_48px_-20px_rgba(20,21,23,0.10)]">
          <div className="grid lg:grid-cols-12">
            {/* Columna izquierda: 3 pasos simples */}
            <div className="p-6 sm:p-9 lg:col-span-7 lg:border-r lg:border-[#eceae3]">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#525459]">
                02 / Tu consulta directa
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#141517] sm:text-3xl">
                Completá dos toques y hablá conmigo por WhatsApp
              </h2>
              <p className="mt-2 text-sm text-[#525459]">
                Consultar no tiene ningún costo. Te respondo personalmente con
                diagnóstico y presupuesto estimado.
              </p>

              {/* Servicios elegidos o selector rápido */}
              <div className="mt-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#141517]">
                    Lo que elegiste
                  </span>
                  {selectedItems.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearServices}
                      className="cursor-pointer text-xs font-medium text-[#525459] underline underline-offset-4 hover:text-[#141517]"
                    >
                      Vaciar selección
                    </button>
                  )}
                </div>

                {selectedItems.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onToggleService(item.id)}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl border border-[#15803D]/40 bg-[#eefbf2] px-3.5 py-1.5 text-xs font-semibold text-[#141517] transition hover:border-[#141517]"
                        aria-label={`Quitar ${item.shortTitle}`}
                      >
                        <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                        <span>{item.shortTitle}</span>
                        <X className="h-3.5 w-3.5 text-[#525459]" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 rounded-xl border border-dashed border-[#c7c4b8] bg-[#faf9f6] px-4 py-3 text-xs text-[#525459]">
                    Todavía no marcaste una tarjeta arriba. Podés tocar cualquiera
                    de estas opciones rápidas o enviarlo así para pedir orientación:
                  </p>
                )}

                {/* Atajos limpios para sumar otro servicio */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {servicesCatalog
                    .filter((s) => !selectedServiceIds.includes(s.id))
                    .map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => onToggleService(service.id)}
                        className="min-h-[34px] cursor-pointer rounded-lg border border-[#dfddd5] bg-[#faf9f6] px-2.5 py-1 text-xs font-medium text-[#525459] transition hover:border-[#141517] hover:bg-white hover:text-[#141517]"
                      >
                        + {service.shortTitle}
                      </button>
                    ))}
                </div>
              </div>

              {/* Tipo de equipo (control segmentado grande) */}
              <div className="mt-7">
                <span className="block text-sm font-bold text-[#141517]">
                  ¿Qué equipo es?
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {DEVICE_OPTIONS.map((opt) => {
                    const active = deviceType === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onChangeDevice(opt.value)}
                        aria-pressed={active}
                        className={`min-h-[46px] cursor-pointer rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                          active
                            ? "border-[#141517] bg-[#141517] text-white shadow-xs"
                            : "border-[#dfddd5] bg-[#faf9f6] text-[#525459] hover:border-[#141517] hover:text-[#141517]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modalidad */}
              <div className="mt-6">
                <span className="block text-sm font-bold text-[#141517]">
                  ¿Cómo te queda más cómodo?
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {MODALITY_OPTIONS.map((opt) => {
                    const active = modality === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => onChangeModality(opt.value)}
                        aria-pressed={active}
                        className={`min-h-[46px] cursor-pointer rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                          active
                            ? "border-[#141517] bg-[#141517] text-white shadow-xs"
                            : "border-[#dfddd5] bg-[#faf9f6] text-[#525459] hover:border-[#141517] hover:text-[#141517]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Campos opcionales simples */}
              <div className="mt-6 grid gap-4 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <label
                    htmlFor="quote-client-name"
                    className="block text-xs font-semibold text-[#525459]"
                  >
                    Tu nombre (opcional)
                  </label>
                  <input
                    id="quote-client-name"
                    type="text"
                    autoComplete="given-name"
                    value={clientName}
                    onChange={(e) => onChangeClientName(e.target.value)}
                    placeholder="Ej: Martín"
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#c7c4b8] bg-white px-3.5 py-2.5 text-base text-[#141517] placeholder:text-[#6e7178]/70 focus:border-[#141517] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-8">
                  <label
                    htmlFor="quote-custom-note"
                    className="block text-xs font-semibold text-[#525459]"
                  >
                    Contanos breve qué pasa (opcional)
                  </label>
                  <input
                    id="quote-custom-note"
                    type="text"
                    value={customNote}
                    onChange={(e) => onChangeCustomNote(e.target.value)}
                    placeholder="Ej: Hace mucho ruido / Tarda en prender"
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#c7c4b8] bg-white px-3.5 py-2.5 text-base text-[#141517] placeholder:text-[#6e7178]/70 focus:border-[#141517] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Columna derecha: Ficha limpia de confirmación y botón táctil a WhatsApp */}
            <div className="flex flex-col justify-between bg-[#faf9f6] p-6 sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-[#dfddd5] pb-4">
                  <div>
                    <p className="font-display text-base font-bold text-[#141517]">
                      {brandConfig.brand.name}
                    </p>
                    <p className="font-mono text-xs text-[#525459] tabular-nums">
                      WhatsApp Business · {brandConfig.contact.whatsappDisplay}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#bbf7d0] bg-[#eefbf2] px-2.5 py-1 text-[11px] font-semibold text-[#15803D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                    Directo
                  </span>
                </div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[#525459]">
                  Mensaje listo para enviar:
                </p>

                <div className="mt-2.5 rounded-2xl border border-[#dfddd5] bg-white p-4 shadow-2xs">
                  <pre className="whitespace-pre-wrap font-sans text-[13.5px] leading-relaxed text-[#141517]">
                    {previewMessage}
                  </pre>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full !min-h-[54px] !text-base"
                >
                  <span>Abrir conversación en WhatsApp</span>
                  <span className="btn-icon-cap" aria-hidden="true">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="btn-secondary !min-h-[42px] !px-3 !py-2 !text-xs"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                        <span className="text-[#15803D]">Texto copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar mensaje</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${brandConfig.contact.email}?subject=${encodeURIComponent(
                      `Consulta servicio técnico - ${brandConfig.brand.name}`
                    )}&body=${encodeURIComponent(previewMessage)}`}
                    className="btn-secondary !min-h-[42px] !px-3 !py-2 !text-xs"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Enviar por correo</span>
                  </a>
                </div>

                <p className="text-center text-xs text-[#6e7178]">
                  Podés modificar o agregar fotos dentro de WhatsApp antes de
                  enviar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
