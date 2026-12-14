import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Analytics from "./analytics";

const archivo = localFont({
  src: "./fonts/ArchivoVF.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
});

const siteUrl = "https://espejozen.cl";
const title = "Patricio Cordero, Tech Lead and Senior Software Engineer";
const description =
  "I turn complex problems into reliable software. Tech Lead and Senior Software Engineer in Concepción, Chile, with 15 years building software.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · Patricio Cordero",
  },
  description,
  keywords: [
    "Patricio Cordero",
    "Tech Lead",
    "Senior Software Engineer",
    "Software Engineer",
    "TypeScript",
    "Node.js",
    "React",
    "React Native",
    "Chile",
  ],
  authors: [{ name: "Patricio Cordero", url: siteUrl }],
  creator: "Patricio Cordero",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Patricio Cordero",
    title,
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Patricio Cordero, I turn complex problems into reliable software" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "ADdf_eLwEwXgzCfGnN9i38twrSVO4VUqjZk3QtdjjL4",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={archivo.variable}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
