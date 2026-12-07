"use server";

import { revalidatePath } from "next/cache";
import { getSql, ensureTable } from "@/lib/db";

export async function addProduct(prevState, formData) {
  const name = String(formData.get("name") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const price = Number.parseInt(String(formData.get("price") || ""), 10);

  if (!name) return { ok: false, message: "Nama produk wajib diisi." };
  if (!Number.isFinite(price) || price < 0) {
    return { ok: false, message: "Harga harus berupa angka, misalnya 18000." };
  }

  try {
    const sql = getSql();
    await ensureTable(sql);
    await sql`
      INSERT INTO products (name, price, description)
      VALUES (${name.slice(0, 80)}, ${price}, ${description.slice(0, 200)})
    `;
  } catch (err) {
    return { ok: false, message: "Produk belum tersimpan. Periksa koneksi database." };
  }

  revalidatePath("/");
  return { ok: true, message: `${name} sudah masuk menu.` };
}
