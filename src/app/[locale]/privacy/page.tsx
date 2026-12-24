import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { LandingBrand } from "@/components/LandingBrand";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { Link as LocaleLink } from "@/i18n/navigation";
import { getAuthPath } from "@/lib/routes";
import { getOpenGraphLocale, siteName, siteUrl } from "@/lib/seo";

interface PrivacyPageProps {
  params: Promise<{ locale: string }>;
}

const LAST_UPDATED = new Date(Date.UTC(2026, 11, 24));
const CONTACT_EMAIL = "support@wkil.app";

function formatLastUpdated(locale: Locale) {
  return LAST_UPDATED.toLocaleDateString(
    locale === "ar" ? "ar-EG-u-nu-latn" : "en-US",
    { day: "numeric", month: "long", timeZone: "UTC", year: "numeric" },
  );
}

const privacyCopy = {
  en: {
    title: "Privacy Policy",
    description:
      "How Wkil collects, uses, and protects account, business, and customer conversation data.",
    lastUpdated: "Last updated",
    home: "Home",
    login: "Sign in",
    switchLanguage: "العربية",
    contact: "Contact us",
    sections: [
      {
        title: "What we collect",
        body: [
          "Account details such as name, email, role, and authentication status.",
          "Business profile content such as services, policies, FAQs, brand assets, and reply rules.",
          "Connected channel data needed to receive, organize, and reply to customer messages.",
        ],
      },
      {
        title: "How we use data",
        body: [
          "We use your information to run the Wkil app, prepare AI-assisted replies, save customer context, and improve reliability and security.",
          "We do not sell personal, business, or customer conversation data.",
        ],
      },
      {
        title: "AI and customer conversations",
        body: [
          "Wkil uses the business knowledge you provide to draft replies and flag when a conversation needs human review.",
          "Customer memory keeps useful context, such as interests, follow-up needs, and channel details, for your team and for the AI that answers your customers.",
          "After the AI replies, it updates a short note about that customer, such as what they want, their preferences, and what was agreed, and uses it in later replies to them. Your team can see, edit, or clear the note. It can include details the customer shares in the chat, such as contact, payment, or health details, when they help serve that customer. The note is used only for your business.",
          "To write and use the note, its text is sent with the conversation to the AI provider that writes the replies.",
        ],
      },
      {
        title: "Team memory",
        body: [
          "The AI team in your team chat can remember short notes about you between conversations, such as your preferred language or dialect, how you like answers written, and what you take care of at the business, so you do not have to repeat them.",
          "The team can also keep shared notes about the people and companies your business works with, such as customers, suppliers, and couriers, when someone in the team chat tells it something useful about them (for example, that a customer prefers evening delivery). Products, prices, and policies still belong in your knowledge base, where changes need an owner or admin approval.",
          "Memories about you are personal to you within one business. Other members of the business, including its owner and admins, cannot see them. Notes about people and companies belong to the business: the team uses them for every member of that business, and any member can see them and delete one in Settings, Business notes, or ask the team what it knows about someone or to forget it.",
          "Neither your memories nor the business's notes are ever shared with another business or used to answer your customers.",
          "Memory is on when you start using the team chat, and the chat tells you so the first time. You can turn it off at any time; while it is off, the team neither uses nor keeps memories or business notes in your chats. You can view or delete your memories in Settings, Memory.",
          "Memories stay when you delete a conversation. They are deleted when you leave or are removed from the business, when the business or your account is deleted, or after 13 months without using the team chat in that business.",
          "Notes about people and companies are deleted when the business is deleted, after 13 months without being updated, when a member deletes them in Settings, or within a day after a member asks the team to forget them. If one of your customers asks you to delete their information, delete their note or ask the team to forget them, or contact us.",
          "Please do not share sensitive details such as ID numbers, card numbers, or health information in the team chat.",
          "When the team uses or updates your memories or the business's notes, their text is sent with your message to the AI provider that runs the team (currently Anthropic, and Google where configured), under the same terms as the rest of the team chat. We do not sell memories or notes or use them for advertising.",
        ],
      },
      {
        title: "Security and retention",
        body: [
          "We use access controls, encrypted storage for sensitive credentials, and operational monitoring to protect the service.",
          "You can request account or data deletion, subject to legal, security, and operational retention requirements.",
        ],
      },
      {
        title: "Third-party services",
        body: [
          "When you connect services such as Meta, WhatsApp, or other channels, their own policies also apply.",
          "We only request the permissions needed to provide the connected Wkil features.",
        ],
      },
    ],
  },
  ar: {
    title: "سياسة الخصوصية",
    description:
      "كيف يجمع وكيل بيانات الحساب والنشاط ومحادثات العملاء ويستخدمها ويحميها.",
    lastUpdated: "آخر تحديث",
    home: "الرئيسية",
    login: "تسجيل الدخول",
    switchLanguage: "English",
    contact: "تواصل معنا",
    sections: [
      {
        title: "ما البيانات التي نجمعها",
        body: [
          "بيانات الحساب مثل الاسم والبريد الإلكتروني والدور وحالة التحقق.",
          "محتوى ملف الوكيل مثل الخدمات والسياسات والأسئلة الشائعة وملفات العلامة وتعليمات الرد.",
          "بيانات القنوات المرتبطة اللازمة لاستقبال رسائل العملاء وتنظيمها والرد عليها.",
        ],
      },
      {
        title: "كيف نستخدم البيانات",
        body: [
          "نستخدم بياناتك لتشغيل تطبيق وكيل، وتجهيز ردود مدعومة بالذكاء الاصطناعي، وحفظ سياق العملاء، وتحسين الاعتمادية والأمان.",
          "لا نبيع البيانات الشخصية أو بيانات النشاط أو محادثات العملاء.",
        ],
      },
      {
        title: "الذكاء الاصطناعي ومحادثات العملاء",
        body: [
          "يستخدم الوكيل معرفة النشاط التي تضيفها لصياغة الردود وتحديد المحادثات التي تحتاج مراجعة من موظف.",
          "تحتفظ ذاكرة العميل بسياق مفيد مثل الاهتمامات واحتياج المتابعة وتفاصيل القناة لفريقك وللذكاء الاصطناعي الذي يرد على عملائك.",
          "بعد أن يرد الذكاء الاصطناعي، يحدّث ملاحظة قصيرة عن هذا العميل، مثل ما يريده وتفضيلاته وما تم الاتفاق عليه، ويستخدمها في ردوده التالية عليه. ويستطيع فريقك رؤية الملاحظة أو تعديلها أو مسحها. وقد تتضمن تفاصيل يذكرها العميل في المحادثة، مثل بيانات التواصل أو الدفع أو الصحة، عندما تساعد في خدمته. ولا تُستخدم الملاحظة إلا في نشاطك التجاري.",
          "لكتابة الملاحظة واستخدامها، يُرسَل نصها مع المحادثة إلى مزوّد الذكاء الاصطناعي الذي يكتب الردود.",
        ],
      },
      {
        title: "ذاكرة الفريق",
        body: [
          "يستطيع فريق الذكاء الاصطناعي في محادثة الفريق أن يتذكر ملاحظات قصيرة عنك بين المحادثات، مثل لغتك أو لهجتك المفضلة، وطريقة كتابة الإجابات التي تفضلها، والمهام التي تتولاها في النشاط التجاري، حتى لا تضطر إلى تكرارها.",
          "ويستطيع الفريق أيضًا الاحتفاظ بملاحظات مشتركة عن الأشخاص والشركات التي يتعامل معها نشاطك التجاري، مثل العملاء والموردين وشركات الشحن، عندما يخبره أحد في محادثة الفريق بمعلومة مفيدة عنهم (مثل أن عميلًا يفضّل التوصيل مساءً). أما المنتجات والأسعار والسياسات فمكانها قاعدة المعرفة، حيث يحتاج أي تغيير إلى موافقة المالك أو المسؤول.",
          "ذكرياتك خاصة بك داخل نشاط تجاري واحد، ولا يستطيع الأعضاء الآخرون، بمن فيهم المالك والمسؤولون، رؤيتها. أما الملاحظات عن الأشخاص والشركات فهي ملك النشاط التجاري: يستخدمها الفريق مع كل أعضاء هذا النشاط، ويستطيع أي عضو رؤيتها وحذف أي منها من الإعدادات، ثم ملاحظات النشاط، أو أن يسأل الفريق عمّا يعرفه عن شخص ما أو يطلب منه نسيانه.",
          "لا تُشارَك ذكرياتك ولا ملاحظات النشاط التجاري مع أي نشاط تجاري آخر، ولا تُستخدم أبدًا في الرد على عملائك.",
          "تكون الذاكرة مفعّلة عندما تبدأ استخدام محادثة الفريق، وتخبرك المحادثة بذلك في المرة الأولى. ويمكنك إيقافها في أي وقت، وأثناء إيقافها لا يستخدم الفريق الذكريات ولا ملاحظات النشاط في محادثاتك ولا يحتفظ بها. ويمكنك رؤية ذكرياتك أو حذفها من الإعدادات، ثم الذاكرة.",
          "تبقى الذكريات عند حذف محادثة. وتُحذف عند مغادرتك النشاط التجاري أو إزالتك منه، أو عند حذف النشاط التجاري أو حسابك، أو بعد 13 شهرًا دون استخدام محادثة الفريق في ذلك النشاط التجاري.",
          "تُحذف الملاحظات عن الأشخاص والشركات عند حذف النشاط التجاري، أو بعد 13 شهرًا دون تحديثها، أو عندما يحذفها أحد الأعضاء من الإعدادات، أو خلال يوم من طلب أحد الأعضاء من الفريق نسيانها. وإذا طلب أحد عملائك حذف بياناته، فاحذف ملاحظته أو اطلب من الفريق نسيانه، أو تواصل معنا.",
          "نرجو عدم مشاركة بيانات حساسة مثل أرقام الهوية أو البطاقات أو المعلومات الصحية في محادثة الفريق.",
          "عندما يستخدم الفريق ذكرياتك أو ملاحظات النشاط التجاري أو يحدّثها، يُرسَل نصها مع رسالتك إلى مزوّد الذكاء الاصطناعي الذي يشغّل الفريق (حاليًا Anthropic، وGoogle حيثما تم إعداده)، وفق الشروط نفسها التي تسري على باقي محادثة الفريق. ولا نبيع الذكريات أو الملاحظات ولا نستخدمها للإعلانات.",
        ],
      },
      {
        title: "الأمان والاحتفاظ بالبيانات",
        body: [
          "نستخدم صلاحيات وصول، وتخزينًا مشفرًا للبيانات الحساسة، ومراقبة تشغيلية لحماية الخدمة.",
          "يمكنك طلب حذف الحساب أو البيانات، مع مراعاة متطلبات الاحتفاظ القانونية والأمنية والتشغيلية.",
        ],
      },
      {
        title: "الخدمات الخارجية",
        body: [
          "عند ربط خدمات مثل ميتا أو واتساب أو أي قنوات أخرى، تنطبق سياسات هذه الخدمات أيضًا.",
          "نطلب فقط الصلاحيات اللازمة لتشغيل مزايا وكيل المرتبطة.",
        ],
      },
    ],
  },
} satisfies Record<
  Locale,
  {
    title: string;
    description: string;
    lastUpdated: string;
    home: string;
    login: string;
    switchLanguage: string;
    contact: string;
    sections: Array<{ title: string; body: string[] }>;
  }
