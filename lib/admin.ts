import {cookies} from "next/headers";
const COOKIE="motarafa_admin";
export async function createAdminCookie(token:string){const jar=await cookies();jar.set(COOKIE,token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:28800});}
export async function getAdminToken(){const jar=await cookies();return jar.get(COOKIE)?.value||"";}
export async function adminAuthorized(){return (await getAdminToken()).length>=40;}
export async function clearAdminCookie(){const jar=await cookies();jar.set(COOKIE,"",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:0});}
export async function callAdmin(action:string,extra:Record<string,unknown>={}){const url=process.env.SUPABASE_URL,anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;if(!url||!anon)throw new Error("Configuração do banco incompleta.");const token=await getAdminToken();const response=await fetch(url+"/functions/v1/motarafa-admin",{method:"POST",headers:{apikey:anon,Authorization:"Bearer "+anon,"Content-Type":"application/json"},body:JSON.stringify({action,token,...extra}),cache:"no-store"});const data=await response.json();if(!response.ok)throw new Error(data.error||"Falha na operação administrativa.");return data;}
