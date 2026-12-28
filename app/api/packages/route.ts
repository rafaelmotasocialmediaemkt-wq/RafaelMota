import {NextResponse} from "next/server";
import {motarafaPackages} from "@/lib/packages";
export const runtime="nodejs";
export async function GET(){return NextResponse.json({packages:motarafaPackages,valid_from:"2027-03-04"},{headers:{"Cache-Control":"public, s-maxage=300, stale-while-revalidate=600"}});}
