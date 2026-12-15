import type { Metadata } from "next";
import { Nunito, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-logo",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-signature",
});

const siteUrl = "https://fuwavitadeaf.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FUWAVITA | Women, Girls & Disability Inclusion in Tanzania",
    template: "%s | FUWAVITA Tanzania",
  },
  description:
    "Furaha ya Wanawake Wajasiliamali Viziwi Tanzania (FUWAVITA) advances the rights, economic empowerment, Tanzanian Sign Language inclusion, and leadership of women, girls, and children with disabilities.",
  keywords: [
    "FUWAVITA",
    "Furaha ya Wanawake Wajasiliamali Viziwi Tanzania",
    "Women with disabilities Tanzania",
    "Deaf women entrepreneurs Tanzania",
    "Tanzanian Sign Language",
    "Disability inclusion NGO Dar es Salaam",
    "Disability is Not Inability",
  ],
  authors: [{ name: "FUWAVITA Tanzania" }],
  creator: "FUWAVITA",
  publisher: "FUWAVITA",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "FUWAVITA Tanzania",
    title: "FUWAVITA | Empowering Women & Girls With Disabilities in Tanzania",
    description:
      "Disability is Not Inability — championing economic independence, Tanzanian Sign Language inclusion, child protection, and leadership across Tanzania.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FUWAVITA | Women, Girls & Disability Inclusion in Tanzania",
    description:
      "Furaha ya Wanawake Wajasiliamali Viziwi Tanzania — advancing rights, livelihoods, and accessible communication.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "FUWAVITA — Furaha ya Wanawake Wajasiliamali Viziwi Tanzania",
    alternateName: "FUWAVITA",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    slogan: "Disability is Not Inability",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mwananyamala, Kinondoni, Dar es Salaam",
      addressCountry: "TZ",
    },
  };

  return (
    <html
      lang="en"
      className={`${nunito.variable} ${jakarta.variable} ${caveat.variable}`}
    >
      <body className="font-sans antialiased bg-white text-[#102532]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}