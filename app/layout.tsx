import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mota Rafa | Estratégia & Conteúdo",
  description: "Estratégia, conteúdo e soluções digitais para marcas que querem crescer com clareza.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
