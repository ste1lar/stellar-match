import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";

import { Noto_Sans_JP, Noto_Sans_KR, Outfit } from "next/font/google";
import type { Metadata, Viewport } from "next";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { Sidebar, Aside, MobileHeader, BottomTabs } from "@/features/layout";
import type { NavLabels } from "@/shared/config/navigation";

const locales = ["ko", "en", "ja"] as const;

const notoJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-jp",
});

const notoKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-kr",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

// 공통 메타데이터 (언어 상관 없이 공용)
export const metadata: Metadata = {
  title: {
    default: "Stellar Match",
    template: "%s | Stellar Match",
  },
  description:
    "Stellar Match is an open matching platform where people connect freely through profiles and signals.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Stellar Match",
    description:
      "Connect freely through profiles and signals. An open matching experience built for the web.",
    siteName: "Stellar Match",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Stellar Match - Open Matching Platform",
      },
    ],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

type Props = {
  children: React.ReactNode;
  // Next 15 스타일: params는 Promise
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  // 반드시 await
  const { locale } = await params;

  if (!locales.includes(locale as (typeof locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = (await import(`../../../messages/${locale}.json`))
    .default as Record<string, any>;

  const tLayout = await getTranslations("layout");
  const layoutStrings: {
    guest: string;
    login: string;
    appTitle: string;
    nav: NavLabels;
  } = {
    guest: tLayout("guest"),
    login: tLayout("login"),
    appTitle: tLayout("appTitle"),
    nav: {
      home: tLayout("nav.home"),
      matching: tLayout("nav.matching"),
      mypage: tLayout("nav.mypage"),
      shop: tLayout("nav.shop"),
    },
  };
  const secondaryPanelStrings = {
    languageLabel: tLayout("language"),
    eventLabel: tLayout("event"),
    newsLabel: tLayout("news"),
    footerText: tLayout("footer"),
  };

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${notoJP.variable} ${notoKR.variable} ${outfit.variable}`}
    >
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className="app-frame flex w-full min-w-0 md:h-dvh md:overflow-hidden">
            <Sidebar
              layoutStrings={layoutStrings}
              secondaryPanelStrings={secondaryPanelStrings}
            />
            <div className="flex-1 min-w-0 flex flex-col relative md:h-dvh md:min-h-0">
              <MobileHeader title={layoutStrings.appTitle} />
              <main className="flex-1 min-w-0 pt-14 pb-20 md:pt-0 md:pb-0 md:overflow-y-auto md:min-h-0">
                {children}
              </main>
              <BottomTabs navLabels={layoutStrings.nav} />
            </div>
            <Aside secondaryPanelStrings={secondaryPanelStrings} />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
