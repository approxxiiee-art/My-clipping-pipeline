import { NextResponse } from "next/server";

// Any /api/* path without its own route returns JSON, never an HTML 404 page.
export const dynamic = "force-dynamic";

function notFound() {
  return NextResponse.json(
    { ok: false, error: { code: "not_found", message: "No such API route." } },
    { status: 404 },
  );
}

export const GET = notFound;
export const POST = notFound;
export const PUT = notFound;
export const PATCH = notFound;
export const DELETE = notFound;
