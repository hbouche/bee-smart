import type { Metadata } from "next";
import "./globals.css";
import { WhatsAppButton } from "./site-chrome";
import { GoogleAnalytics } from "./google-analytics";
import { AmbientPointer } from "./ambient-pointer";

export const metadata: Metadata = {
  metadataBase: new URL("https://bee-smart.ai"),
  verification: {
    google: "009Ef9qmTCHp2g1xC9dwR4uyoMgZulDKNBTHAzqIONE",
    other: { "facebook-domain-verification": "i3tcb8vgly118g6jqf1kfx24eaxraz" },
  },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
  title: "BEE SMART | Transformamos empresas con inteligencia artificial",
  description: "Ayudamos a las empresas a mejorar su trabajo diario con IA y formamos a sus equipos con cursos personalizados. Desde Panamá.",
  openGraph: {
    title: "BEE SMART | Transformamos empresas con inteligencia artificial",
    description: "Ayudamos a las empresas a mejorar su trabajo diario con IA y formamos a sus equipos con cursos personalizados. Desde Panamá.",
    url: "https://bee-smart.ai",
    siteName: "BEE SMART",
    locale: "es_PA",
    type: "website",
    images: [{ url: "/og-empresas.jpg", width: 1200, height: 630, alt: "BEE SMART · Transformamos empresas con inteligencia artificial" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BEE SMART | Transformamos empresas con inteligencia artificial",
    description: "Ayudamos a las empresas a mejorar su trabajo diario con IA y formamos a sus equipos con cursos personalizados. Desde Panamá.",
    images: ["/og-empresas.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://bee-smart.ai/#organization",
              name: "BEE SMART",
              url: "https://bee-smart.ai/",
              email: "hb@bee-smart.ai",
              telephone: "+50764301378",
              areaServed: "Panamá",
            }),
          }}
        />
        <AmbientPointer />
        {children}
        <WhatsAppButton />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
