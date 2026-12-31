import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Comece 2027 com a MotaRafa | 15% OFF nos 2 primeiros meses",
 description: "Sua empresa merece uma presença digital estratégica, profissional e consistente. Conheça os pacotes MotaRafa com 15% de desconto nas duas primeiras mensalidades para novos clientes.",
 applicationName: "MotaRafa",
 metadataBase: new URL("https://motarafa.com.br"),
 openGraph: {
  title: "Comece 2027 com a MotaRafa | 15% OFF nos 2 primeiros meses",
  description: "Sua empresa merece uma presença digital estratégica, profissional e consistente. Conheça os pacotes MotaRafa com 15% de desconto nas duas primeiras mensalidades para novos clientes.",
  type: "website",\n  siteName: "MotaRafa",\n  images: ["/motarafa-logo.webp"],
  locale: "pt_BR"
 },
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="pt-BR"><body>{children}</body></html>;
}
