import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/anek-latin/wdth.css";
import "@fontsource-variable/anek-devanagari/wdth.css";
import "./globals.css";

const title = "Aryan Ranjan | Power Management Professional, BSES Delhi";
const description = "Aryan Ranjan, Power Management Professional at BSES Delhi: portfolio management, demand forecasting, scheduling and power markets.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aryanranjan.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Aryan Ranjan", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem("ar-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
