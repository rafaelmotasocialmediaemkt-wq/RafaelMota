import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, Check, ChevronRight, Clapperboard, Layers3, Menu, MessageCircle, Play, Sparkles, Target, Zap } from "lucide-react";

const services = [
  { icon: Target, number: "01", title: "Estratégia digital", text: "Direção, posicionamento e planejamento para sua marca comunicar com intenção." },
  { icon: Clapperboard, number: "02", title: "Conteúdo & Social Media", text: "Conteúdo consistente, criativo e alinhado aos objetivos do negócio." },
  { icon: BarChart3, number: "03", title: "Crescimento & performance", text: "Leitura de dados e otimização contínua para evoluir com estratégia." },
];

const projects = [
  { type: "PLATAFORMA DIGITAL", title: "Pede Zap", text: "Tecnologia para aproximar restaurantes e clientes.", tag: "Produto do ecossistema", tone: "project-blue" },
  { type: "PROJETO DE AUTOMAÇÃO", title: "Dom Miguel", text: "Uma experiência digital para organizar pedidos e atendimento.", tag: "Case de projeto", tone: "project-slate" },
  { type: "ESTRATÉGIA & CONTEÚDO", title: "Projetos MotaRafa", text: "Planejamento e comunicação pensados para cada contexto.", tag: "Marketing digital", tone: "project-light" },
];

