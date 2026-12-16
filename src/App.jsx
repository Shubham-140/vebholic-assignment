import { useState } from "react";
import { applyEdit, round2, computeDiscount, computeTax, computeTotal } from "./utils/calculations";

function App() {
  const [form, setForm] = useState({
    qty: 1,
    price: 100,
    discountPercent: 0,
    discount: 0,
    taxPercent: 10,
    tax: 10,
    total: 110,
  });

  const [invoices, setInvoices] = useState([]);
  const [editingRow, setEditingRow] = useState(null);

  const handleFocus = (e) => e.target.select();

  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const updateFormField = (field, value) => {
    setForm(applyEdit(form, field, value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.qty <= 0) {
      window.alert("Quantity must be greater than 0 to create an invoice.");
      return;
    }

    const newInvoice = { id: Date.now(), ...form };
    setInvoices([newInvoice, ...invoices]);
    setForm({
      qty: 1,
      price: 100,
      discountPercent: 0,
      discount: 0,
      taxPercent: 10,
      tax: 10,
      total: 110,
    });
  };

  const startEdit = (invoice) => {
    setEditingRow({ ...invoice });
  };

  const cancelEdit = () => {
    setEditingRow(null);
  };

  const saveEdit = () => {
    if (!editingRow) return;

    const qty = clamp(Number(editingRow.qty) || 0, 0, Infinity);
    const price = clamp(Number(editingRow.price) || 0, 0, Infinity);
    const discountPercent = clamp(Number(editingRow.discountPercent) || 0, 0, 100);
    const taxPercent = clamp(Number(editingRow.taxPercent) || 0, 0, 100);

    const discount = computeDiscount(qty, price, discountPercent);
    const tax = computeTax(qty, price, discountPercent, taxPercent);
    const total = computeTotal(qty, price, discountPercent, taxPercent);

    const updatedInvoice = {
      id: editingRow.id,
      qty,
      price,
      discountPercent,
      discount: Number(discount.toFixed(2)),
      taxPercent,
      tax: Number(tax.toFixed(2)),
      total: Number(total.toFixed(2)),
    };

    setInvoices(
      invoices.map((inv) => (inv.id === updatedInvoice.id ? updatedInvoice : inv))
    );
    setEditingRow(null);
  };

  const handleEditField = (field, value) => {
    if (!editingRow) return;
    setEditingRow(applyEdit(editingRow, field, value));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Invoicing App</h1>
          <p className="text-sm text-gray-500 mt-1">Create invoices with ease</p>
        </div>

        <form
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200"
          onSubmit={handleSubmit}
        >
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Qty</label>
            <input
              type="number"
              value={round2(form.qty)}
              onChange={(e) => updateFormField("qty", e.target.value)}
              onFocus={handleFocus}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Price</label>
            <input
              type="number"
              onFocus={handleFocus}
              value={round2(form.price)}
              onChange={(e) => updateFormField("price", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Discount %</label>
            <input
              type="number"
              onFocus={handleFocus}
              value={round2(form.discountPercent)}
              onChange={(e) => updateFormField("discountPercent", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Discount</label>
            <input
              type="number"
              onFocus={handleFocus}
              value={round2(form.discount)}
              onChange={(e) => updateFormField("discount", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Tax %</label>
            <input
              type="number"
              onFocus={handleFocus}
              value={round2(form.taxPercent)}
              onChange={(e) => updateFormField("taxPercent", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Tax</label>
            <input
              type="number"
              value={round2(form.tax)}
              onChange={(e) => updateFormField("tax", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onFocus={handleFocus}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Total Price</label>
            <input
              type="number"
              value={round2(form.total)}
              onChange={(e) => updateFormField("total", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onFocus={handleFocus}
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-700 transition-colors cursor-pointer"
            >
              + Add Invoice
            </button>
          </div>
        </form>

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
                            onChange={(e) => handleEditField("qty", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={round2(editingRow.price)}
                            onChange={(e) => handleEditField("price", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={round2(editingRow.discountPercent)}
                            onChange={(e) => handleEditField("discountPercent", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={round2(editingRow.discount)}
                            onChange={(e) => handleEditField("discount", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={round2(editingRow.taxPercent)}
                            onChange={(e) => handleEditField("taxPercent", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={round2(editingRow.tax)}
                            onChange={(e) => handleEditField("tax", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={round2(editingRow.total)}
                            onChange={(e) => handleEditField("total", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <div className="flex gap-1.5">
                            <button
                              onClick={saveEdit}
                              className="bg-green-600 text-white rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-green-700 transition-colors"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEdit}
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
                          onClick={() => startEdit(inv)}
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
      </div>
    </div>
  );
}

export default App;