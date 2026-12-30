import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { getAuthPath } from "@/lib/routes";

export const siteName = "Wkil";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://wkil.app",
);

export function getLocalePath(locale: Locale) {
  return `/${locale}`;
}

export function getLanguageAlternates() {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [locale, getLocalePath(locale)]),
    ),
    "x-default": getLocalePath(defaultLocale),
  };
}

export function getAbsoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function getOpenGraphLocale(locale: Locale) {
  return locale === "ar" ? "ar_EG" : "en_US";
}

export function getLanguageTag(locale: Locale) {
  return locale === "ar" ? "ar-EG" : "en-US";
}

export function buildLandingJsonLd({
  currency,
  description,
  locale,
  offers,
  title,
}: {
  currency: string;
  description: string;
  locale: Locale;
  /** One entry per plan, in catalog order. */
  offers: Array<{ name: string; price: number }>;
  title: string;
}) {
  const localePath = getLocalePath(locale);
  const canonicalUrl = getAbsoluteUrl(localePath);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl.origin}/#organization`,
        name: siteName,
        alternateName: "وكيل",
        url: siteUrl.origin,
        logo: getAbsoluteUrl("/assets/wkil-logo.svg"),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl.origin}/#website`,
        name: siteName,
        url: siteUrl.origin,
        inLanguage: getLanguageTag(locale),
        potentialAction: {
          "@type": "RegisterAction",
          target: getAuthPath(locale, "signup"),
          name: locale === "ar" ? "ابدأ ببلاش" : "Start free",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${canonicalUrl}#software`,
        name: title,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: canonicalUrl,
        description,
        inLanguage: getLanguageTag(locale),
        offers: offers.map((offer) => ({
          "@type": "Offer",
          name: offer.name,
          price: String(offer.price),
          priceCurrency: currency,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: String(offer.price),
            priceCurrency: currency,
            valueAddedTaxIncluded: true,
            // Per month, the unit the cards show.
            referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
          },
        })),
      },
    ],
  };
}
