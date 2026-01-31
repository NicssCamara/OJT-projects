import React, { useState } from "react";

export default function UpdateCrop({ crop, onUpdate, onClose, onDelete }) {
  const [quantity, setQuantity] = useState(crop?.quantity ?? 0);
  const [reason, setReason] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    const q = parseInt(quantity, 10);
    if (Number.isNaN(q) || q < 0) return setError("Quantity must be a non-negative integer");

    setLoading(true);
    try {
      await onUpdate({ id: crop.id, quantity: q, reason: reason.trim() || null, updated_at: date });
      onClose?.();
    } catch (err) {
      setError(err?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={submit} className="h-full flex flex-col justify-between bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h3 className="text-lg font-semibold">Update Crop Stock</h3>
          <p className="text-sm text-slate-400">Update your stocks. (Only quantity will show in the inventory list.)</p>
        </div>

        <div className="flex-1 overflow-auto mt-4 grid grid-cols-2 gap-4">
          <div className="text-sm text-slate-500">Crop name</div>
          <div className="text-sm font-medium">{crop.name}</div>

          <label className="flex flex-col text-sm">
            <span className="mb-2 text-slate-600">Stock quantity update</span>
            <input value={quantity} onChange={(e) => setQuantity(e.target.value)} type="number" min="0" className="input-base" />
          </label>

          <label className="flex flex-col text-sm">
            <span className="mb-2 text-slate-600">Reason for update</span>
            <input value={reason} onChange={(e) => setReason(e.target.value)} className="input-base" placeholder="New harvests, corrections, etc." />
          </label>

          <label className="flex flex-col text-sm col-span-2">
            <span className="mb-2 text-slate-600">Date updated</span>
            <input value={date} onChange={(e) => setDate(e.target.value)} type="date" className="input-base" />
          </label>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={async () => {
              if (!confirm(`Delete "${crop.name}"? This cannot be undone.`)) return;
              await onDelete?.(crop.id);
              onClose();
            }}
            className="btn-custom bg-transparent text-slate-600 px-4 py-2"
          >
            Delete
          </button>
          <button type="submit" disabled={loading} className="btn-custom bg-emerald-500 text-white px-6 py-2">{loading ? 'Saving...' : 'Save'}</button>
        </div>

        {error && <div className="text-sm text-rose-500">{error}</div>}
      </form>
    </div>
  );
}
