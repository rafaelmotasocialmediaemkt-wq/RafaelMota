import {NextResponse} from "next/server";
import {adminAuthorized} from "@/lib/admin";
export const runtime="nodejs";
export async function GET(){if(!await adminAuthorized())return NextResponse.json({error:"Não autorizado."},{status:401});return NextResponse.json({name:"MotaRafa Admin API",version:"1.0",authentication:"Sessão administrativa HttpOnly",routes:[{method:"GET",path:"/api/admin/data",purpose:"Painel, leads, chamados e indicadores"},{method:"PATCH",path:"/api/admin/leads/:id",purpose:"Atualizar etapa e qualificação do lead"},{method:"PATCH",path:"/api/admin/tickets/:id",purpose:"Atualizar chamado e resposta"},{method:"POST",path:"/api/admin/logout",purpose:"Encerrar sessão"},{method:"GET",path:"/api/admin/packages",purpose:"Consultar pacotes comerciais ativos"}]});}
