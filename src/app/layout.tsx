import type { Metadata } from "next";
import { DM_Sans, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://shahadbusaleh.github.io/ShahadBusaleh/";
const OG_IMAGE = `${SITE_URL}og.jpg`;
const DESCRIPTION =
  "AI Product Builder in Saudi Arabia: Arabic-first agentic AI and RAG products, from business need to shipped product. 1st place at Rkiza V-Camp 2026 and AgentX Hackathon finalist.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Shahad Busaleh — AI Product Builder",
  description: DESCRIPTION,
  keywords: [
    "Shahad Busaleh",
    "AI Product Builder",
    "AI Engineer",
    "Technical Product",
    "Agentic AI",
    "Multi-Agent Systems",
    "RAG",
    "Saudi Arabia",
  ],
  authors: [{ name: "Shahad Busaleh" }],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Shahad Busaleh — AI Product Builder",
    description:
      "I turn business needs into shipped AI products people can trust, owning both the engineering and the product decisions.",
    url: SITE_URL,
    siteName: "Shahad Busaleh",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Shahad Busaleh — AI Product Builder" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shahad Busaleh — AI Product Builder",
    description:
      "I turn business needs into shipped AI products people can trust, owning both the engineering and the product decisions.",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${notoArabic.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
