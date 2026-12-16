import { round2 } from "../utils/calculations";

function InvoiceTable({ invoices, editingRow, onStartEdit, onEditField, onSave, onCancel }) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-gray-50 text-left border-b border-gray-200">
            <th className="p-3 text-xs font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">Qty</th>
            <th className="p-3 text-xs font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">Price</th>
            <th className="p-3 text-xs font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">Discount %</th>
            <th className="p-3 text-xs font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">Discount</th>
            <th className="p-3 text-xs font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">Tax %</th>
            <th className="p-3 text-xs font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">Tax</th>
            <th className="p-3 text-xs font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">Total Price</th>
            <th className="p-3 text-xs font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap w-32">Actions</th>
          </tr>
        </thead>
        <tbody>
          {invoices.length === 0 ? (
            <tr>
              <td colSpan="8" className="p-10 text-center text-sm text-gray-500">
                No invoices yet. Create one above.
              </td>
            </tr>
          ) : (
            invoices.map((inv) => {
              const isEditing = editingRow && editingRow.id === inv.id;

              if (isEditing) {
                return (
                  <tr key={inv.id}>
                    <td className="p-3 border-b border-gray-100">
                      <input
                        type="number"
                        value={round2(editingRow.qty)}
                        onChange={(e) => onEditField("qty", e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="p-3 border-b border-gray-100">
                      <input
                        type="number"
                        value={round2(editingRow.price)}
                        onChange={(e) => onEditField("price", e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="p-3 border-b border-gray-100">
                      <input
                        type="number"
                        value={round2(editingRow.discountPercent)}
                        onChange={(e) => onEditField("discountPercent", e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="p-3 border-b border-gray-100">
                      <input
                        type="number"
                        value={round2(editingRow.discount)}
                        onChange={(e) => onEditField("discount", e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="p-3 border-b border-gray-100">
                      <input
                        type="number"
                        value={round2(editingRow.taxPercent)}
                        onChange={(e) => onEditField("taxPercent", e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="p-3 border-b border-gray-100">
                      <input
                        type="number"
                        value={round2(editingRow.tax)}
                        onChange={(e) => onEditField("tax", e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="p-3 border-b border-gray-100">
                      <input
                        type="number"
                        value={round2(editingRow.total)}
                        onChange={(e) => onEditField("total", e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="p-3 border-b border-gray-100">
                      <div className="flex gap-1.5">
                        <button
                          onClick={onSave}
                          className="bg-green-600 text-white rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-green-700 transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={onCancel}
                          className="bg-gray-200 text-gray-700 rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-gray-300 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              }

              return (
                <tr key={inv.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                  <td className="p-3 text-gray-700">{round2(inv.qty)}</td>
                  <td className="p-3 text-gray-700">{round2(inv.price)}</td>
                  <td className="p-3 text-gray-700">{round2(inv.discountPercent)}%</td>
                  <td className="p-3 text-gray-700">{round2(inv.discount)}</td>
                  <td className="p-3 text-gray-700">{round2(inv.taxPercent)}%</td>
                  <td className="p-3 text-gray-700">{round2(inv.tax)}</td>
                  <td className="p-3 font-semibold text-gray-900">{round2(inv.total)}</td>
                  <td className="p-3">
                    <button
                      onClick={() => onStartEdit(inv)}
                      className="bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-indigo-100 transition-colors"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default InvoiceTable;
