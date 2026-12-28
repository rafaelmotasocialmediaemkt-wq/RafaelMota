"use client";
import Image from "next/image";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {motarafaPackages} from "@/lib/packages";
import {ArrowRight,ArrowUpRight,BarChart3,CheckCircle2,Clapperboard,Layers3,Menu,Play,ShieldCheck,Target,X,Zap,ChevronLeft,ChevronRight} from "lucide-react";

const services=[
 {n:"01",icon:Target,title:"Estratégia digital",desc:"Posicionamento, planejamento e direção para decisões mais claras."},
 {n:"02",icon:Clapperboard,title:"Conteúdo & Social Media",desc:"Conteúdo consistente, criativo e alinhado aos objetivos do negócio."},
 {n:"03",icon:BarChart3,title:"Crescimento & performance",desc:"Análise e otimização contínua para evoluir com estratégia."}
];
const projects=[
 {code:"PZ",name:"Pede Zap",type:"TECNOLOGIA • PRODUTO DIGITAL",desc:"Plataforma para aproximar restaurantes e clientes por meio de pedidos digitais.",href:"https://conhecapedezap.vercel.app"},
 {code:"DM",name:"Dom Miguel",type:"AUTOMAÇÃO • ATENDIMENTO",desc:"Experiência digital de cardápio e organização de pedidos.",href:"https://dommiguel.vercel.app/cardapio"},
 {code:"MR",name:"MotaRafa",type:"ESTRATÉGIA • CONTEÚDO",desc:"Projetos de comunicação, posicionamento e presença digital.",href:"#contato"}
];
const empty={phone:"",name:"",business:"",email:"",instagram:"",service:"",goal:"",details:"",consent:false};
const cards=[
 {title:"Vamos começar pelo seu telefone.",hint:"Assim, sua solicitação fica registrada desde o primeiro passo.",fields:["phone"]},
 {title:"Como podemos chamar você?",hint:"Queremos saber quem está por trás do negócio.",fields:["name","business"]},
 {title:"Onde podemos encontrar você?",hint:"Seu e-mail ajuda a manter o registro da solicitação.",fields:["email","instagram"]},
 {title:"O que você precisa neste momento?",hint:"Selecione a opção que melhor representa seu cenário.",fields:["service","goal"]},
 {title:"Conte um pouco mais.",hint:"Uma breve descrição ajuda nossa equipe a entender seu contexto.",fields:["details","consent"]}
];
export default function Home(){
 const [menu,setMenu]=useState(false);
 const [form,setForm]=useState(empty);
 const [step,setStep]=useState(0),[leadKey,setLeadKey]=useState("");
 const [saving,setSaving]=useState(false),[sent,setSent]=useState(false),[error,setError]=useState("");
 const [watched,setWatched]=useState(0),[unlocked,setUnlocked]=useState(false),[videoProgress,setVideoProgress]=useState(0),[videoDuration,setVideoDuration]=useState(0),[videoPlaying,setVideoPlaying]=useState(false);
 const videoRef=useRef<HTMLVideoElement>(null),lastVideoTime=useRef(0),watchRef=useRef(0);
 const set=(key:keyof typeof empty,value:string|boolean)=>setForm(old=>({...old,[key]:value}));
 useEffect(()=>{
  const key=localStorage.getItem("motarafa_lead_key")||crypto.randomUUID();
  localStorage.setItem("motarafa_lead_key",key);setLeadKey(key);
  const raw=localStorage.getItem("motarafa_lead_draft");
  if(raw){try{const saved=JSON.parse(raw);setForm(old=>({...old,...saved.form}));setStep(Math.min(4,Math.max(0,saved.step||0)));}catch{}}
 },[]);
 useEffect(()=>{localStorage.setItem("motarafa_lead_draft",JSON.stringify({form,step}));},[form,step]);
 function trackVideo(){
  const v=videoRef.current;if(!v||v.paused||v.seeking)return;
  const now=v.currentTime,delta=now-lastVideoTime.current;setVideoProgress(now);
  if(delta>0&&delta<=1.5){watchRef.current=Math.min(60,watchRef.current+delta);setWatched(Math.floor(watchRef.current));}
  lastVideoTime.current=now;
  if(watchRef.current>=60){setUnlocked(true);}
 }
 function videoPlay(){if(videoRef.current)lastVideoTime.current=videoRef.current.currentTime;setVideoPlaying(true);}
 function toggleVideo(){const v=videoRef.current;if(!v)return;if(v.paused){v.play().catch(()=>{});}else v.pause();}
 function seekVideo(value:number){const v=videoRef.current;if(v&&Number.isFinite(value)){v.currentTime=value;setVideoProgress(value);lastVideoTime.current=value;}}
 async function saveStep(nextStep:number,complete=false){
  if(!leadKey){setError("Aguarde um instante e tente novamente.");return false;}
  setSaving(true);setError("");
  try{
   const r=await fetch("/api/leads/draft",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idempotency_key:leadKey,step:nextStep,form,watched_seconds:watched,complete})});
   const d=await r.json();if(!r.ok)throw new Error(d.error||"Não foi possível salvar esta etapa.");
   return true;
  }catch(e){setError(e instanceof Error?e.message:"Falha ao salvar.");return false;}
  finally{setSaving(false);}
 }
 async function next(){
  const required:Record<number,(keyof typeof empty)[]>={0:["phone"],1:["name","business"],2:["email"],3:["service","goal"],4:["consent"]};
  for(const key of required[step]||[]){const value=form[key];if(typeof value==="string"&&!value.trim()){setError("Preencha este campo para continuar.");return;}if(value===false){setError("É necessário autorizar o uso dos dados.");return;}}
  if(step===0&&!/^\+?[0-9 ()-]{10,20}$/.test(form.phone)){setError("Informe um telefone válido com DDD.");return;}
  if(step===2&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)){setError("Informe um e-mail válido.");return;}
  const complete=step===4;const ok=await saveStep(step+1,complete);if(!ok)return;
  if(complete){setSent(true);localStorage.removeItem("motarafa_lead_draft");}
  else setStep(s=>Math.min(4,s+1));
 }
 async function previous(){if(step>0){await saveStep(step);setStep(s=>s-1);}}
 const progress=Math.round(((step+(sent?1:0))/5)*100);
 return <main id="top" className="mr-site">
  <div className="mr-topline"><span className="mr-pulse"/> ESTRATÉGIA, CONTEÚDO E TECNOLOGIA <i/> MOTA RAFA • 2026</div>
  <header className="mr-header mr-wrap">
   <Link href="/" className="mr-brand"><Image src="/motarafa-logo.webp" alt="MotaRafa — Estratégia & Conteúdo" width={230} height={66} priority/></Link>
   <nav className={menu?"mr-nav is-open":"mr-nav"}>{["sobre","solucoes","pacotes","projetos","resultados","ecossistema","suporte"].map(x=><a key={x} href={"#"+x} onClick={()=>setMenu(false)}>{x==="solucoes"?"Soluções":x==="resultados"?"Resultados":x[0].toUpperCase()+x.slice(1)}</a>)}</nav>
   <a className="mr-header-cta" href="#contato">Solicitar diagnóstico <ArrowUpRight size={15}/></a>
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
    <div className="mr-video-frame"><video ref={videoRef} className="mr-video" playsInline preload="metadata" onLoadedMetadata={()=>setVideoDuration(videoRef.current?.duration||0)} onTimeUpdate={trackVideo} onSeeking={()=>{if(videoRef.current){lastVideoTime.current=videoRef.current.currentTime;setVideoProgress(videoRef.current.currentTime);}}} onPlay={videoPlay} onPause={()=>{setVideoPlaying(false);if(videoRef.current)lastVideoTime.current=videoRef.current.currentTime;}}><source src="/vsl_1_final.mp4" type="video/mp4"/>Seu navegador não suporta a reprodução de vídeo.</video><div className="mr-video-controls"><button onClick={toggleVideo} aria-label={videoPlaying?"Pausar apresentação":"Reproduzir apresentação"}>{videoPlaying?"Pausar":"Reproduzir"} <Play size={14}/></button><input aria-label="Progresso da apresentação" type="range" min="0" max={videoDuration||1} step="0.1" value={Math.min(videoProgress,videoDuration||0)} onChange={e=>seekVideo(Number(e.target.value))} style={{"--mr-video-fill":(videoDuration?videoProgress/videoDuration*100:0)+"%"} as React.CSSProperties}/></div><div className="mr-video-progress"><div className="mr-progress-meta"><span>PROGRESSO DA APRESENTAÇÃO</span><b>{videoDuration?Math.round(videoProgress/videoDuration*100):0}%</b></div><div className="mr-progress-track"><span style={{width:(videoDuration?videoProgress/videoDuration*100:0)+"%"}}/></div><small>{unlocked?"1 minuto assistido — formulário liberado.":"Assista a pelo menos 1 minuto para liberar o diagnóstico."}</small></div></div>
   </div>
  </section>

  <section id="contato" className="mr-contact"><div className="mr-wrap mr-contact-grid"><div className="mr-contact-copy"><div className="mr-kicker">08 — DIAGNÓSTICO DE NEGÓCIO</div><h2>Seu próximo projeto começa com uma <em>boa direção.</em></h2><p>Depois de conhecer a MotaRafa, responda algumas perguntas rápidas. Cada etapa é salva individualmente e sua solicitação entra na nossa fila de análise.</p><div className="mr-privacy"><ShieldCheck/><span><b>Seu progresso é salvo a cada etapa.</b><small>Todos os leads seguem para a Machtkin. O contato é feito apenas após qualificação.</small></span></div></div><div className="mr-form-wrap">
   {!unlocked?<div className="mr-locked"><div className="mr-lock-icon"><ShieldCheck/></div><h3>Seu diagnóstico está quase pronto.</h3><p>Assista a pelo menos 1 minuto da apresentação para liberar o formulário.</p><div className="mr-progress-track"><span style={{width:Math.min(100,watched/60*100)+"%"}}/></div><small>{Math.min(60,watched)} de 60 segundos assistidos</small><a href="#vsl" className="mr-button secondary">Continuar apresentação <Play size={15}/></a></div>:sent?<div className="mr-success"><CheckCircle2/><h3>Etapas registradas.</h3><p>Seu diagnóstico foi enviado para análise na Machtkin. A equipe avaliará as informações antes de qualquer contato.</p></div>:<div className="mr-form-card"><div className="mr-form-top"><div><small>DIAGNÓSTICO MOTARAFA</small><h3>{cards[step].title}</h3><p>{cards[step].hint}</p></div><b>{step+1}<i>/</i>5</b></div><div className="mr-form-progress"><div><span>PROGRESSO DO FORMULÁRIO</span><b>{progress}%</b></div><div className="mr-progress-track"><span style={{width:progress+"%"}}/></div></div><div className="mr-fields">
    {step===0&&<label>Telefone com DDD<input autoFocus type="tel" inputMode="tel" placeholder="(82) 99999-9999" value={form.phone} onChange={e=>set("phone",e.target.value)}/></label>}
    {step===1&&<><label>Seu nome<input autoFocus value={form.name} onChange={e=>set("name",e.target.value)} maxLength={100} placeholder="Como podemos chamar você?"/></label><label>Nome do negócio<input value={form.business} onChange={e=>set("business",e.target.value)} maxLength={120} placeholder="Nome da empresa ou projeto"/></label></>}
    {step===2&&<><label>Seu e-mail<input autoFocus type="email" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="voce@email.com"/></label><label>Instagram do negócio <small>OPCIONAL</small><input value={form.instagram} onChange={e=>set("instagram",e.target.value)} placeholder="@seunegocio"/></label></>}
    {step===3&&<><label>Qual solução procura?<select autoFocus value={form.service} onChange={e=>set("service",e.target.value)}><option value="">Selecione uma opção</option>{["Gestão de redes sociais","Estratégia e posicionamento","Conteúdo digital","Consultoria / mentoria","Produto digital ou software","Outro"].map(x=><option key={x}>{x}</option>)}</select></label><label>Qual é seu principal objetivo?<select value={form.goal} onChange={e=>set("goal",e.target.value)}><option value="">Selecione uma opção</option>{["Aumentar visibilidade","Conquistar mais clientes","Organizar comunicação","Melhorar posicionamento","Automatizar processos","Outro"].map(x=><option key={x}>{x}</option>)}</select></label></>}
    {step===4&&<><label>Contexto do seu negócio<textarea autoFocus rows={4} maxLength={1200} value={form.details} onChange={e=>set("details",e.target.value)} placeholder="Conte o que está buscando ou qual desafio deseja resolver."/></label><label className="mr-consent"><input type="checkbox" checked={form.consent} onChange={e=>set("consent",e.target.checked)}/> <span>Autorizo o uso dos dados para análise desta solicitação, conforme a <Link href="/privacidade" target="_blank">Política de Privacidade</Link>.</span></label></>}
   </div>{error&&<p className="mr-error">{error}</p>}<div className="mr-form-actions">{step>0&&<button className="mr-button secondary" onClick={previous} disabled={saving}><ChevronLeft size={16}/> Voltar</button>}<button className="mr-button primary" onClick={next} disabled={saving}>{saving?"Salvando...":step===4?"Enviar diagnóstico":"Salvar e continuar"} <ChevronRight size={16}/></button></div><small className="mr-autosave">Cada resposta é salva ao avançar. Você pode continuar depois neste dispositivo.</small></div>}
  </div></div></section>
  <div className="mr-ticker"><div>ESTRATÉGIA <i/> CONTEÚDO <i/> POSICIONAMENTO <i/> TECNOLOGIA <i/> CRESCIMENTO <i/> DIREÇÃO <i/> ESTRATÉGIA</div></div>
  <section id="sobre" className="mr-section mr-wrap"><div className="mr-kicker">02 — SOBRE</div><div className="mr-two-col"><h2>O digital muda.<br/><em>A estratégia dá sentido.</em></h2><div><p className="mr-lead">Sou Rafael Mota, estrategista de marketing e Social Media. Construo minha jornada unindo aprendizado, criatividade e aplicação prática.</p><p>A MotaRafa nasce da vontade de fazer o digital funcionar de verdade: com comunicação clara, decisões conscientes e soluções que respeitam o momento de cada projeto.</p></div></div><div className="mr-principles">{[["01","Aprender","Buscar repertório e novas perspectivas."],["02","Aplicar","Transformar conhecimento em prática."],["03","Evoluir","Medir, ajustar e seguir em frente."]].map(a=><div key={a[0]}><small>{a[0]}</small><b>{a[1]}</b><span>{a[2]}</span></div>)}</div></section>
  <section id="solucoes" className="mr-section mr-band"><div className="mr-wrap"><div className="mr-kicker">03 — SOLUÇÕES</div><div className="mr-section-head"><h2>Estratégia para cada<br/><em>próximo passo.</em></h2><p>O trabalho começa entendendo o cenário. A solução vem depois — com intenção, método e clareza.</p></div><div className="mr-services">{services.map(s=><article className="mr-service" key={s.n}><small>{s.n}</small><s.icon/><h3>{s.title}</h3><p>{s.desc}</p><a href="#contato"><ArrowUpRight/></a></article>)}</div></div></section>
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
