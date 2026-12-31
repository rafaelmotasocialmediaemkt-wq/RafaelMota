import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, GraduationCap, FileText, Package } from "lucide-react";

type StoreProduct = {
 id:string; slug:string; name:string; description:string; price:number; currency:string;
 checkout_url:string|null; image_url:string|null; available:boolean; metadata:Record<string,string>;
};
const fallback:StoreProduct[]=[
 {id:"100-roteiros",slug:"100-roteiros-estrategicos",name:"100 Roteiros Estratégicos",description:"Uma biblioteca de ideias e estruturas para planejar conteúdos com mais clareza e consistência.",price:0,currency:"BRL",checkout_url:"https://pay.kiwify.com.br/xmcPgyQ",image_url:null,available:true,metadata:{category:"MATERIAL DIGITAL",action:"Comprar agora",price_label:"Acesso por compra única"}},
 {id:"mentoria-1x1",slug:"mentoria-1x1",name:"Mentoria 1x1",description:"Orientação individual para analisar seu momento, organizar prioridades e construir próximos passos.",price:0,currency:"BRL",checkout_url:"https://pay.kiwify.com.br/U0BCVyK",image_url:null,available:true,metadata:{category:"MENTORIA INDIVIDUAL",action:"Ver disponibilidade",price_label:"Consulte as condições no checkout"}},
 {id:"mentoria-grupo",slug:"mentoria-em-grupo",name:"Mentoria em Grupo",description:"Acompanhamento em grupo, troca de experiências e direcionamento para aplicar estratégias no digital.",price:0,currency:"BRL",checkout_url:"https://pay.kiwify.com.br/3KRMcZk",image_url:null,available:true,metadata:{category:"MENTORIA EM GRUPO",action:"Ver turma e condições",price_label:"Consulte as condições no checkout"}}
];
async function getProducts():Promise<StoreProduct[]>{
 const key=process.env.MACHTKIN_API_KEY;
 if(!key)return [];
 try{
  const r=await fetch("https://totceasraoslhlkbbtie.supabase.co/functions/v1/machtkin-api",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+key},body:JSON.stringify({action:"products.list",available:true,limit:100}),cache:"no-store"});
  if(!r.ok)return [];
  const d=await r.json();const rows=(d.data||[]).filter((p:StoreProduct)=>p.available&&p.checkout_url);
  return rows;
 }catch{return [];}
}
function iconFor(category:string){if(category.includes("MENTORIA"))return GraduationCap;if(category.includes("MATERIAL"))return FileText;return BookOpen;}
function priceLabel(p:StoreProduct){if(p.metadata?.price_label)return p.metadata.price_label;if(p.price>0)return new Intl.NumberFormat("pt-BR",{style:"currency",currency:p.currency||"BRL"}).format(p.price);return "Consulte as condições no checkout";}
export default async function Products(){
 const products=await getProducts();
 return <main className="inner-page">
  <header className="inner-header wrap"><Link href="/" className="brand"><Image src="/motarafa-logo.webp" alt="MotaRafa — Estratégia & Conteúdo" width={210} height={60} className="site-logo"/></Link><Link href="/" className="back-link"><ArrowLeft size={15}/> Voltar ao site</Link></header>
  <section className="inner-content wrap">
   <div className="kicker">ECOSSISTEMA MOTARAFA</div><h1>Conhecimento para <em>tirar ideias do papel.</em></h1>
   <p className="inner-intro">Materiais digitais e mentorias para quem quer aprender, organizar e aplicar estratégias no ambiente digital. Escolha uma solução e confira as condições diretamente no checkout.</p>
   {products.length?<div className="product-grid">{products.map(p=>{const Icon=iconFor(String(p.metadata?.category||""));return <article className="product-card" key={p.id}><div className="product-card-category">{p.metadata?.category||"PRODUTO MOTARAFA"}</div>{p.image_url?<img src={p.image_url} alt={p.name} style={{width:"100%",height:150,objectFit:"cover",borderRadius:12}}/>:<Icon size={26}/>}<h2>{p.name}</h2><p>{p.description}</p><div className="product-card-price">{priceLabel(p)}</div>{p.checkout_url?<a className="button button-primary" href={p.checkout_url} target="_blank" rel="noreferrer">{p.metadata?.action||"Ver no checkout"} <ArrowUpRight size={16}/></a>:<span className="button button-primary" aria-disabled="true">Indisponível</span>}</article>})}</div>:<div className="product-empty"><Package size={24}/><p>O catálogo está sendo atualizado. Consulte novamente em instantes.</p></div>}
   <div className="product-cta"><div><b>Precisa entender qual solução faz sentido?</b><p>Solicite um diagnóstico e explique seu objetivo para a equipe.</p></div><Link href="/#pacotes" className="button button-primary">Solicitar diagnóstico <ArrowUpRight size={16}/></Link></div>
   <p className="product-disclaimer">A contratação e o pagamento são processados pela Kiwify. Confira descrição, disponibilidade, condições e políticas apresentadas na página de checkout antes de concluir a compra.</p>
  </section><footer className="inner-footer">© 2026 MotaRafa.</footer>
 </main>;
}
