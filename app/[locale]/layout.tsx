import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { directions, getProfessionalServiceJsonLd, isLocale, locales, siteUrl, type Locale } from "@/lib/i18n";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    siteName: "Eliezer Torjmane",
    images: [{ url: `${siteUrl}/logo.png`, width: 200, height: 200, alt: "Eliezer Torjmane" }]
  },
  twitter: { card: "summary", images: [`${siteUrl}/logo.png`] },
  title: { default: "Eliezer Torjmane", template: "%s" },
  robots: { index: true, follow: true },
  icons: { icon: "/logo.png" }
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const resolvedParams = await params;

  if (!isLocale(resolvedParams.locale)) {
    notFound();
  }

  const locale = resolvedParams.locale as Locale;

  return (
    <html lang={locale} dir={directions[locale]}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getProfessionalServiceJsonLd(locale)) }}
      />
      <Header locale={locale} />
      <main>{children}</main>
      <Footer locale={locale} />
      <WhatsAppButton locale={locale} />
      </body>
    </html>
  );
}
