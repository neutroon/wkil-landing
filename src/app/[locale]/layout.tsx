import type { Metadata } from "next";
import { Alexandria, Geist, IBM_Plex_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { LookAround } from "@/components/LookAround";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { siteName } from "@/lib/seo";
import { resolveWidgetEmbedConfig } from "@/lib/widget-embed";

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/** Headlines only: a wide, heavy Arabic and Latin face named after the city. */
const alexandria = Alexandria({
  variable: "--font-display",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  applicationName: siteName,
  icons: {
    icon: "/assets/wkil-mark.svg",
    shortcut: "/assets/wkil-mark.svg",
    apple: "/assets/wkil-mark.svg",
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale: Locale = localeParam;
  setRequestLocale(locale);

  const dir = locale === "ar" ? "rtl" : "ltr";
  const widgetEmbed = resolveWidgetEmbedConfig(process.env);

  return (
    <html
      lang={locale}
      dir={dir}
      data-wkil-theme="nile"
      className={`${geistSans.variable} ${plexArabic.variable} ${alexandria.variable}`}
    >
      <body>
        <NextIntlClientProvider locale={locale} messages={{}}>
          {children}
          <LookAround />
        </NextIntlClientProvider>

        {widgetEmbed ? (
          <script
            src={widgetEmbed.scriptSrc}
            defer
            data-site-key={widgetEmbed.siteKey}
            data-api-base={widgetEmbed.apiBase}
            data-locale={locale}
          />
        ) : null}
      </body>
    </html>
  );
}
