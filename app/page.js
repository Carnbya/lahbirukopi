import Link from "next/link";
import { getSql, ensureTable } from "@/lib/db";
import AddProductForm from "./AddProductForm";
import { Star, Cup } from "./Art";

export const dynamic = "force-dynamic";

const NAMA_MAHASISWA = "NABEL MUHAMMAD CARNBYA";
const NIM = "241011700100";

const rupiah = (n) => "Rp" + Number(n).toLocaleString("id-ID");

async function getProducts() {
  try {
    const sql = getSql();
    await ensureTable(sql);
    const rows = await sql`SELECT id, name, price, description FROM products ORDER BY id DESC`;
    return { rows, error: null };
  } catch {
    return { rows: [], error: "Database belum terhubung. Cek Storage di dashboard Vercel." };
  }
}

export default async function Home() {
  const { rows, error } = await getProducts();

  return (
    <main>
      <header className="hero">
        <Star className="s s1" />
        <Star className="s s2" />
        <Star className="s s3" />
        <div className="hero-text">
          <p className="brand-small">lahbirukopi</p>
          <h1>
            LAHBIRU<span>kopi</span>
          </h1>
          <p className="tagline">
            Fresh kopi and bread, setiap hari 09.30–22.00. Ruang kecil untuk jeda dari rutinitas.
          </p>
          <p className="badge">Live music every Saturday, mulai 19.00</p>
        </div>
        <Cup className="cup" />
      </header>

      <div className="grid">
        <section className="panel" aria-labelledby="tambah-judul" id="tambah">
          <h2 id="tambah-judul">Tambah produk</h2>
          <p className="hint">Data disimpan ke database Postgres.</p>
          <AddProductForm />
        </section>

        <section className="panel" aria-labelledby="daftar">
          <div className="panel-head">
            <h2 id="daftar">Daftar produk</h2>
            <span className="count">{rows.length} produk</span>
          </div>

          {error && <p className="note err">{error}</p>}

          {!error && rows.length === 0 && (
            <p className="empty">Menu masih kosong. Tambahkan produk pertama lewat formulir.</p>
          )}

          <ul className="menu">
            {rows.map((p) => (
              <li key={p.id}>
                <div className="line">
                  <strong>{p.name}</strong>
                  <i className="leader" aria-hidden="true" />
                  <span>{rupiah(p.price)}</span>
                </div>
                {p.description && <p>{p.description}</p>}
              </li>
            ))}
          </ul>
          <div className="panel-foot">
            <Link className="more" href="/produk">Lihat data di database</Link>
            <span className="fresh">Made fresh daily!</span>
          </div>
        </section>
      </div>

      <footer>
        <span>Dibuat oleh {NAMA_MAHASISWA}, NIM {NIM}</span>
        <span>Tugas Cloud Computing, di-deploy di Vercel</span>
      </footer>
    </main>
  );
}
