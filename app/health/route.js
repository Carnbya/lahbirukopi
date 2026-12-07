import { getSql } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const time = new Date().toISOString();
  try {
    const sql = getSql();
    await sql`SELECT 1`;
    return Response.json({ status: "ok", database: "connected", time });
  } catch (err) {
    return Response.json(
      { status: "error", database: "unreachable", time },
      { status: 503 }
    );
  }
}