>;

function getRouteLocale(localeParam: string): Locale {
  if (!isLocale(localeParam)) {
    notFound();
  }

  return localeParam;
}

function getPrivacyPath(locale: Locale) {
  return `/${locale}/privacy`;
}

function getPrivacyLanguageAlternates() {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [locale, getPrivacyPath(locale)]),
    ),
    "x-default": getPrivacyPath("ar"),
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const locale = getRouteLocale((await params).locale);
  const copy = privacyCopy[locale];
  const path = getPrivacyPath(locale);

  return {
    metadataBase: siteUrl,
    title: `${copy.title} | ${siteName}`,
    description: copy.description,
    alternates: {
      canonical: path,
      languages: getPrivacyLanguageAlternates(),
    },
    openGraph: {
      title: `${copy.title} | ${siteName}`,
      description: copy.description,
      url: path,
      siteName,
      locale: getOpenGraphLocale(locale),
      type: "article",
      images: [
        {
          url: "/assets/wkil-logo.svg",
          alt: siteName,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const locale = getRouteLocale((await params).locale);
  setRequestLocale(locale);

  const copy = privacyCopy[locale];
  const loginPath = getAuthPath(locale, "login");
  const alternateLocale: Locale = locale === "ar" ? "en" : "ar";

  return (
    <>
      <header className="site-header">
        <div className="shell header-row">
          <LocaleLink className="brand" href="/" locale={locale} aria-label={copy.home}>
            <LandingBrand />
          </LocaleLink>
          <div className="header-actions">
            <LocaleLink
              className="header-link"
              href="/privacy"
              hrefLang={alternateLocale}
              lang={alternateLocale}
              locale={alternateLocale}
            >
              {copy.switchLanguage}
            </LocaleLink>
            <a className="button button-secondary button-small header-cta" href={loginPath}>
              {copy.login}
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="privacy-main">
        <h1>{copy.title}</h1>
        <p className="privacy-lead">{copy.description}</p>
        <p className="privacy-updated">
          {copy.lastUpdated}: {formatLastUpdated(locale)}
        </p>

        {copy.sections.map((section) => (
          <section className="privacy-section" key={section.title}>
            <h2>{section.title}</h2>
            <ul>
              {section.body.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

        <section className="privacy-section">
          <h2>{copy.contact}</h2>
          <p>
            <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-row">
          <LocaleLink className="brand" href="/" locale={locale} aria-label={copy.home}>
            <LandingBrand />
          </LocaleLink>
          <div className="footer-links">
            <LocaleLink className="header-link" href="/" locale={locale}>
              {copy.home}
            </LocaleLink>
          </div>
        </div>
      </footer>
    </>
  );
}
