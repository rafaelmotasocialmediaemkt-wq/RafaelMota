import {NextResponse} from "next/server";import {adminAuthorized,callAdmin,clearAdminCookie} from "@/lib/admin";
export async function POST(){try{if(await adminAuthorized())await callAdmin("logout");}catch{}await clearAdminCookie();return NextResponse.json({ok:true});}
