import {createHmac,timingSafeEqual} from "node:crypto";
import {cookies} from "next/headers";
const COOKIE="motarafa_admin";
function signature(value:string){return createHmac("sha256",process.env.MOTARAFA_SESSION_SECRET||"").update(value).digest("hex");}
function equal(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
export async function createAdminCookie(){const payload=String(Date.now()+8*60*60*1000);const jar=await cookies();jar.set(COOKIE,payload+"."+signature(payload),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:28800});}
export async function adminAuthorized(){if(!process.env.MOTARAFA_SESSION_SECRET)return false;const jar=await cookies();const [exp,sig]=(jar.get(COOKIE)?.value||"").split(".");if(!exp||!sig||!/^[0-9]+$/.test(exp)||Number(exp)<Date.now())return false;return equal(signature(exp),sig);}
export async function clearAdminCookie(){const jar=await cookies();jar.set(COOKIE,"",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:0});}
export function serviceHeaders(){const key=process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY;if(!key)throw new Error("Configure SUPABASE_SERVICE_ROLE_KEY na Vercel.");return {apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json"};}
