"use client";

import { useActionState } from "react";
import { addProduct } from "./actions";

export default function AddProductForm() {
  const [state, formAction, pending] = useActionState(addProduct, null);

  return (
    <form action={formAction} className="form">
      <label>
        Nama produk
        <input name="name" placeholder="Contoh: Kopi Latte" maxLength={80} required />
      </label>
      <label>
        Harga (Rp)
        <input name="price" type="number" min="0" step="500" placeholder="20000" required />
      </label>
      <label>
        Deskripsi
        <textarea name="description" rows={3} maxLength={200} placeholder="Keterangan singkat produk" />
      </label>
      <button type="submit" disabled={pending}>
        {pending ? "Menyimpan..." : "Simpan produk"}
      </button>
      {state && (
        <p className={state.ok ? "note ok" : "note err"} role="status">
          {state.message}
        </p>
      )}
    </form>
  );
}
