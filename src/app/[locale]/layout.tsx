import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";

import { Noto_Sans_JP, Noto_Sans_KR, Outfit } from "next/font/google";
import type { Metadata, Viewport } from "next";

import { setRequestLocale } from "next-intl/server";

const locales = ["ko", "en", "ja"] as const;

const notoJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-noto-jp",
});

const notoKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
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

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${notoJP.variable} ${notoKR.variable} ${outfit.variable}`}
    >
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <div className="min-h-dvh flex flex-col">{children}</div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
