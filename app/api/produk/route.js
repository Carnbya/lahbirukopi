import { getSql, ensureTable } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sql = getSql();
    await ensureTable(sql);
    const rows = await sql`SELECT id, name, price, description, created_at FROM products ORDER BY id DESC`;
    return Response.json({ total: rows.length, products: rows });
  } catch {
    return Response.json({ error: "Database tidak dapat dihubungi." }, { status: 503 });
  }
}
