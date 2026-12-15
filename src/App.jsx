import { useState } from "react";
import { computeDiscount, computeTax, computeTotal } from "./utils/calculations";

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

  const updateFormField = (field, value) => {
    const numValue = value === "" ? 0 : Number(value);

    if (isNaN(numValue)) return;

    let newForm = { ...form, [field]: numValue };

    if (field === "qty" || field === "price" || field === "discountPercent" || field === "taxPercent") {
      const qty = field === "qty" ? numValue : newForm.qty;
      const price = field === "price" ? numValue : newForm.price;
      const discountPercent = field === "discountPercent" ? numValue : newForm.discountPercent;
      const taxPercent = field === "taxPercent" ? numValue : newForm.taxPercent;
      const discount = computeDiscount(qty, price, discountPercent);
      const tax = computeTax(qty, price, discountPercent, taxPercent);
      const total = computeTotal(qty, price, discountPercent, taxPercent);

      newForm = {
        ...newForm,
        qty,
        price,
        discountPercent,
        discount: Number(discount.toFixed(2)),
        taxPercent,
        tax: Number(tax.toFixed(2)),
        total: Number(total.toFixed(2)),
      };
    }

    else if (field === "discount") {
      const qty = newForm.qty;
      const price = newForm.price;
      const subtotal = qty * price;

      if (subtotal > 0) {
        const newDiscountPercent = (numValue / subtotal) * 100;
        newForm.discountPercent = Number(newDiscountPercent.toFixed(2));
      } else {
        newForm.discountPercent = 0;
      }

      const discountPercent = newForm.discountPercent;
      const taxPercent = newForm.taxPercent;
      const tax = computeTax(qty, price, discountPercent, taxPercent);
      const total = computeTotal(qty, price, discountPercent, taxPercent);
      newForm.tax = Number(tax.toFixed(2));
      newForm.total = Number(total.toFixed(2));
    }

    else if (field === "tax") {
      const qty = newForm.qty;
      const price = newForm.price;
      const discountPercent = newForm.discountPercent;
      const subtotal = qty * price;
      const discount = computeDiscount(qty, price, discountPercent);
      const afterDiscount = subtotal - discount;

      if (afterDiscount > 0) {
        const newTaxPercent = (numValue / afterDiscount) * 100;
        newForm.taxPercent = Number(newTaxPercent.toFixed(2));
      } else {
        newForm.taxPercent = 0;
      }

      const taxPercent = newForm.taxPercent;
      const total = computeTotal(qty, price, discountPercent, taxPercent);
      newForm.total = Number(total.toFixed(2));
    }

    else if (field === "total") {
      const qty = newForm.qty;
      const price = newForm.price;
      const discountPercent = newForm.discountPercent;
      const subtotal = qty * price;
      const discount = computeDiscount(qty, price, discountPercent);
      const afterDiscount = subtotal - discount;
      const targetTotal = numValue;
      const taxAmount = targetTotal - afterDiscount;

      if (afterDiscount > 0) {
        const newTaxPercent = (taxAmount / afterDiscount) * 100;
        newForm.taxPercent = Number(newTaxPercent.toFixed(2));
        newForm.tax = Number(taxAmount.toFixed(2));
      } else {
        newForm.taxPercent = 0;
        newForm.tax = 0;
      }

      newForm.total = Number(targetTotal.toFixed(2));
    }

    setForm(newForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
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

  // STEP 6: Inline edit — start editing a row
  const startEdit = (invoice) => {
    setEditingRow({ ...invoice });
  };

  const cancelEdit = () => {
    setEditingRow(null);
  };

  const saveEdit = () => {
    if (!editingRow) return;

    const qty = Number(editingRow.qty) || 0;
    const price = Number(editingRow.price) || 0;
    const discountPercent = Number(editingRow.discountPercent) || 0;
    const taxPercent = Number(editingRow.taxPercent) || 0;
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
    const numValue = value === "" ? 0 : Number(value);
    if (isNaN(numValue)) return;

    let newEdit = { ...editingRow, [field]: numValue };

    if (field === "qty" || field === "price" || field === "discountPercent" || field === "taxPercent") {
      const qty = field === "qty" ? numValue : newEdit.qty;
      const price = field === "price" ? numValue : newEdit.price;
      const discountPercent = field === "discountPercent" ? numValue : newEdit.discountPercent;
      const taxPercent = field === "taxPercent" ? numValue : newEdit.taxPercent;
      const discount = computeDiscount(qty, price, discountPercent);
      const tax = computeTax(qty, price, discountPercent, taxPercent);
      const total = computeTotal(qty, price, discountPercent, taxPercent);

      newEdit = {
        ...newEdit,
        qty,
        price,
        discountPercent,
        discount: Number(discount.toFixed(2)),
        taxPercent,
        tax: Number(tax.toFixed(2)),
        total: Number(total.toFixed(2)),
      };
    }
    else if (field === "discount") {
      const qty = newEdit.qty;
      const price = newEdit.price;
      const subtotal = qty * price;

      if (subtotal > 0) {
        const newDiscountPercent = (numValue / subtotal) * 100;
        newEdit.discountPercent = Number(newDiscountPercent.toFixed(2));
      } else {
        newEdit.discountPercent = 0;
      }

      const discountPercent = newEdit.discountPercent;
      const taxPercent = newEdit.taxPercent;
      const tax = computeTax(qty, price, discountPercent, taxPercent);
      const total = computeTotal(qty, price, discountPercent, taxPercent);
      newEdit.tax = Number(tax.toFixed(2));
      newEdit.total = Number(total.toFixed(2));
    }
    else if (field === "tax") {
      const qty = newEdit.qty;
      const price = newEdit.price;
      const discountPercent = newEdit.discountPercent;
      const subtotal = qty * price;
      const discount = computeDiscount(qty, price, discountPercent);
      const afterDiscount = subtotal - discount;

      if (afterDiscount > 0) {
        const newTaxPercent = (numValue / afterDiscount) * 100;
        newEdit.taxPercent = Number(newTaxPercent.toFixed(2));
      } else {
        newEdit.taxPercent = 0;
      }

      const taxPercent = newEdit.taxPercent;
      const total = computeTotal(qty, price, discountPercent, taxPercent);
      newEdit.total = Number(total.toFixed(2));
    } else if (field === "total") {
      const qty = newEdit.qty;
      const price = newEdit.price;
      const discountPercent = newEdit.discountPercent;
      const subtotal = qty * price;
      const discount = computeDiscount(qty, price, discountPercent);
      const afterDiscount = subtotal - discount;
      const targetTotal = numValue;
      const taxAmount = targetTotal - afterDiscount;

      if (afterDiscount > 0) {
        const newTaxPercent = (taxAmount / afterDiscount) * 100;
        newEdit.taxPercent = Number(newTaxPercent.toFixed(2));
        newEdit.tax = Number(taxAmount.toFixed(2));
      } else {
        newEdit.taxPercent = 0;
        newEdit.tax = 0;
      }

      newEdit.total = Number(targetTotal.toFixed(2));
    }

    setEditingRow(newEdit);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Invoicing App</h1>
          <p className="text-sm text-gray-500 mt-1">
            Create invoices with ease
          </p>
        </div>

        <form
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200"
          onSubmit={handleSubmit}
        >
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Qty</label>
            <input
              type="number"
              value={form.qty}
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
              value={form.price}
              onChange={(e) => updateFormField("price", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Discount %</label>
            <input
              type="number"
              onFocus={handleFocus}
              value={form.discountPercent}
              onChange={(e) => updateFormField("discountPercent", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Discount</label>
            <input
              type="number"
              onFocus={handleFocus}
              value={form.discount}
              onChange={(e) => updateFormField("discount", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Tax %</label>
            <input
              type="number"
              onFocus={handleFocus}
              value={form.taxPercent}
              onChange={(e) => updateFormField("taxPercent", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Tax</label>
            <input
              type="number"
              value={form.tax}
              onChange={(e) => updateFormField("tax", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onFocus={handleFocus}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Total Price</label>
            <input
              type="number"
              value={form.total}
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
                  <td
                    colSpan="8"
                    className="p-10 text-center text-sm text-gray-500"
                  >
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
                            value={editingRow.qty}
                            onChange={(e) => handleEditField("qty", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={editingRow.price}
                            onChange={(e) => handleEditField("price", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={editingRow.discountPercent}
                            onChange={(e) =>
                              handleEditField("discountPercent", e.target.value)
                            }
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={editingRow.discount}
                            onChange={(e) => handleEditField("discount", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={editingRow.taxPercent}
                            onChange={(e) =>
                              handleEditField("taxPercent", e.target.value)
                            }
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={editingRow.tax}
                            onChange={(e) => handleEditField("tax", e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </td>
                        <td className="p-3 border-b border-gray-100">
                          <input
                            type="number"
                            value={editingRow.total}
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
                      <td className="p-3 text-gray-700">{inv.qty}</td>
                      <td className="p-3 text-gray-700">{inv.price}</td>
                      <td className="p-3 text-gray-700">{inv.discountPercent}%</td>
                      <td className="p-3 text-gray-700">{inv.discount}</td>
                      <td className="p-3 text-gray-700">{inv.taxPercent}%</td>
                      <td className="p-3 text-gray-700">{inv.tax}</td>
                      <td className="p-3 font-semibold text-gray-900">{inv.total}</td>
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