import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
export const runtime="nodejs";
export async function POST(request:Request){
 try{
  const b=await request.json();if(b?.website)return NextResponse.json({ok:true});
  for(const k of ["name","business","email","phone","service","goal"])if(typeof b?.[k]!=="string"||!b[k].trim())return NextResponse.json({error:"Preencha os campos obrigatórios."},{status:400});
  if(b.consent!==true)return NextResponse.json({error:"É necessário autorizar o uso dos dados."},{status:400});
  const email=String(b.email).trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return NextResponse.json({error:"E-mail inválido."},{status:400});
  const url=process.env.SUPABASE_URL,anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;if(!url||!anon)return NextResponse.json({error:"Recebimento temporariamente indisponível."},{status:503});
  const phone=String(b.phone).trim().slice(0,30),key=createHash("sha256").update(email+"|"+phone.replace(/\D/g,"")+"|"+new Date().toISOString().slice(0,10)).digest("hex");
  const lead={name:String(b.name).trim().slice(0,100),business:String(b.business).trim().slice(0,120),email,phone,instagram:String(b.instagram||"").trim().slice(0,100),service:String(b.service).slice(0,100),goal:String(b.goal).slice(0,100),details:String(b.details||"").trim().slice(0,1200),source:"site_motarafa",source_url:request.headers.get("referer")||"",consent_at:new Date().toISOString(),idempotency_key:key,status:"new",qualification_status:"pending",sync_status:"pending"};
  const saved=await fetch(url+"/rest/v1/site_leads?on_conflict=idempotency_key",{method:"POST",headers:{apikey:anon,Authorization:"Bearer "+anon,"Content-Type":"application/json",Prefer:"resolution=ignore-duplicates,return=minimal"},body:JSON.stringify(lead),cache:"no-store"});
  if(!saved.ok){console.error("Lead database insert failed",saved.status);return NextResponse.json({error:"Não foi possível registrar a solicitação."},{status:502});}
  const apiKey=process.env.MACHTKIN_API_KEY,apiUrl=process.env.MACHTKIN_API_URL||"https://machtkin.lovable.app/api/public/v1/leads";
  if(!apiKey)return NextResponse.json({ok:true,sync:"pending",message:"Solicitação registrada. Sincronização interna pendente."},{status:202});
  const payload={name:lead.name,company:lead.business,phone:lead.phone,email:lead.email,source:"Site MotaRafa",form:"Diagnóstico MotaRafa",status:"Novo contato",answers:{instagram:lead.instagram,service:lead.service,goal:lead.goal,details:lead.details},source_url:lead.source_url,consent_at:lead.consent_at};
  const pushed=await fetch(apiUrl,{method:"POST",headers:{"Content-Type":"application/json","x-api-key":apiKey,"Idempotency-Key":key},body:JSON.stringify(payload),cache:"no-store"});
  if(!pushed.ok){console.error("Machtkin sync failed",pushed.status);return NextResponse.json({ok:true,sync:"pending",message:"Solicitação registrada. Sincronização interna pendente."},{status:202});}
  const service=process.env.SUPABASE_SERVICE_ROLE_KEY;if(service)await fetch(url+"/rest/v1/site_leads?idempotency_key=eq."+key,{method:"PATCH",headers:{apikey:service,Authorization:"Bearer "+service,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({sync_status:"delivered"})});
  return NextResponse.json({ok:true,sync:"delivered"},{status:201});
 }catch(e){console.error(e);return NextResponse.json({error:"Solicitação inválida."},{status:400});}
}