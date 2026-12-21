import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/brand";

// Por padrão nada é indexado; a landing (app/page.tsx) libera só a si mesma.
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Squad Console", template: "%s · Squad Console" },
  description: SITE.descricao,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#070f26" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
