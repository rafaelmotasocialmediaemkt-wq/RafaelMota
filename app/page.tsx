"use client";
import Image from "next/image";
import Link from "next/link";
import {useRef,useState} from "react";
import {motarafaPackages} from "@/lib/packages";
import {ArrowRight,ArrowUpRight,BarChart3,Clapperboard,Layers3,Menu,Play,ShieldCheck,Target,X,Zap} from "lucide-react";

const whatsappUrl="https://wa.me/5582993685144?text="+encodeURIComponent("Olá! Vim pelo site da MotaRafa e gostaria de conversar sobre as soluções para o meu negócio. Quero fazer uma avaliação inicial com o especialista.");
const services=[
 {n:"01",icon:Target,title:"Estratégia digital",desc:"Posicionamento, planejamento e direção para decisões mais claras."},
 {n:"02",icon:Clapperboard,title:"Conteúdo & Social Media",desc:"Conteúdo consistente, criativo e alinhado aos objetivos do negócio."},
 {n:"03",icon:BarChart3,title:"Crescimento & performance",desc:"Análise e otimização contínua para evoluir com estratégia."}
];
const projects=[
 {code:"PZ",name:"Pede Zap",type:"TECNOLOGIA • PRODUTO DIGITAL",desc:"Plataforma para aproximar restaurantes e clientes por meio de pedidos digitais.",href:"https://conhecapedezap.vercel.app"},
 {code:"DM",name:"Dom Miguel",type:"AUTOMAÇÃO • ATENDIMENTO",desc:"Experiência digital de cardápio e organização de pedidos.",href:"https://dommiguel.vercel.app/cardapio"},
 {code:"MR",name:"MotaRafa",type:"ESTRATÉGIA • CONTEÚDO",desc:"Projetos de comunicação, posicionamento e presença digital.",href:whatsappUrl}
];
export default function Home(){
 const [menu,setMenu]=useState(false);
 const [videoProgress,setVideoProgress]=useState(0),[videoDuration,setVideoDuration]=useState(0),[videoPlaying,setVideoPlaying]=useState(false);
 const videoRef=useRef<HTMLVideoElement>(null),lastVideoTime=useRef(0);
 function trackVideo(){
  const v=videoRef.current;if(!v||v.paused||v.seeking)return;
  const now=v.currentTime;setVideoProgress(now);
  lastVideoTime.current=now;
 }
 function videoPlay(){if(videoRef.current)lastVideoTime.current=videoRef.current.currentTime;setVideoPlaying(true);}
 function toggleVideo(){const v=videoRef.current;if(!v)return;if(v.paused){v.play().catch(()=>{});}else v.pause();}
 function seekVideo(value:number){const v=videoRef.current;if(v&&Number.isFinite(value)){v.currentTime=value;setVideoProgress(value);lastVideoTime.current=value;}}
 return <main id="top" className="mr-site">
  <div className="mr-topline"><span className="mr-pulse"/> ESTRATÉGIA, CONTEÚDO E TECNOLOGIA <i/> MOTA RAFA • 2026</div>
  <header className="mr-header mr-wrap">
   <Link href="/" className="mr-brand"><Image src="/motarafa-logo.webp" alt="MotaRafa — Estratégia & Conteúdo" width={230} height={66} priority/></Link>
   <nav className={menu?"mr-nav is-open":"mr-nav"}>{["sobre","solucoes","pacotes","projetos","resultados","ecossistema","suporte"].map(x=><a key={x} href={"#"+x} onClick={()=>setMenu(false)}>{x==="solucoes"?"Soluções":x==="resultados"?"Resultados":x[0].toUpperCase()+x.slice(1)}</a>)}</nav>
   <a className="mr-header-cta" href={whatsappUrl} target="_blank" rel="noreferrer">Solicitar diagnóstico <ArrowUpRight size={15}/></a>
   <button className="mr-menu" onClick={()=>setMenu(!menu)} aria-label="Abrir menu">{menu?<X/>:<Menu/>}</button>
  </header>
  <section className="mr-hero mr-wrap">
   <div className="mr-hero-copy"><div className="mr-eyebrow"><span/> MARKETING COM INTENÇÃO. DIGITAL COM DIREÇÃO.</div>
    <h1>Ideias que ganham <em>direção.</em><br/>Marcas que evoluem.</h1>
    <p>Estratégia, conteúdo e soluções digitais para transformar presença em posicionamento e ideias em movimento.</p>
    <div className="mr-actions"><a className="mr-button primary" href="#vsl">Conheça a MotaRafa <ArrowRight size={16}/></a><a className="mr-button secondary" href="#projetos">Explorar projetos <ArrowUpRight size={16}/></a></div>
    <div className="mr-hero-proof"><Zap size={17}/><span><b>Aprender. Aplicar. Evoluir.</b><small>Uma jornada construída com estratégia e prática.</small></span></div>
   </div>
   <div className="mr-hero-art" aria-hidden="true">
    <div className="mr-orbit orbit-a"/><div className="mr-orbit orbit-b"/>
    <img className="mr-hero-watermark" src="https://img.recraft.ai/iV9Hv8YoYdhICeN-syhsIczEa-dkPQeWamPAhvTX5Ys/raw:1/plain/abs://prod/images/edaa1993-410e-4722-817b-99f069175217" alt="" />
    <div className="mr-portrait-stage"><img className="mr-portrait-cutout" src="https://img.recraft.ai/MqSdSIeozdUrZk3iI2sQGkvCNrRPqxdfe3uAvePrZb0/raw:1/plain/abs://prod/images/57908a90-af72-4c2b-919b-2319fcd72566" alt="" /></div>
    <div className="mr-float f-one"><img src="https://img.recraft.ai/zIg1oB0f9XhFwiEbCuypbhF5EuRD5i4i2Pue1uFt7uA/raw:1/plain/abs://prod/images/95a3b1b1-fc55-4623-9ea2-174e15603601" alt="" /><span>DIREÇÃO<small>Clareza antes da ação</small></span></div>
    <div className="mr-float f-two"><img src="https://img.recraft.ai/zIg1oB0f9XhFwiEbCuypbhF5EuRD5i4i2Pue1uFt7uA/raw:1/plain/abs://prod/images/95a3b1b1-fc55-4623-9ea2-174e15603601" alt="" /><span>MOVIMENTO<small>Ideias que saem do papel</small></span></div>
   </div>
   <a className="mr-scroll" href="#vsl">DESLIZE PARA CONHECER ↓</a>
  </section>

  <section id="vsl" className="mr-vsl">
   <div className="mr-wrap">
    <div className="mr-vsl-head"><div><div className="mr-kicker">01 — CONHEÇA A MOTARAFA</div><h2>Antes de falar do seu negócio,<br/><em>conheça nossa visão.</em></h2><p>Uma apresentação sobre visão, método e soluções da MotaRafa.</p></div><div className="mr-vsl-tag"><span className="mr-pulse"/> APRESENTAÇÃO INSTITUCIONAL</div></div>
    <div className="mr-video-frame"><video ref={videoRef} className="mr-video" playsInline preload="metadata" onLoadedMetadata={()=>setVideoDuration(videoRef.current?.duration||0)} onTimeUpdate={trackVideo} onSeeking={()=>{if(videoRef.current){lastVideoTime.current=videoRef.current.currentTime;setVideoProgress(videoRef.current.currentTime);}}} onPlay={videoPlay} onPause={()=>{setVideoPlaying(false);if(videoRef.current)lastVideoTime.current=videoRef.current.currentTime;}}><source src="/vsl_1_final.mp4" type="video/mp4"/>Seu navegador não suporta a reprodução de vídeo.</video><div className="mr-video-controls"><button onClick={toggleVideo} aria-label={videoPlaying?"Pausar apresentação":"Reproduzir apresentação"}>{videoPlaying?"Pausar":"Reproduzir"} <Play size={14}/></button><input aria-label="Progresso da apresentação" type="range" min="0" max={videoDuration||1} step="0.1" value={Math.min(videoProgress,videoDuration||0)} onChange={e=>seekVideo(Number(e.target.value))} style={{"--mr-video-fill":(videoDuration?videoProgress/videoDuration*100:0)+"%"} as React.CSSProperties}/></div><div className="mr-video-progress"><div className="mr-progress-meta"><span>PROGRESSO DA APRESENTAÇÃO</span><b>{videoDuration?Math.round(videoProgress/videoDuration*100):0}%</b></div><div className="mr-progress-track"><span style={{width:(videoDuration?videoProgress/videoDuration*100:0)+"%"}}/></div><small>Conheça nossa apresentação e fale com nosso SDR pelo WhatsApp.</small></div></div>
    <a className="mr-vsl-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
     <span className="mr-vsl-whatsapp-mark">↗</span>
     <span><strong>FALAR AGORA PELO WHATSAPP</strong><small>Inicie sua conversa com nosso SDR de IA</small></span>
     <ArrowUpRight className="mr-vsl-whatsapp-arrow" size={25}/>
    </a>
   </div>
  </section>

  <section id="contato" className="mr-contact"><div className="mr-wrap mr-contact-grid"><div className="mr-contact-copy"><div className="mr-kicker">08 — ATENDIMENTO PELO WHATSAPP</div><h2>Vamos entender o momento do seu negócio e encontrar a <em>próxima direção.</em></h2><p>Inicie uma conversa com nosso SDR de IA. Ele fará algumas perguntas para entender seu cenário e direcionar você para a equipe comercial quando houver aderência.</p><div className="mr-privacy"><ShieldCheck/><span><b>Atendimento com continuidade.</b><small>Se ainda não for o momento de avançar, seu interesse poderá ficar registrado para uma oportunidade futura.</small></span></div></div><div className="mr-form-wrap"><div className="mr-form-card"><div className="mr-form-top"><div><small>PRÓXIMO PASSO</small><h3>Converse com nosso especialista.</h3><p>O SDR vai iniciar sua qualificação pelo WhatsApp.</p></div></div><a className="mr-button primary" href={whatsappUrl} target="_blank" rel="noreferrer">Iniciar conversa no WhatsApp <ArrowUpRight size={16}/></a><small className="mr-autosave">A mensagem inicial já estará preenchida. Basta enviar para começar.</small></div></div></div></section>\n  <div className="mr-ticker"><div>ESTRATÉGIA <i/> CONTEÚDO <i/> POSICIONAMENTO <i/> TECNOLOGIA <i/> CRESCIMENTO <i/> DIREÇÃO <i/> ESTRATÉGIA</div></div>
  <section id="sobre" className="mr-section mr-wrap"><div className="mr-kicker">02 — SOBRE</div><div className="mr-two-col"><h2>O digital muda.<br/><em>A estratégia dá sentido.</em></h2><div><p className="mr-lead">Sou Rafael Mota, estrategista de marketing e Social Media. Construo minha jornada unindo aprendizado, criatividade e aplicação prática.</p><p>A MotaRafa nasce da vontade de fazer o digital funcionar de verdade: com comunicação clara, decisões conscientes e soluções que respeitam o momento de cada projeto.</p></div></div><div className="mr-principles">{[["01","Aprender","Buscar repertório e novas perspectivas."],["02","Aplicar","Transformar conhecimento em prática."],["03","Evoluir","Medir, ajustar e seguir em frente."]].map(a=><div key={a[0]}><small>{a[0]}</small><b>{a[1]}</b><span>{a[2]}</span></div>)}</div></section>
  <section id="solucoes" className="mr-section mr-band"><div className="mr-wrap"><div className="mr-kicker">03 — SOLUÇÕES</div><div className="mr-section-head"><h2>Estratégia para cada<br/><em>próximo passo.</em></h2><p>O trabalho começa entendendo o cenário. A solução vem depois — com intenção, método e clareza.</p></div><div className="mr-services">{services.map(s=><article className="mr-service" key={s.n}><small>{s.n}</small><s.icon/><h3>{s.title}</h3><p>{s.desc}</p><a href={whatsappUrl} target="_blank" rel="noreferrer"><ArrowUpRight/></a></article>)}</div></div></section>
  <section id="projetos" className="mr-section mr-wrap"><div className="mr-kicker">05 — PROJETOS EM MOVIMENTO</div><div className="mr-section-head"><h2>Ideias em prática.<br/><em>Projetos em evolução.</em></h2><a className="mr-text-link" href="#contato">Apresente seu projeto <ArrowUpRight/></a></div><div className="mr-projects">{projects.map(p=><a className="mr-project" href={p.href} key={p.name} target={p.href.startsWith("http")?"_blank":undefined} rel="noreferrer"><div className="mr-project-art"><small>{p.type}</small><b>{p.code}<i>.</i></b><ArrowUpRight/></div><div className="mr-project-copy"><h3>{p.name}</h3><p>{p.desc}</p></div></a>)}</div></section>
  <section id="resultados" className="mr-section mr-wrap mr-cases">
   <div className="mr-kicker">06 — RESULTADOS ESTRATÉGICOS</div>
   <div className="mr-section-head"><h2>Estratégia aplicada.<br/><em>Resultados acompanhados.</em></h2><p>Indicadores reais registrados nos painéis dos projetos, apresentados com seus respectivos períodos.</p></div>
   <div className="mr-case-grid">
    <article className="mr-case">
     <div className="mr-case-top"><span>ESTUDO DE CASO 01</span><span>GUERREIRAS MD</span></div>
     <div className="mr-case-image"><Image src="/guerreiras-case.webp" alt="Registro do case Guerreiras MD" fill sizes="(max-width: 760px) 100vw, 50vw" priority style={{objectFit:"cover"}}/></div>
     <h3>Alcance desde o primeiro dia.</h3>
     <p className="mr-case-period">Resultado do primeiro dia de postagens</p>
     <div className="mr-case-highlight"><b>2.361</b><span>visualizações</span></div>
     <div className="mr-case-metrics">
      <div><b>843</b><span>visualizadores</span></div>
      <div><b>1.328</b><span>visualizações de seguidores</span></div>
      <div><b>1.032</b><span>visualizações de não seguidores</span></div>
      <div><b>1.706</b><span>visualizações em um Reel</span></div>
     </div>
     <p className="mr-case-note">Dados conforme capturas do painel profissional. O período corresponde ao primeiro dia de publicações.</p>
    </article>
    <article className="mr-case">
     <div className="mr-case-top"><span>ESTUDO DE CASO 02</span><span>JÚNIOR IGREEN</span></div>
     <div className="mr-case-image"><Image src="/junior-igreen-case.webp" alt="Registro do case Júnior iGreen" fill sizes="(max-width: 760px) 100vw, 50vw" style={{objectFit:"cover"}}/></div>
     <h3>Mais visibilidade para o perfil.</h3>
     <p className="mr-case-period">Painel de desempenho — período de 7 dias</p>
     <div className="mr-case-highlight"><b>1.208</b><span>visualizações</span></div>
     <div className="mr-case-metrics">
      <div><b>295</b><span>visualizadores</span></div>
      <div><b>488</b><span>visualizações de seguidores</span></div>
      <div><b>720</b><span>visualizações de não seguidores</span></div>
      <div><b>+391,1%</b><span>em relação ao período comparativo exibido</span></div>
     </div>
     <p className="mr-case-note">Dados conforme capturas do painel profissional. Crescimento percentual exibido pela própria plataforma.</p>
    </article>
   </div>
  </section>
  <section id="ecossistema" className="mr-section mr-ecosystem"><div className="mr-wrap mr-two-col"><div><div className="mr-kicker">07 — ECOSSISTEMA MOTARAFA</div><h2>Mais que serviços.<br/><em>Um universo de soluções.</em></h2><p>Produtos, experiências e conhecimento para ampliar as possibilidades do digital.</p></div><div className="mr-eco-list"><Link href="/produtos"><Layers3/><span><b>Produtos digitais</b><small>E-books, mentorias e softwares.</small></span><ArrowUpRight/></Link><a href="https://conhecapedezap.vercel.app" target="_blank" rel="noreferrer"><ShieldCheck/><span><b>Pede Zap & projetos</b><small>Tecnologia aplicada a desafios reais.</small></span><ArrowUpRight/></a><Link href="/academy"><Play/><span><b>MotaRafa Academy</b><small>Aprendizado e aplicação prática — expansão planejada para 2027.</small></span><ArrowUpRight/></Link></div></div></section>

  <section id="suporte" className="mr-section mr-wrap mr-support"><div><div className="mr-kicker">07 — CENTRAL DE SUPORTE</div><h2>Precisa de <em>ajuda?</em></h2><p>Já é cliente ou precisa de suporte sobre um produto? Nossa central pode orientar você.</p></div><Link className="mr-button secondary" href="/suporte">Acessar suporte com IA <ArrowUpRight/></Link></section>
  <section id="pacotes" className="mr-section mr-packages"><div className="mr-wrap"><div className="mr-kicker">04 — PACOTES 2027</div><div className="mr-section-head"><h2>Uma estrutura para cada<br/><em>momento do negócio.</em></h2><p>Planos mensais de gestão de redes sociais. Cada pacote combina planejamento, produção e acompanhamento em níveis diferentes de profundidade.</p></div><div className="mr-package-grid mr-package-grid-detailed">{motarafaPackages.map((pkg,index)=><article className={`mr-package mr-package-detail ${index===1?"featured":""}`} key={pkg.id}><div className="mr-package-top"><small>{String(index+1).padStart(2,"0")} / {pkg.name.toUpperCase()}</small><span>{pkg.tier.toUpperCase()}</span></div><h3>{pkg.name}</h3><p className="mr-package-desc">{pkg.description}</p><div className="mr-package-price"><strong>R$ {pkg.price.toLocaleString("pt-BR")}</strong><span>/ mês</span></div><div className="mr-package-problem"><b>O problema que resolve</b><p>{pkg.problem}</p><p className="mr-package-solution">{pkg.solution}</p></div><div className="mr-package-deliverables"><b className="mr-package-subtitle">Entregáveis</b><div className="mr-deliverable-list">{pkg.deliverables.map((item,i)=><div className="mr-deliverable" key={item.name}><span className="mr-deliverable-number">{String(i+1).padStart(2,"0")}</span><span><b>{item.name}</b><small>{item.benefit}</small></span></div>)}</div></div><div className="mr-package-format"><b>Formatos</b><p>{pkg.formats}</p></div><div className="mr-package-audience"><b>Indicado para</b><p>{pkg.audience}</p></div><a href="#contato" className={`mr-button ${index===1?"primary":"secondary"}`}>Solicitar diagnóstico <ArrowUpRight size={15}/></a></article>)}</div><p className="mr-package-note">Valores dos novos contratos válidos a partir de 4 de março de 2027. Quantidades indicadas representam limites mensais. Formatos e distribuição são definidos conforme diagnóstico e planejamento.</p></div></section>
  <footer className="mr-footer"><div className="mr-wrap mr-footer-main"><Link href="/"><Image src="/motarafa-logo.webp" alt="MotaRafa" width={190} height={54}/></Link><p>Aprender. Aplicar. Evoluir.</p><a href="#top">VOLTAR AO TOPO ↑</a></div><div className="mr-wrap mr-footer-bottom"><span>© 2026 MotaRafa. Todos os direitos reservados.</span><Link href="/privacidade">Privacidade</Link><Link href="/admin">Área administrativa</Link></div></footer>
 </main>;
}
