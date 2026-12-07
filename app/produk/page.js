import Link from "next/link";
import { getSql, ensureTable } from "@/lib/db";

export const dynamic = "force-dynamic";

const NAMA_MAHASISWA = "NABEL MUHAMMAD CARNBYA";
const NIM = "241011700100";

const rupiah = (n) => "Rp" + Number(n).toLocaleString("id-ID");
const waktu = (d) =>
  new Date(d).toLocaleString("id-ID", { timeZone: "Asia/Jakarta", dateStyle: "medium", timeStyle: "short" });

async function getProducts() {
  try {
    const sql = getSql();
    await ensureTable(sql);
    const rows = await sql`SELECT id, name, price, description, created_at FROM products ORDER BY id ASC`;
    return { rows, error: null };
  } catch {
    return { rows: [], error: "Database belum terhubung. Cek koneksi Supabase di Vercel." };
  }
}

export default async function Produk() {
  const { rows, error } = await getProducts();

  return (
    <main>
      <Link className="back" href="/">Kembali ke katalog</Link>

      <section className="panel table-panel">
        <div className="panel-head">
          <h2>Data tersimpan di database</h2>
          <span className="count">{rows.length} baris</span>
        </div>
        <p className="hint">Dibaca langsung dari tabel <code>products</code> di Supabase.</p>

        {error && <p className="note err">{error}</p>}
        {!error && rows.length === 0 && (
          <p className="empty">Belum ada data. Tambahkan produk di halaman katalog.</p>
        )}

        {rows.length > 0 && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nama</th>
                  <th>Harga</th>
                  <th>Deskripsi</th>
                  <th>Ditambahkan</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td><strong>{p.name}</strong></td>
                    <td className="num">{rupiah(p.price)}</td>
                    <td>{p.description}</td>
                    <td>{waktu(p.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="panel-foot">
          <a className="more" href="/api/produk">Lihat dalam format JSON</a>
        </div>
      </section>

      <footer>
        <span>Dibuat oleh {NAMA_MAHASISWA}, NIM {NIM}</span>
        <span>Tugas Cloud Computing, di-deploy di Vercel</span>
      </footer>
    </main>
  );
}
