import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
  IBM_Plex_Sans_Arabic,
  Inter,
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import "./styles/hero.css";
import "./styles/sections.css";
import "./styles/projects.css";
import "./styles/visuals-featured.css";
import "./styles/visuals-compact.css";
import "./styles/journey.css";
import "./styles/responsive.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = "Hossam Elgarhy — Flutter Developer";
const description =
  "Flutter developer building fast, polished apps for Android, iOS, Web & Desktop — from one codebase. Explore live projects, experience and get in touch.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s | Hossam Elgarhy",
  },
  description,
  applicationName: "Hossam Elgarhy — Portfolio",
  authors: [{ name: "Hossam Mohammed Farouk Elgarhy" }],
  keywords: [
    "Hossam Elgarhy",
    "Flutter Developer",
    "Flutter",
    "Dart",
    "Mobile Developer",
    "Web Developer",
    "Desktop Apps",
    "Firebase",
    "Supabase",
    "Portfolio",
    "Egypt",
  ],
  creator: "Hossam Elgarhy",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    title,
    description,
    siteName: "Hossam Elgarhy",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#05060f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const langScript = `(function(){try{var q=new URLSearchParams(location.search).get('lang');var s=localStorage.getItem('hossam-portfolio-lang');var n=(navigator.language||'').toLowerCase();var l=q||s||(n.indexOf('ar')===0?'ar':'en');if(l!=='ar'&&l!=='en')l='en';var d=document.documentElement;d.lang=l;d.dir=l==='ar'?'rtl':'ltr';d.classList.remove('lang-ar','lang-en');d.classList.add('lang-'+l);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`lang-ar ${spaceGrotesk.variable} ${instrumentSerif.variable} ${inter.variable} ${plexArabic.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        <noscript>
          <style>{`.site{opacity:1!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
