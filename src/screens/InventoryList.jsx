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
      <div className="mb-6">
        <h2 className="text-2xl font-semibold">Crop Inventory</h2>
        <p className="mt-1 text-sm text-slate-400">Here's the latest updates with your crops.</p>
      </div>

      <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-slate-100">
        {/* Card internal controls: search (left) + actions (right) */}
        <div className="px-6 py-5 flex items-center justify-between gap-4 border-b border-slate-100">
          <div className="relative w-72">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="placeholder:italic placeholder:text-slate-400 bg-slate-50 border border-slate-100 rounded-lg px-4 py-2 pr-10 w-full text-sm text-slate-700"
            />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#8FD282] text-white rounded-md p-2 shadow-sm">
              <svg className="w-4 h-4 text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={onOpenAdd} className="btn-custom bg-white text-slate-700 px-4 py-2 rounded-full border border-slate-200 shadow-sm">
              + Add Crop
            </button>
            <button onClick={onRefresh} className="btn-custom bg-transparent text-slate-600 hover:border-indigo-400">Refresh</button>
          </div>
        </div>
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
                          <svg className="w-4 h-4 text-blue-500 dark:text-blue" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                            <path fill-rule="evenodd" d="M14 4.182A4.136 4.136 0 0 1 16.9 3c1.087 0 2.13.425 2.899 1.182A4.01 4.01 0 0 1 21 7.037c0 1.068-.43 2.092-1.194 2.849L18.5 11.214l-5.8-5.71 1.287-1.31.012-.012Zm-2.717 2.763L6.186 12.13l2.175 2.141 5.063-5.218-2.141-2.108Zm-6.25 6.886-1.98 5.849a.992.992 0 0 0 .245 1.026 1.03 1.03 0 0 0 1.043.242L10.282 19l-5.25-5.168Zm6.954 4.01 5.096-5.186-2.218-2.183-5.063 5.218 2.185 2.15Z" clip-rule="evenodd"/>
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
                          <svg className="w-4 h-4 text-red-500 dark:text-red" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                            <path fill-rule="evenodd" d="M8.586 2.586A2 2 0 0 1 10 2h4a2 2 0 0 1 2 2v2h3a1 1 0 1 1 0 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a1 1 0 0 1 0-2h3V4a2 2 0 0 1 .586-1.414ZM10 6h4V4h-4v2Zm1 4a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Zm4 0a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Z" clip-rule="evenodd"/>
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
