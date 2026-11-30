import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  try {
    return NextResponse.json({
      ok: true,
      service: "autoclip-web",
      step: 1,
      time: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: { code: "internal", message: "Health check failed." } },
      { status: 500 },
    );
  }
}
