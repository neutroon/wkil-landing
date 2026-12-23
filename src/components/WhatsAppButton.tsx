import { getWhatsAppUrl } from "@/lib/routes";
import { WHATSAPP } from "./ChannelStrip";

interface WhatsAppButtonProps {
  label: string;
  /** Written into the visitor's chat, ready to send or change. */
  message: string;
}

export function WhatsAppButton({ label, message }: WhatsAppButtonProps) {
  return (
    <a
      className="button button-secondary button-whatsapp"
      href={getWhatsAppUrl(message)}
      rel="noopener noreferrer"
      target="_blank"
    >
      <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
        <path d={WHATSAPP} />
      </svg>
      {label}
    </a>
  );
}
