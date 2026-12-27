import {NextResponse} from "next/server";import {adminAuthorized,callAdmin} from "@/lib/admin";
export const runtime="nodejs";
export async function GET(){if(!await adminAuthorized())return NextResponse.json({error:"Não autorizado."},{status:401});try{return NextResponse.json(await callAdmin("dashboard"));}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Erro ao carregar painel."},{status:503});}}
