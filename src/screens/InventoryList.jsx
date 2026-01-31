import React from "react";

function getStatus(quantity) {
  if (quantity == null) return { label: "—", tone: "gray" };
  if (quantity <= 35) return { label: "Depleted", tone: "red" };
  if (quantity <= 85) return { label: "Low", tone: "yellow" };
  return { label: "Available", tone: "green" };
}

export default function InventoryList({ crops, onOpenUpdate, onOpenAdd, onRefresh, onDelete, query, setQuery }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Crop Inventory</h2>
          <p className="text-sm text-slate-400">Here's the latest updates with your crops.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="placeholder:italic placeholder:text-slate-400 bg-white/60 border border-slate-200 rounded-lg px-4 py-2 pr-10 w-64 text-sm text-slate-700"
            />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-emerald-500 text-white rounded-md p-2 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 16.65z" />
              </svg>
            </button>
          </div>

          <button onClick={onOpenAdd} className="btn-custom bg-white text-slate-700 px-4 py-2 rounded-full border border-slate-200 shadow-sm">
            + Add Crop
          </button>
          <button onClick={onRefresh} className="btn-custom bg-transparent text-slate-100 hover:border-indigo-400">Refresh</button>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-slate-100">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="text-left text-sm text-slate-400 border-b">
              <th className="px-6 py-4">Crop Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Quantity Available</th>
              <th className="px-6 py-4">Unit</th>
              <th className="px-6 py-4">Storage Location</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm text-slate-600">
            {crops.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-400">No crops found.</td>
              </tr>
            )}

            {crops.map((c) => {
              const status = getStatus(c.quantity);
              return (
                <tr key={c.id} className="align-middle border-b last:border-b-0">
                  <td className="px-6 py-4">{c.name}</td>
                  <td className="px-6 py-4">{c.category}</td>
                  <td className="px-6 py-4 font-medium">{c.quantity ?? 0}</td>
                  <td className="px-6 py-4">{c.unit}</td>
                  <td className="px-6 py-4">{c.storage_location}</td>
                  <td className="px-6 py-4">
                    {status.tone === 'green' && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">{status.label}</span>
                    )}
                    {status.tone === 'yellow' && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">{status.label}</span>
                    )}
                    {status.tone === 'red' && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-700">{status.label}</span>
                    )}
                    {status.tone === 'gray' && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">{status.label}</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenUpdate(c)}
                        className="icon-btn"
                        title={`Edit ${c.name}`}
                        aria-label={`Edit ${c.name}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-sky-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                          <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                          <path d="M2 15.25V18h2.75l8.486-8.486-2.75-2.75L2 15.25z" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (!confirm(`Delete "${c.name}"? This cannot be undone.`)) return;
                          onDelete?.(c.id);
                        }}
                        className="icon-btn"
                        title={`Delete ${c.name}`}
                        aria-label={`Delete ${c.name}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-rose-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H3a1 1 0 100 2h14a1 1 0 100-2h-2V3a1 1 0 00-1-1H6zm2 6a1 1 0 112 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 10-2 0v6a1 1 0 102 0V8z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
