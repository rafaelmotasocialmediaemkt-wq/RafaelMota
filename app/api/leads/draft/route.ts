import {NextResponse} from "next/server";
export const runtime="nodejs";
const MACHTKIN_URL="https://totceasraoslhlkbbtie.supabase.co/functions/v1/machtkin-api";
const SITE_ADMIN_URL="https://hwhrhzygdzotqjksjpkp.supabase.co/functions/v1/motarafa-admin";
export async function POST(request:Request){
 try{
  const b=await request.json();
  if(typeof b?.idempotency_key!=="string"||b.idempotency_key.length<20||b.idempotency_key.length>100)return NextResponse.json({error:"Sessão do formulário inválida."},{status:400});
  const phone=String(b.form?.phone||"").trim().slice(0,30);
  if(!/^\+?[0-9 ()-]{10,20}$/.test(phone))return NextResponse.json({error:"Informe um telefone válido."},{status:400});
  const anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,apiKey=process.env.MACHTKIN_API_KEY;
  if(!anon||!apiKey)return NextResponse.json({error:"Integração temporariamente indisponível."},{status:503});
  const key=b.idempotency_key,answers=b.form||{};
  const row={name:String(answers.name||"").trim().slice(0,100)||null,business:String(answers.business||"").trim().slice(0,120)||null,email:String(answers.email||"").trim().toLowerCase().slice(0,180)||null,phone,instagram:String(answers.instagram||"").trim().slice(0,100)||null,service:String(answers.service||"").slice(0,100)||null,goal:String(answers.goal||"").slice(0,100)||null,details:String(answers.details||"").trim().slice(0,1200)||null,source:"site_motarafa",source_url:request.headers.get("referer")||"",consent_at:answers.consent?new Date().toISOString():null,idempotency_key:key,status:"new",qualification_status:"pending",sync_status:"pending",vsl_watched_seconds:Math.max(0,Math.min(60,Number(b.watched_seconds)||0)),form_step:Math.max(0,Math.min(5,Number(b.step)||0)),form_answers:{...answers,phone}};
  const saved=await fetch(SITE_ADMIN_URL,{method:"POST",headers:{apikey:anon,Authorization:"Bearer "+anon,"Content-Type":"application/json"},body:JSON.stringify({action:"saveLeadDraft",proof:apiKey,row}),cache:"no-store"});
  if(!saved.ok){console.error("lead draft persistence",saved.status,await saved.text());return NextResponse.json({error:"Não foi possível salvar esta etapa. Tente novamente."},{status:502});}
  const local=(await saved.json()).lead;let sync="pending",machtkinId=local?.machtkin_lead_id||null;
  const data={name:row.name||"Lead em preenchimento",company:row.business||"Lead do site MotaRafa",email:row.email,phone,source:"site_motarafa",stage:"contact",source_ref:key,form_name:"Diagnóstico MotaRafa",form_answers:row.form_answers,need:row.goal,interest:row.service,context:row.details};
  const call=(body:Record<string,unknown>)=>fetch(MACHTKIN_URL,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+apiKey},body:JSON.stringify(body),cache:"no-store"});
  try{
   if(!machtkinId){const list=await call({action:"leads.list",limit:100});if(list.ok){const d=await list.json();machtkinId=(d.data||[]).find((x:any)=>x.source_ref===key)?.id||null;}}
   const pushed=machtkinId?await call({action:"leads.update",id:machtkinId,data}):await call({action:"leads.create",data});
   if(pushed.ok){const result=await pushed.json();machtkinId=result.data?.id||machtkinId;sync="delivered";await fetch(SITE_ADMIN_URL,{method:"POST",headers:{apikey:anon,Authorization:"Bearer "+anon,"Content-Type":"application/json"},body:JSON.stringify({action:"markSynced",proof:apiKey,idempotency_key:key,machtkin_lead_id:machtkinId}),cache:"no-store"});}
   else console.error("Machtkin sync pending",pushed.status,await pushed.text());
  }catch(e){console.error("Machtkin sync error",e);}
  return NextResponse.json({ok:true,sync});
 }catch(e){console.error("lead draft",e);return NextResponse.json({error:"Não foi possível salvar esta etapa."},{status:400});}
}
