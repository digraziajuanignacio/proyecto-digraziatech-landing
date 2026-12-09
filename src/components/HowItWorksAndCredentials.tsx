"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Lock, X, ZoomIn } from "lucide-react";
import { certificatesCatalog, type CertificateItem } from "@/data/credentials";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Elegís qué pasa",
    description:
      "Tocás la tarjeta que describe tu problema (o nos escribís con tus palabras, sin términos técnicos).",
  },
  {
    step: "02",
    title: "Presupuesto sin cargo",
    description:
      "Te decimos por WhatsApp qué conviene hacer y cuánto cuesta antes de tocar tu computadora.",
  },
  {
    step: "03",
    title: "Floresta o a distancia",
    description:
      "Coordinamos entrega en el taller en Floresta (CABA) o lo resolvemos remoto en vivo si es software.",
  },
  {
    step: "04",
    title: "Probada y documentada",
    description:
      "Te enviamos fotos reales del proceso y te la llevás lista, rápida y con tus archivos intactos.",
  },
];

export function HowItWorksAndCredentials() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const primaryCerts = certificatesCatalog.filter((c) => c.tier === "primary");
  const complementaryCerts = certificatesCatalog.filter(
    (c) => c.tier === "complementary"
  );

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCert]);

  return (
    <>
      {/* Cómo trabajamos: 4 columnas editoriales limpias divididas por líneas */}
      <section className="border-y border-[#dfddd5] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#525459]">
              Cómo trabajamos
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#141517] sm:text-3xl">
              Claro desde la primera consulta hasta la entrega
            </h2>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#eceae3]">
            {PROCESS_STEPS.map((item, index) => (
              <div
                key={item.step}
                className={index > 0 ? "lg:px-6" : "lg:pr-6"}
              >
                <span className="font-mono text-xs font-semibold text-[#15803D]">
                  Paso {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#141517]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525459]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificados y Formación Verificada */}
      <section id="certificados" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-[#dfddd5] pb-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#525459]">
                05 / Formación técnica certificada
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#141517] sm:text-4xl">
                Respaldo académico en UTN.BA
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#525459]">
              Certificaciones reales verificables (con número de documento
              protegido por privacidad). Tocá cualquiera para ampliarla.
            </p>
          </div>

          {/* 2 Certificados principales de Hardware (UTN.BA) */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {primaryCerts.map((cert) => (
              <article
                key={cert.id}
                className="bento-card group flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#eceae3] bg-[#faf9f6]"
                  aria-label={`Ampliar certificado ${cert.title}`}
                >
                  <Image
                    src={cert.imageSrc}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-xl border border-[#dfddd5] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#141517] shadow-2xs">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    Ampliar
                  </span>
                </button>

                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#525459]">
                    <span>{cert.institution}</span>
                    <span>{cert.date}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-[#141517]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525459]">
                    {cert.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Formación IT y Software complementaria (UTN Avellaneda + GCBA) */}
          <div className="mt-8 rounded-[24px] border border-[#dfddd5] bg-white p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-2 border-b border-[#eceae3] pb-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-bold text-[#141517] sm:text-lg">
                  Formación complementaria en Software y Desarrollo IT
                </h3>
                <p className="text-xs text-[#525459] sm:text-sm">
                  UTN Facultad Regional Avellaneda y Ministerio de Educación GCBA (Talento Tech)
                </p>
              </div>
              <span className="font-mono text-xs text-[#6e7178]">
                {complementaryCerts.length} certificados
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {complementaryCerts.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="group flex min-h-[68px] w-full min-w-0 cursor-pointer items-center gap-3.5 rounded-2xl border border-[#eceae3] bg-[#faf9f6] p-3 text-left transition hover:border-[#141517] hover:bg-white"
                >
                  <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-[#dfddd5] bg-white">
                    <Image
                      src={cert.imageSrc}
                      alt={cert.title}
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#141517]">
                      {cert.title}
                    </p>
                    <p className="truncate font-mono text-[11px] text-[#525459]">
                      {cert.badge} · {cert.date}
                    </p>
                  </div>
                  <ZoomIn
                    className="h-4 w-4 shrink-0 text-[#6e7178] transition group-hover:text-[#141517]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lightbox de Certificado */}
        {selectedCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#141517]/85 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Certificado: ${selectedCert.title}`}
            onClick={() => setSelectedCert(null)}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#1c1e21] text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
                <div>
                  <span className="font-mono text-xs text-[#a1a3a8]">
                    {selectedCert.institution} · {selectedCert.date}
                  </span>
                  <h3 className="mt-0.5 text-base font-bold sm:text-lg">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Cerrar certificado"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white transition hover:bg-white/10"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex-1 overflow-auto bg-[#141517] p-4">
                <div className="relative mx-auto aspect-[4/3] max-h-[70vh] w-full">
                  <Image
                    src={selectedCert.imageSrc}
                    alt={selectedCert.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 880px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#1c1e21] px-5 py-3 text-xs text-[#a1a3a8]">
                <span className="inline-flex items-center gap-1.5 text-[#86efac]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  DNI censurado por seguridad y privacidad
                </span>
                <span>{selectedCert.program}</span>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
