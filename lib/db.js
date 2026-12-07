import postgres from "postgres";

let client;
let ready = false;

// Kredensial hanya dibaca dari environment variable (diatur di Vercel / .env.local).
export function getSql() {
  let url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    throw new Error("Environment variable DATABASE_URL / POSTGRES_URL belum diatur.");
  }
  if (!client) {
    // Buang parameter query (mis. ?supa=...) agar tidak ditolak pooler Supabase.
    try {
      const u = new URL(url);
      u.search = "";
      url = u.toString();
    } catch {}
    client = postgres(url, { ssl: "require", prepare: false, max: 1 });
  }
  return client;
}

export async function ensureTable(sql) {
  if (ready) return;
  await sql`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      price INTEGER NOT NULL CHECK (price >= 0),
      description TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  // Blokir akses langsung lewat API publik Supabase; aplikasi memakai koneksi server.
  await sql`ALTER TABLE products ENABLE ROW LEVEL SECURITY`;
  ready = true;
}