export default function Home() {
  return (
    <main>
      <div className="announcement"><span className="announcement-dot" /> ESTRATÉGIA, CRIATIVIDADE E TECNOLOGIA <span className="announcement-line" /> <span className="announcement-small">MOTA RAFA · 2026</span></div>
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Mota Rafa início"><span className="brand-mark">MR</span><span className="brand-copy"><strong>Mota Rafa</strong><small>ESTRATÉGIA & CONTEÚDO</small></span></Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#sobre">Sobre</a><a href="#servicos">Serviços</a><a href="#projetos">Projetos</a><a href="#ecossistema">Ecossistema</a>
        </nav>
        <a className="header-cta" href="#contato">Vamos conversar <ArrowUpRight size={16} /></a>
        <button className="mobile-menu" aria-label="Menu"><Menu size={22} /></button>
      </header>

      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-rule" /> MARKETING COM INTENÇÃO. DIGITAL COM DIREÇÃO.</div>
          <h1>Ideias que<br /><span>ganham direção.</span><br />Marcas que evoluem.</h1>
          <p className="hero-description">Estratégia, conteúdo e soluções digitais para transformar presença em posicionamento e ideias em movimento.</p>
          <div className="hero-actions"><a href="#contato" className="button button-primary">Conheça meu trabalho <ArrowRight size={17} /></a><a href="#projetos" className="button button-ghost"><span className="play-icon"><Play size={12} fill="currentColor" /></span> Explorar projetos</a></div>
          <div className="hero-proof"><div className="proof-symbol"><Sparkles size={17} /></div><p><strong>Aprender. Aplicar. Evoluir.</strong><br /><span>Uma jornada construída com estratégia e prática.</span></p></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="visual-card">
            <div className="visual-card-top"><span>VISÃO ESTRATÉGICA</span><span className="live-dot" /></div>
            <div className="visual-monogram">MR<span>.</span></div>
            <div className="visual-caption"><span>01 / 03</span><span>ESTRATÉGIA & CONTEÚDO</span></div>
          </div>
          <div className="floating-note note-top"><span className="note-icon"><Target size={16} /></span><span><b>Direção</b><small>Clareza antes da ação</small></span></div>
          <div className="floating-note note-bottom"><span className="note-icon"><Zap size={16} /></span><span><b>Movimento</b><small>Ideias que saem do papel</small></span></div>
          <div className="visual-index">MOTA RAFA <span>—</span> DIGITAL STUDIO</div>
        </div>
        <a className="scroll-cue" href="#sobre"><span>ROLE PARA EXPLORAR</span><ArrowDown size={14} /></a>
      </section>

      <section className="intro-strip"><div className="section-shell strip-inner"><span>ESTRATÉGIA</span><i /> <span>CONTEÚDO</span><i /> <span>POSICIONAMENTO</span><i /> <span>TECNOLOGIA</span><i /> <span>CRESCIMENTO</span></div></section>

      <section id="sobre" className="section-shell about-section section-pad">
        <div className="section-kicker">01 — SOBRE</div>
        <div className="about-grid"><div><h2>O digital muda.<br /><span>A estratégia dá sentido.</span></h2></div><div className="about-text"><p className="lead">Sou Rafael Mota, estrategista de marketing e Social Media. Construo minha jornada unindo aprendizado, criatividade e aplicação prática.</p><p>A MotaRafa nasce da vontade de fazer o digital funcionar de verdade: com comunicação clara, decisões conscientes e soluções que respeitam o momento de cada projeto.</p><a className="text-link" href="#contato">Conheça minha jornada <ArrowUpRight size={16} /></a></div></div>
        <div className="principles"><div><span>01</span><b>Aprender</b><small>Buscar repertório e novas perspectivas.</small></div><div><span>02</span><b>Aplicar</b><small>Transformar conhecimento em prática.</small></div><div><span>03</span><b>Evoluir</b><small>Medir, ajustar e seguir em frente.</small></div></div>
      </section>

      <section id="servicos" className="services-section section-pad"><div className="section-shell"><div className="section-heading"><div><div className="section-kicker">02 — O QUE FAZEMOS</div><h2>Estratégia para cada<br /><span>próximo passo.</span></h2></div><p>O trabalho começa entendendo o cenário. A solução vem depois — com intenção, método e clareza.</p></div><div className="service-grid">{services.map((item) => { const Icon = item.icon; return <article className="service-card" key={item.number}><div className="service-card-top"><span>{item.number}</span><Icon size={21} strokeWidth={1.5} /></div><h3>{item.title}</h3><p>{item.text}</p><a href="#contato" aria-label={`Conversar sobre ${item.title}`}><ArrowUpRight size={18} /></a></article>; })}</div></div></section>

      <section id="projetos" className="section-shell projects-section section-pad"><div className="section-heading"><div><div className="section-kicker">03 — PROJETOS EM MOVIMENTO</div><h2>Ideias em prática.<br /><span>Projetos em evolução.</span></h2></div><a href="#contato" className="text-link">Fale sobre seu projeto <ArrowUpRight size={16} /></a></div><div className="project-grid">{projects.map((project) => <article className={`project-card ${project.tone}`} key={project.title}><div className="project-art"><span className="project-art-label">{project.type}</span><div className="project-art-mark">{project.title === "Pede Zap" ? "PZ" : project.title === "Dom Miguel" ? "DM" : "MR"}<span>.</span></div><span className="project-art-arrow"><ArrowUpRight size={19} /></span></div><div className="project-info"><span>{project.tag}</span><h3>{project.title}</h3><p>{project.text}</p></div></article>)}</div></section>

      <section id="ecossistema" className="ecosystem-section section-pad"><div className="section-shell ecosystem-grid"><div><div className="section-kicker">04 — ECOSSISTEMA MOTARAFA</div><h2>Mais que serviços.<br /><span>Um universo de soluções.</span></h2><p className="ecosystem-description">A MotaRafa também desenvolve produtos, experiências e conhecimento para ampliar as possibilidades do digital.</p><a href="#contato" className="button button-light">Explorar o ecossistema <ArrowRight size={17} /></a></div><div className="ecosystem-list"><div><span className="eco-icon"><Layers3 size={20} /></span><span><b>Produtos digitais</b><small>Ferramentas e soluções em desenvolvimento.</small></span><ChevronRight size={18} /></div><div><span className="eco-icon"><BriefcaseBusiness size={20} /></span><span><b>MotaRafa Academy</b><small>Aprendizado, aplicação e crescimento — planejado para 2027.</small></span><ChevronRight size={18} /></div><div><span className="eco-icon"><MessageCircle size={20} /></span><span><b>Conteúdo & comunidade</b><small>Ideias, experiências e conhecimento compartilhado.</small></span><ChevronRight size={18} /></div></div></div></section>

      <section id="contato" className="section-shell contact-section section-pad"><div className="contact-panel"><div className="contact-orb" /><div className="section-kicker">05 — PRÓXIMO PASSO</div><h2>Seu próximo projeto<br />começa com uma <span>conversa.</span></h2><p>Conte um pouco sobre o que você está construindo. Vamos entender o cenário e pensar no melhor caminho.</p><a className="button button-primary" href="mailto:contato@motarafa.com?subject=Vamos%20conversar%20-%20MotaRafa">Iniciar uma conversa <ArrowUpRight size={17} /></a><small className="contact-note">O canal de contato poderá ser atualizado na configuração final do site.</small></div></section>

      <footer className="site-footer"><div className="section-shell footer-main"><Link href="/" className="brand"><span className="brand-mark">MR</span><span className="brand-copy"><strong>Mota Rafa</strong><small>ESTRATÉGIA & CONTEÚDO</small></span></Link><p>Aprender. Aplicar. Evoluir.</p><a href="#top" className="back-top">VOLTAR AO TOPO <ArrowUpRight size={14} /></a></div><div className="section-shell footer-bottom"><span>© 2026 MotaRafa. Todos os direitos reservados.</span><span>ESTRATÉGIA & CONTEÚDO <i /> FEITO PARA EVOLUIR.</span></div></footer>
    </main>
  );
}
