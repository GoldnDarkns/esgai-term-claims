import { NextResponse } from "next/server";
import { getClaimGraph } from "@/lib/kg/service";
import { CLAIM_ID } from "@/lib/kg/memory-store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const claimId = searchParams.get("claimId") ?? CLAIM_ID;
  const data = await getClaimGraph(claimId);
  return NextResponse.json(data);
}
