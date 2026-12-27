import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "MotaRafa | Estratégia & Conteúdo",
 description: "Estratégia, conteúdo e soluções digitais para marcas que querem crescer com clareza.",
 applicationName: "MotaRafa",
 metadataBase: new URL("https://motarafa.com.br"),
 openGraph: {
  title: "MotaRafa | Estratégia & Conteúdo",
  description: "Estratégia, conteúdo e soluções digitais para marcas que querem crescer com clareza.",
  type: "website",
  locale: "pt_BR"
 },
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="pt-BR"><body>{children}</body></html>;
}
