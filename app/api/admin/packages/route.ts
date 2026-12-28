import {NextResponse} from "next/server";
import {adminAuthorized} from "@/lib/admin";
import {motarafaPackages} from "@/lib/packages";
export const runtime="nodejs";
export async function GET(){if(!await adminAuthorized())return NextResponse.json({error:"Não autorizado."},{status:401});return NextResponse.json({ok:true,packages:motarafaPackages,management:"Os valores e a composição dos pacotes são versionados no repositório. Alterações comerciais devem ser publicadas por deploy."},{headers:{"Cache-Control":"no-store"}});}
