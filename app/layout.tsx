import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Julien | Développeur Web & Designer",
  description:
    "Développeur web et designer basé en Belgique. Livraison rapide de produits digitaux premium : korli.fr, blueportel.fr/.com, créateur TikTok (250K).",
  metadataBase: new URL("https://julien.studio"),
  openGraph: {
    title: "Julien | Développeur Web & Designer",
    description:
      "Développeur/designer belge construisant des expériences rapides et orientées produit : korli.fr, blueportel.fr/.com.",
    type: "website",
    url: "https://julien.studio",
    locale: "fr_BE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Julien | Développeur Web & Designer",
    description:
      "Exécution rapide, craft orienté produit. Projets : korli.fr, blueportel.fr/.com, créateur TikTok (250K).",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${display.variable} ${body.variable} bg-surface text-foreground antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="portfolio-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
