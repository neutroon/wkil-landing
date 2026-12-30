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
 * Where a paid plan's button goes: the app's sign-up page with the chosen plan. The app keeps
 * the plan in the browser and opens Change plan on it once the merchant is in; a merchant who
 * is already signed in is taken there straight away. Paying for the plan starts from that
 * screen, so this link needs no change when online payment opens in the app.
 */
export function getPlanCheckoutPath(locale: Locale, planId: string) {
  return `${getAuthPath(locale, "signup")}?plan=${encodeURIComponent(planId)}`;
}

export function getAuthPath(locale: Locale, route: "login" | "signup") {
  return `https://go.wkil.app/${locale}/auth/${route}`;
}
