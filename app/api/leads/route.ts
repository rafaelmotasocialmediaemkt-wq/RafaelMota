import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
export const runtime="nodejs";
export async function POST(request:Request){
 try{
  const b=await request.json(); if(b?.website)return NextResponse.json({ok:true});
  for(const k of ["name","business","email","phone","service","goal"])if(typeof b?.[k]!=="string"||!b[k].trim())return NextResponse.json({error:"Preencha os campos obrigatórios."},{status:400});
  if(b.consent!==true)return NextResponse.json({error:"É necessário autorizar o uso dos dados."},{status:400});
  const endpoint=process.env.MACHTKIN_LEADS_WEBHOOK_URL,token=process.env.MACHTKIN_API_TOKEN;
  if(!endpoint||!token)return NextResponse.json({error:"Integração de recebimento em configuração. Tente novamente mais tarde."},{status:503});
  const id=randomUUID(),lead={id,source:"site_motarafa",name:b.name.trim().slice(0,100),business:b.business.trim().slice(0,120),email:b.email.trim().toLowerCase().slice(0,180),phone:b.phone.trim().slice(0,30),instagram:String(b.instagram||"").slice(0,100),service:b.service,goal:b.goal,details:String(b.details||"").slice(0,1200),consent:true,consent_at:new Date().toISOString(),status:"new",qualification_status:"pending"};
  const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+token,"Idempotency-Key":id},body:JSON.stringify({event:"lead.created",lead}),cache:"no-store"});
  if(!r.ok)return NextResponse.json({error:"Não foi possível encaminhar sua solicitação. Tente novamente."},{status:502});
  return NextResponse.json({ok:true,id},{status:201});
 }catch{return NextResponse.json({error:"Solicitação inválida."},{status:400})}
}