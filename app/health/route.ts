import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "reviewpilot",
    version: "0.1.0-skeleton",
    time: new Date().toISOString(),
  });
}
