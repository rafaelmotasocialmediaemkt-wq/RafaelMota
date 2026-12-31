"use client";
import Image from "next/image";
import Link from "next/link";
import {useRef,useState} from "react";
import {motarafaPackages} from "@/lib/packages";
import {ArrowRight,ArrowUpRight,BarChart3,Clapperboard,Layers3,Menu,Play,ShieldCheck,Target,X,Zap} from "lucide-react";

const whatsappUrl="https://wa.me/5582993685144?text="+encodeURIComponent("Olá! Vim pelo site da MotaRafa e gostaria de conversar sobre as soluções para o meu negócio. Quero fazer uma avaliação inicial com o especialista.");
const campaignPrices={essencial:{normal:497,promo:422.45},crescimento:{normal:697,promo:592.45},performance:{normal:997,promo:847.45}} as const;
const campaignDeliverables:Record<string,string[]>={
 essencial:["Diagnóstico inicial","Planejamento mensal","Estratégia de conteúdo","Criação de artes","Criação de legendas","Calendário editorial","Agendamento de publicações","Relatório mensal","Até 12 publicações mensais"],
 crescimento:["Todos os recursos do Essencial","Estratégia de posicionamento","Copywriting estratégico","Criação de carrosséis","Edição de vídeos e Reels","Análise de indicadores (KPIs)","Reunião de acompanhamento","Até 20 publicações mensais"],
 performance:["Todos os recursos do Crescimento","Planejamento estratégico avançado","Campanhas temáticas","Ações comerciais","Relatórios estratégicos","Reuniões estratégicas","Monitoramento contínuo","Até 28 publicações mensais"]
};
function campaignWhatsAppUrl(pkg:{id:string;name:string}){
 const p=campaignPrices[pkg.id as keyof typeof campaignPrices];
 const message=["Olá! Quero solicitar uma proposta da campanha Comece 2027 com a MotaRafa.","Pacote escolhido: "+pkg.name,"Origem: campanha promocional de início de ano 2027","Condição: 15% de desconto nas duas primeiras mensalidades para novos clientes.","Valor promocional nos 2 primeiros meses: "+p.promo.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})+"/mês.","A partir do 3º mês: "+p.normal.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})+"/mês.","Solicito avaliação e proposta comercial."].join("\\n");
 return "https://wa.me/5582993685144?text="+encodeURIComponent(message);
}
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
   <nav className={menu?"mr-nav is-open":"mr-nav"}>{["sobre","solucoes","pacotes","projetos","resultados","suporte"].map(x=><a key={x} href={"#"+x} onClick={()=>setMenu(false)}>{x==="solucoes"?"Soluções":x==="resultados"?"Resultados":x[0].toUpperCase()+x.slice(1)}</a>)}<Link href="/produtos" onClick={()=>setMenu(false)}>Produtos</Link></nav>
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
  </section>\n\n  <div className="mr-ticker"><div>ESTRATÉGIA <i/> CONTEÚDO <i/> POSICIONAMENTO <i/> TECNOLOGIA <i/> CRESCIMENTO <i/> DIREÇÃO <i/> ESTRATÉGIA</div></div>
  <section id="sobre" className="mr-section mr-wrap"><div className="mr-kicker">02 — SOBRE</div><div className="mr-two-col"><h2>O digital muda.<br/><em>A estratégia dá sentido.</em></h2><div><p className="mr-lead">Sou Rafael Mota, estrategista de marketing e Social Media. Construo minha jornada unindo aprendizado, criatividade e aplicação prática.</p><p>A MotaRafa nasce da vontade de fazer o digital funcionar de verdade: com comunicação clara, decisões conscientes e soluções que respeitam o momento de cada projeto.</p></div></div><div className="mr-principles">{[["01","Aprender","Buscar repertório e novas perspectivas."],["02","Aplicar","Transformar conhecimento em prática."],["03","Evoluir","Medir, ajustar e seguir em frente."]].map(a=><div key={a[0]}><small>{a[0]}</small><b>{a[1]}</b><span>{a[2]}</span></div>)}</div></section>
  <section id="solucoes" className="mr-section mr-band"><div className="mr-wrap"><div className="mr-kicker">03 — SOLUÇÕES</div><div className="mr-section-head"><h2>Estratégia para cada<br/><em>próximo passo.</em></h2><p>O trabalho começa entendendo o cenário. A solução vem depois — com intenção, método e clareza.</p></div><div className="mr-services">{services.map(s=><article className="mr-service" key={s.n}><small>{s.n}</small><s.icon/><h3>{s.title}</h3><p>{s.desc}</p><a href={whatsappUrl} target="_blank" rel="noreferrer"><ArrowUpRight/></a></article>)}</div></div></section>
  <section id="projetos" className="mr-section mr-wrap"><div className="mr-kicker">05 — PROJETOS ATIVOS</div><div className="mr-section-head"><h2>Trabalho em campo.<br/><em>Projetos reais.</em></h2><p>Experiências e projetos que fazem parte da atuação atual.</p></div><div className="mr-projects mr-projects-active"><a className="mr-project" href="https://dommiguel.vercel.app/cardapio" target="_blank" rel="noreferrer"><div className="mr-project-art mr-project-dommiguel"><small>PIZZARIA E SANDUBARIA</small><b>DOM MIGUEL</b><i>PROJETO DIGITAL</i></div><div className="mr-project-copy"><small>ATENDIMENTO • OPERAÇÃO DIGITAL</small><h3>Dom Miguel</h3><p>Experiência digital para cardápio e organização de pedidos.</p></div></a><article className="mr-project"><div className="mr-project-photo"><Image src="/guerreiras-case.webp" alt="Projeto Guerreiras MD" fill sizes="(max-width: 760px) 90vw, 33vw" style={{objectFit:"cover"}}/></div><div className="mr-project-copy"><small>ESTRATÉGIA • SOCIAL MEDIA</small><h3>Guerreiras MD</h3><p>Projeto de presença digital e acompanhamento de desempenho.</p></div></article><article className="mr-project"><div className="mr-project-photo"><Image src="/junior-igreen-case.webp" alt="Projeto Júnior iGreen" fill sizes="(max-width: 760px) 90vw, 33vw" style={{objectFit:"cover"}}/></div><div className="mr-project-copy"><small>ESTRATÉGIA • CONTEÚDO</small><h3>Júnior iGreen</h3><p>Conteúdo e evolução de visibilidade no ambiente digital.</p></div></article></div></section>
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
  <section id="suporte" className="mr-section mr-wrap mr-support"><div><div className="mr-kicker">07 — CENTRAL DE SUPORTE</div><h2>Precisa de <em>ajuda?</em></h2><p>Já é cliente ou precisa de suporte sobre um produto? Nossa central pode orientar você.</p></div><Link className="mr-button secondary" href="/suporte">Acessar suporte com IA <ArrowUpRight/></Link></section>
  <section id="pacotes" className="mr-section mr-packages"><div className="mr-wrap"><div className="mr-kicker">04 — CAMPANHA COMEÇE 2027 COM A MOTARAFA</div><div className="mr-section-head"><h2>Uma estrutura para cada<br/><em>momento do negócio.</em></h2><p>15% de desconto nas duas primeiras mensalidades para novos clientes. A partir da terceira mensalidade, aplica-se o valor integral do pacote contratado.</p></div><div className="mr-package-grid mr-package-grid-detailed">{motarafaPackages.map((pkg,index)=><article className={`mr-package mr-package-detail ${index===1?"featured":""}`} key={pkg.id}><div className="mr-package-top"><small>{String(index+1).padStart(2,"0")} / {pkg.name.toUpperCase()}</small><span>{pkg.tier.toUpperCase()}</span></div><h3>{pkg.name}</h3><p className="mr-package-desc">{pkg.description}</p><div className="mr-campaign-price"><div><span className="mr-campaign-off">15% OFF</span><del>R$ {campaignPrices[pkg.id as keyof typeof campaignPrices].normal.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}</del></div><strong>R$ {campaignPrices[pkg.id as keyof typeof campaignPrices].promo.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}<small>/ mês nos 2 primeiros meses</small></strong><p>A partir do 3º mês: <b>R$ {campaignPrices[pkg.id as keyof typeof campaignPrices].normal.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}/mês</b></p><small>Condição exclusiva para novos clientes.</small></div><div className="mr-package-problem"><b>O problema que resolve</b><p>{pkg.problem}</p><p className="mr-package-solution">{pkg.solution}</p></div><div className="mr-package-deliverables"><b className="mr-package-subtitle">Entregáveis</b><div className="mr-deliverable-list">{campaignDeliverables[pkg.id].map((item,i)=><div className="mr-deliverable" key={item}><span className="mr-deliverable-number">{String(i+1).padStart(2,"0")}</span><span><b>{item}</b></span></div>)}</div></div><div className="mr-package-format"><b>Formatos</b><p>{pkg.formats}</p></div><div className="mr-package-audience"><b>Indicado para</b><p>{pkg.audience}</p></div><a href={campaignWhatsAppUrl(pkg)} target="_blank" rel="noreferrer" className={`mr-button ${index===1?"primary":"secondary"}`}>Solicitar proposta <ArrowUpRight size={15}/></a></article>)}</div><p className="mr-package-note">Oferta exclusiva para novos clientes: 15% de desconto somente nas duas primeiras mensalidades. A partir da terceira mensalidade, o valor integral indicado será aplicado. A contratação depende de proposta e aprovação comercial. Os valores-base do catálogo permanecem inalterados.</p></div></section>
  <footer className="mr-footer"><div className="mr-wrap mr-footer-main"><Link href="/"><Image src="/motarafa-logo.webp" alt="MotaRafa" width={190} height={54}/></Link><p>Aprender. Aplicar. Evoluir.</p><a href="#top">VOLTAR AO TOPO ↑</a></div><div className="mr-wrap mr-footer-bottom"><span>© 2026 MotaRafa. Todos os direitos reservados.</span><Link href="/privacidade">Privacidade</Link><Link href="/admin">Área administrativa</Link></div></footer>
 </main>;
}
