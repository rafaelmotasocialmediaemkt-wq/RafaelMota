import {NextResponse} from "next/server";
export const runtime="nodejs";
const apiUrl="https://totceasraoslhlkbbtie.supabase.co/functions/v1/machtkin-api";
export async function POST(request:Request){
 try{
  const b=await request.json();
  if(typeof b?.idempotency_key!=="string"||b.idempotency_key.length<20||b.idempotency_key.length>100)return NextResponse.json({error:"Sessão do formulário inválida."},{status:400});
  const phone=String(b.form?.phone||"").trim().slice(0,30);
  if(!/^\+?[0-9 ()-]{10,20}$/.test(phone))return NextResponse.json({error:"Informe um telefone válido."},{status:400});
  const url=process.env.SUPABASE_URL,anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,apiKey=process.env.MACHTKIN_API_KEY;
  if(!url||!anon)return NextResponse.json({error:"Salvamento temporariamente indisponível."},{status:503});
  const key=b.idempotency_key,answers=b.form||{};
  const row={name:String(answers.name||"").trim().slice(0,100)||null,business:String(answers.business||"").trim().slice(0,120)||null,email:String(answers.email||"").trim().toLowerCase().slice(0,180)||null,phone,instagram:String(answers.instagram||"").trim().slice(0,100)||null,service:String(answers.service||"").slice(0,100)||null,goal:String(answers.goal||"").slice(0,100)||null,details:String(answers.details||"").trim().slice(0,1200)||null,source:"site_motarafa",source_url:request.headers.get("referer")||"",consent_at:answers.consent?new Date().toISOString():null,idempotency_key:key,status:"new",qualification_status:"pending",sync_status:"pending",vsl_watched_seconds:Math.max(0,Math.min(60,Number(b.watched_seconds)||0)),form_step:Math.max(0,Math.min(5,Number(b.step)||0)),form_answers:{...answers,phone}};
  const saved=await fetch(url+"/rest/v1/site_leads?on_conflict=idempotency_key",{method:"POST",headers:{apikey:anon,Authorization:"Bearer "+anon,"Content-Type":"application/json",Prefer:"resolution=merge-duplicates,return=representation"},body:JSON.stringify(row),cache:"no-store"});
  if(!saved.ok){console.error("lead draft save",saved.status,await saved.text());return NextResponse.json({error:"Não foi possível salvar esta etapa. Tente novamente."},{status:502});}
  const local=(await saved.json())?.[0];let sync="pending",machtkinId=local?.machtkin_lead_id||null;
  if(apiKey&&local){
   const data={name:row.name||"Lead em preenchimento",company:row.business||"Lead do site MotaRafa",email:row.email,phone,source:"site_motarafa",stage:"contact",source_ref:key,form_name:"Diagnóstico MotaRafa",form_answers:row.form_answers,need:row.goal,interest:row.service,context:row.details};
   const call=async(body:Record<string,unknown>)=>fetch(apiUrl,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+apiKey},body:JSON.stringify(body),cache:"no-store"});
   try{
    if(!machtkinId){const list=await call({action:"leads.list",limit:100});if(list.ok){const d=await list.json();machtkinId=(d.data||[]).find((x:any)=>x.source_ref===key)?.id||null;}}
    const pushed=machtkinId?await call({action:"leads.update",id:machtkinId,data}):await call({action:"leads.create",data});
    if(pushed.ok){const result=await pushed.json();machtkinId=result.data?.id||machtkinId;sync="delivered";await fetch(url+"/rest/v1/site_leads?id=eq."+local.id,{method:"PATCH",headers:{apikey:anon,Authorization:"Bearer "+anon,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({machtkin_lead_id:machtkinId,sync_status:"delivered",sync_error:null,updated_at:new Date().toISOString()}),cache:"no-store"});}
    else{const msg=await pushed.text();console.error("Machtkin lead sync pending",pushed.status,msg);await fetch(url+"/rest/v1/site_leads?id=eq."+local.id,{method:"PATCH",headers:{apikey:anon,Authorization:"Bearer "+anon,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({sync_status:"pending",sync_error:"API MachtKin HTTP "+pushed.status}),cache:"no-store"});}
   }catch(e){console.error("Machtkin sync error",e);}
  }
  return NextResponse.json({ok:true,sync});
 }catch(e){console.error("lead draft",e);return NextResponse.json({error:"Não foi possível salvar esta etapa."},{status:400});}
}
