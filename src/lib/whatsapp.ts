import { brandConfig } from "@/config/brand.config";
import { servicesCatalog } from "@/data/services";

export type DeviceType = "Notebook" | "PC de escritorio" | "No estoy seguro / Ambos";
export type ModalityPreference =
  | "Llevar el equipo a Floresta (CABA)"
  | "Soporte remoto (a distancia)"
  | "Necesito que me asesores";

export interface QuoteMessageInput {
  selectedServiceIds: string[];
  deviceType: DeviceType;
  modality: ModalityPreference;
  customNote?: string;
  clientName?: string;
}

/**
 * Genera el texto limpio y estructurado que el cliente verá en la vista previa
 * y que se enviará directamente al WhatsApp Business configurado en brandConfig.
 */
export function buildWhatsAppMessage(input: QuoteMessageInput): string {
  const selectedServices = servicesCatalog.filter((s) =>
    input.selectedServiceIds.includes(s.id)
  );

  const lines: string[] = [];

  const greeting = input.clientName?.trim()
    ? `¡Hola ${brandConfig.brand.name}! Soy ${input.clientName.trim()}.`
    : `¡Hola ${brandConfig.brand.name}! Te escribo desde la web para consultar por un servicio técnico.`;

  lines.push(greeting);
  lines.push("");

  if (selectedServices.length === 1) {
    lines.push(`*Servicio de interés:* ${selectedServices[0].whatsappLabel}`);
  } else if (selectedServices.length > 1) {
    lines.push("*Servicios seleccionados:*");
    selectedServices.forEach((service) => {
      lines.push(`• ${service.whatsappLabel}`);
    });
  } else {
    lines.push("*Consulta:* Necesito asesoramiento técnico para mi equipo.");
  }

  lines.push(`*Equipo:* ${input.deviceType}`);
  lines.push(`*Modalidad:* ${input.modality}`);

  if (input.customNote?.trim()) {
    lines.push("");
    lines.push(`*Detalle adicional:* ${input.customNote.trim()}`);
  }

  lines.push("");
  lines.push("¿Me podrías pasar orientación de presupuesto y disponibilidad?");

  return lines.join("\n");
}

/**
 * Construye el enlace oficial wa.me listo para WhatsApp Business (móvil y web).
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = brandConfig.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Atajo para consultas rápidas de un solo servicio o mensaje libre.
 */
export function buildQuickWhatsAppUrl(serviceId?: string, extraContext?: string): string {
  const message = buildWhatsAppMessage({
    selectedServiceIds: serviceId ? [serviceId] : [],
    deviceType: "No estoy seguro / Ambos",
    modality: "Necesito que me asesores",
    customNote: extraContext,
  });
  return buildWhatsAppUrl(message);
}
