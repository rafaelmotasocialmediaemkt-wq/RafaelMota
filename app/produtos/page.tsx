import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, GraduationCap, FileText } from "lucide-react";

const products = [
  {
    category: "MATERIAL DIGITAL",
    icon: FileText,
    title: "100 Roteiros Estratégicos",
    description: "Uma biblioteca de ideias e estruturas para planejar conteúdos com mais clareza e consistência.",
    price: "Acesso por compra única",
    checkout: "https://pay.kiwify.com.br/xmcPgyQ",
    action: "Comprar agora",
  },
  {
    category: "MENTORIA INDIVIDUAL",
    icon: GraduationCap,
    title: "Mentoria 1x1",
    description: "Orientação individual para analisar seu momento, organizar prioridades e construir próximos passos.",
    price: "Consulte as condições no checkout",
    checkout: "https://pay.kiwify.com.br/U0BCVyK",
    action: "Ver disponibilidade",
  },
  {
    category: "MENTORIA EM GRUPO",
    icon: BookOpen,
    title: "Mentoria em Grupo",
    description: "Acompanhamento em grupo, troca de experiências e direcionamento para aplicar estratégias no digital.",
    price: "Consulte as condições no checkout",
    checkout: "https://pay.kiwify.com.br/3KRMcZk",
    action: "Ver turma e condições",
  },
];

export default function Products() {
  return (
    <main className="inner-page">
      <header className="inner-header wrap">
        <Link href="/" className="brand">
          <Image src="/motarafa-logo.webp" alt="MotaRafa — Estratégia & Conteúdo" width={210} height={60} className="site-logo" />
        </Link>
        <Link href="/" className="back-link"><ArrowLeft size={15} /> Voltar ao site</Link>
      </header>
      <section className="inner-content wrap">
        <div className="kicker">ECOSSISTEMA MOTARAFA</div>
        <h1>Conhecimento para <em>tirar ideias do papel.</em></h1>
        <p className="inner-intro">Materiais digitais e mentorias para quem quer aprender, organizar e aplicar estratégias no ambiente digital. Escolha uma solução e confira as condições diretamente no checkout.</p>
        <div className="product-grid">
          {products.map(({ icon: Icon, category, title, description, price, checkout, action }) => (
            <article className="product-card" key={title}>
              <div className="product-card-category">{category}</div>
              <Icon size={26} />
              <h2>{title}</h2>
              <p>{description}</p>
              <div className="product-card-price">{price}</div>
              <a className="button button-primary" href={checkout} target="_blank" rel="noreferrer">
                {action} <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
        <div className="product-cta">
          <div><b>Precisa entender qual solução faz sentido?</b><p>Solicite um diagnóstico e explique seu objetivo para a equipe.</p></div>
          <Link href="/#contato" className="button button-primary">Solicitar diagnóstico <ArrowUpRight size={16} /></Link>
        </div>
        <p className="product-disclaimer">A contratação e o pagamento são processados pela Kiwify. Confira descrição, disponibilidade, condições e políticas apresentadas na página de checkout antes de concluir a compra.</p>
      </section>
      <footer className="inner-footer">© 2026 MotaRafa.</footer>
    </main>
  );
}
