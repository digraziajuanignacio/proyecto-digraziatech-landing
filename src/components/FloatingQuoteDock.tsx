"use client";

import { ArrowUpRight } from "lucide-react";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  type DeviceType,
  type ModalityPreference,
} from "@/lib/whatsapp";

interface FloatingQuoteDockProps {
  selectedServiceIds: string[];
  deviceType: DeviceType;
  modality: ModalityPreference;
  clientName: string;
  customNote: string;
  onJumpToQuote: () => void;
}

export function FloatingQuoteDock({
  selectedServiceIds,
  deviceType,
  modality,
  clientName,
  customNote,
  onJumpToQuote,
}: FloatingQuoteDockProps) {
  const count = selectedServiceIds.length;
  const whatsappUrl = buildWhatsAppUrl(
    buildWhatsAppMessage({
      selectedServiceIds,
      deviceType,
      modality,
      clientName,
      customNote,
    })
  );

  if (count === 0) {
    return null;
  }

  return (
    <div
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-xl sm:bottom-5"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#2a2d32] bg-[#141517] p-2.5 pl-4 text-[#faf9f6] shadow-[0_12px_32px_-8px_rgba(20,21,23,0.45)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg bg-[#15803D] px-2 font-mono text-xs font-bold text-white tabular-nums">
            {count}
          </span>
          <p className="truncate text-xs font-medium sm:text-sm">
            {count === 1 ? "1 servicio elegido" : `${count} servicios elegidos`}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onJumpToQuote}
            className="min-h-[40px] cursor-pointer rounded-xl border border-white/15 bg-white/8 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
          >
            Revisar
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !min-h-[40px] !rounded-xl !px-3.5 !py-2 !text-xs sm:!text-sm"
          >
            <span>Enviar a WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
