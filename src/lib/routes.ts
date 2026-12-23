import type { Locale } from "@/i18n/config";

export const supportEmail = "support@wkil.app";

/** The sales number people write to on WhatsApp; the same one as on getwkil.com. */
export const whatsappDisplay = "01515277663";

/** Opens a WhatsApp chat with us, with the first message already written. */
export function getWhatsAppUrl(message: string) {
  return `https://wa.me/201515277663?text=${encodeURIComponent(message)}`;
}

export const metaPricingUrl =
  "https://business.whatsapp.com/products/platform-pricing";

/**
 * Where a paid plan's button goes. Today that is sign-up carrying the chosen plan;
 * once Paymob checkout is live in the app, only this function has to change.
 */
export function getPlanCheckoutPath(locale: Locale, planId: string) {
  return `${getAuthPath(locale, "signup")}?plan=${encodeURIComponent(planId)}`;
}

export function getAuthPath(locale: Locale, route: "login" | "signup") {
  return `https://go.wkil.app/${locale}/auth/${route}`;
}
