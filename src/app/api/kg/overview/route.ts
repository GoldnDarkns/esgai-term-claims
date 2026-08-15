import { NextResponse } from "next/server";
import { getKgOverview, whyKnowledgeGraphMatters } from "@/lib/kg/service";

export async function GET() {
  const overview = await getKgOverview();
  return NextResponse.json({
    ...overview,
    rationale: whyKnowledgeGraphMatters(),
  });
}
