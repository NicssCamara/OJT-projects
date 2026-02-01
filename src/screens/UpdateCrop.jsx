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
      <div className="w-full max-w-5xl mx-auto space-y-6">
        {/* Info card (read-only) */}
        <div className="w-full bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h4 className="text-sm font-semibold text-slate-700 mb-4">Crop Stock Information</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-slate-500">
            <div className="text-slate-500">Crop name</div>
            <div className="text-sm font-medium text-slate-700">{crop.name}</div>

            <div className="text-slate-500">Category</div>
            <div className="text-sm">{crop.category}</div>

            <div className="text-slate-500">Quantity</div>
            <div className="text-sm font-medium">{crop.quantity ?? 0}</div>

            <div className="text-slate-500">Unit</div>
            <div className="text-sm">{crop.unit}</div>

            <div className="text-slate-500">Storage Location</div>
            <div className="text-sm">{crop.storage_location}</div>
          </div>
        </div>

        {/* Editable update form (separate card) */}
        <form onSubmit={submit} className="w-full flex flex-col justify-between bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex-1 overflow-auto mt-0 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col text-sm w-full">
              <span className="mb-2 text-slate-600">Stock quantity update</span>
              <input value={quantity} onChange={(e) => setQuantity(e.target.value)} type="number" min="0" className="input-base w-full" />
            </label>

            <label className="flex flex-col text-sm w-full">
              <span className="mb-2 text-slate-600">Reason for update</span>
              <input value={reason} onChange={(e) => setReason(e.target.value)} className="input-base w-full" placeholder="New harvests, corrections, etc." />
            </label>

            <label className="flex flex-col text-sm sm:col-span-2 w-full">
              <span className="mb-2 text-slate-600">Date updated</span>
              <input value={date} onChange={(e) => setDate(e.target.value)} type="date" className="input-base w-full" />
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
    </div>
  );
}
