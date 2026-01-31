import React, { useState } from "react";

const CATEGORY_OPTIONS = ["Vegetables", "Fruits", "Grains"];
const UNIT_OPTIONS = ["Kilogram", "Sacks", "Crates"];

export default function AddCrop({ onCreate, onClose }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("");
  const [storage, setStorage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    // basic validation
    if (!name.trim()) return setError("Crop name is required");
    if (!category) return setError("Category is required");
    if (!unit) return setError("Unit is required");
    const q = parseInt(quantity || "0", 10);
    if (Number.isNaN(q) || q < 0) return setError("Quantity must be a non-negative integer");

    setLoading(true);
    try {
      await onCreate({ name: name.trim(), category, quantity: q, unit, storage_location: storage?.trim() || null });
      // reset
      setName("");
      setCategory("");
      setQuantity("");
      setUnit("");
      setStorage("");
      onClose?.();
    } catch (err) {
      setError(err?.message || "Failed to create crop");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={submit} className="h-full flex flex-col justify-between bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h3 className="text-lg font-semibold">Add New Crop</h3>
          <p className="text-sm text-slate-400">Add your latest harvests.</p>
        </div>

        <div className="flex-1 overflow-auto mt-4">
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col text-sm">
              <span className="mb-2 text-slate-600">Crop Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className="input-base" placeholder="Enter crop name" />
            </label>

            <label className="flex flex-col text-sm">
              <span className="mb-2 text-slate-600">Category</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-base">
                <option value="">Select category</option>
                {CATEGORY_OPTIONS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col text-sm">
              <span className="mb-2 text-slate-600">Quantity</span>
              <input value={quantity} onChange={(e) => setQuantity(e.target.value)} type="number" min="0" className="input-base" placeholder="Enter quantity" />
            </label>

            <label className="flex flex-col text-sm">
              <span className="mb-2 text-slate-600">Unit</span>
              <select value={unit} onChange={(e) => setUnit(e.target.value)} className="input-base">
                <option value="">Select unit</option>
                {UNIT_OPTIONS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </label>

            <label className="flex flex-col col-span-2 text-sm">
              <span className="mb-2 text-slate-600">Storage Location</span>
              <input value={storage} onChange={(e) => setStorage(e.target.value)} className="input-base" placeholder="Enter storage location" />
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button type="button" onClick={onClose} className="btn-custom bg-transparent text-slate-600 px-4 py-2">Reset</button>
          <button type="submit" disabled={loading} className="btn-custom bg-emerald-500 text-white px-6 py-2">{loading ? 'Saving...' : 'Save'}</button>
        </div>

        {error && <div className="text-sm text-rose-500">{error}</div>}
      </form>
    </div>
  );
}
