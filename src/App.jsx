import React, { useEffect, useState } from "react";
import { supabase } from "./createClient";
import InventoryList from "./screens/InventoryList";
import AddCrop from "./screens/AddCrop";
import UpdateCrop from "./screens/UpdateCrop";
import siloLogo from "./assets/SiLO Logo Wordmark.png";

/*
  App-level behavior:
  - reads/writes to `crops` table (main inventory)
  - writes audit rows to `crop_updates` (reason + date) when quantity is changed
*/

export default function App() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState("list"); // 'list' | 'add' | 'update'
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchCrops();
  }, []);

  async function fetchCrops() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("crops")
        .select("*")
        .order("name", { ascending: true });
      if (error) throw error;
      setCrops(data || []);
    } catch (err) {
      console.error("fetchCrops", err);
      setCrops([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateCrop(payload) {
    const { data, error } = await supabase.from("crops").insert([payload]).select().single();
    if (error) throw error;
    setCrops((s) => [data, ...s]);
  }

  async function handleUpdateCrop({ id, quantity, reason, updated_at }) {
    // get previous value
    const prev = crops.find((c) => c.id === id);
    const { data, error } = await supabase.from("crops").update({ quantity }).eq("id", id).select().single();
    if (error) throw error;

    // insert audit row (optional - for verification only)
    const audit = {
      crop_id: id,
      previous_quantity: prev?.quantity ?? null,
      updated_quantity: quantity,
      reason: reason || null,
      updated_at: updated_at || new Date().toISOString(),
    };
    const { error: auditErr } = await supabase.from("crop_updates").insert([audit]);
    if (auditErr) console.warn("audit insert failed", auditErr);

    // update local state
    setCrops((s) => s.map((r) => (r.id === id ? { ...r, quantity: data.quantity, updated_at: data.updated_at } : r)));
  }

  // delete a crop
  async function handleDeleteCrop(id) {
    try {
      const { error } = await supabase.from('crops').delete().eq('id', id);
      if (error) throw error;
      setCrops((s) => s.filter((r) => r.id !== id));
    } catch (err) {
      console.error('deleteCrop', err);
      throw err;
    }
  }

  const filtered = crops.filter((c) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      (c.name || "").toLowerCase().includes(q) ||
      (c.category || "").toLowerCase().includes(q) ||
      (c.storage_location || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex">
        <aside className="w-64 bg-[#8FD282] min-h-screen p-8">
          <div className="flex items-center gap-3 mb-8">
            <img src={siloLogo} alt="SiLO" className="brand-logo h-10 w-20" />
            <span className="sr-only">SiLO</span>
          </div>

          <nav className="space-y-4 text-white">
            <div className="p-3 rounded-lg">Dashboard</div>
            <div className="p-3 rounded-lg bg-white shadow-sm text-green-700 font-medium">Crop Inventory</div>
            <div className="p-3 rounded-lg">Report</div>
            <div className="p-3 rounded-lg">Logout</div>
          </nav>
        </aside>

        <main className="flex-1 p-10 flex flex-col">
          <div className="screen-wrapper">
            {/* content-panel provides a consistent page card and height */}
            <div className="content-panel">
              {view === "list" && (
                <InventoryList
                  crops={filtered}
                  onOpenAdd={() => setView("add")}
                  onOpenUpdate={(c) => {
                    setSelectedCrop(c);
                    setView("update");
                  }}
                  onDelete={handleDeleteCrop}
                  onRefresh={fetchCrops}
                  query={query}
                  setQuery={setQuery}
                />
              )}

              {view === "add" && (
                <div>
                  <button onClick={() => setView("list")} className="text-sm text-slate-500 mb-4">← Back to inventory</button>

                  <div className="mb-4">
                    <div className="max-w-5xl mx-auto">
                      <h2 className="text-2xl font-semibold">Add New Crop</h2>
                      <p className="mt-1 text-sm text-slate-400">Add your latest harvests.</p>
                    </div>
                  </div>

                  <AddCrop
                    onCreate={handleCreateCrop}
                    onClose={() => setView("list")}
                  />
                </div>
              )}

              {view === "update" && selectedCrop && (
                <div>
                  <button onClick={() => setView("list")} className="text-sm text-slate-500 mb-4">← Back to inventory</button>

                  <div className="mb-4">
                    <div className="max-w-5xl mx-auto">
                      <h2 className="text-2xl font-semibold">Update Crop Stock</h2>
                      <p className="mt-1 text-sm text-slate-400">Update your stocks.</p>
                    </div>
                  </div>

                  <UpdateCrop
                    crop={selectedCrop}
                    onUpdate={handleUpdateCrop}
                    onDelete={handleDeleteCrop}
                    onClose={() => setView("list")}
                  />
                </div>
              )}
            </div>
          </div>

          {loading && <div className="text-sm text-slate-400 mt-6">Loading…</div>}
        </main>
      </div>
    </div>
  );
}
