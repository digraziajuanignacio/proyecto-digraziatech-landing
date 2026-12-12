"use client";

import { useState } from "react";
import type { DeviceType, ModalityPreference } from "@/lib/whatsapp";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ZoneMapSection } from "./ZoneMapSection";
import { ServicesSection } from "./ServicesSection";
import { WhatsAppQuoteBuilder } from "./WhatsAppQuoteBuilder";
import { BeforeAfterSection } from "./BeforeAfterSection";
import { PortfolioAndVideosSection } from "./PortfolioAndVideosSection";
import { HowItWorksAndCredentials } from "./HowItWorksAndCredentials";
import { LocationFaqFooter } from "./LocationFaqFooter";
import { FloatingQuoteDock } from "./FloatingQuoteDock";

export function LandingExperience() {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [deviceType, setDeviceType] = useState<DeviceType>("Notebook");
  const [modality, setModality] = useState<ModalityPreference>(
    "Llevar el equipo a Floresta (CABA)"
  );
  const [clientName, setClientName] = useState("");
  const [customNote, setCustomNote] = useState("");
  const [activeCaseModalId, setActiveCaseModalId] = useState<string | null>(null);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
    if (serviceId === "soporte-remoto") {
      setModality("Soporte remoto (a distancia)");
    }
  };

  const handleSelectServiceAndQuote = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId]
    );
    scrollToElement("cotizador");
  };

  return (
    <div className="min-h-dvh bg-[#f5f4f0] text-[#141517]">
      <Navbar
        selectedCount={selectedServiceIds.length}
        onJumpToQuote={() => scrollToElement("cotizador")}
      />

      <main>
        <HeroSection onJumpToQuote={() => scrollToElement("cotizador")} />

        <ZoneMapSection onJumpToQuote={() => scrollToElement("cotizador")} />

        <ServicesSection
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onJumpToQuote={() => scrollToElement("cotizador")}
          onOpenRelatedCase={(caseId) => setActiveCaseModalId(caseId)}
        />

        <WhatsAppQuoteBuilder
          selectedServiceIds={selectedServiceIds}
          deviceType={deviceType}
          modality={modality}
          clientName={clientName}
          customNote={customNote}
          onToggleService={handleToggleService}
          onClearServices={() => setSelectedServiceIds([])}
          onChangeDevice={setDeviceType}
          onChangeModality={setModality}
          onChangeClientName={setClientName}
          onChangeCustomNote={setCustomNote}
        />

        <BeforeAfterSection
          onSelectServiceAndQuote={handleSelectServiceAndQuote}
        />

        <PortfolioAndVideosSection
          activeModalCaseId={activeCaseModalId}
          onOpenCaseModal={setActiveCaseModalId}
          onSelectServiceAndQuote={handleSelectServiceAndQuote}
        />

        <HowItWorksAndCredentials />
      </main>

      <LocationFaqFooter onJumpToQuote={() => scrollToElement("cotizador")} />

      <FloatingQuoteDock
        selectedServiceIds={selectedServiceIds}
        deviceType={deviceType}
        modality={modality}
        clientName={clientName}
        customNote={customNote}
        onJumpToQuote={() => scrollToElement("cotizador")}
      />
    </div>
  );
}
