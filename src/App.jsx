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

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Invoicing App</h1>

      <form className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium mb-1">Qty</label>
          <input
            type="number"
            value={form.qty}
            onChange={(e) => updateFormField("qty", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Price</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) => updateFormField("price", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Discount %</label>
          <input
            type="number"
            value={form.discountPercent}
            onChange={(e) => updateFormField("discountPercent", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Discount</label>
          <input
            type="number"
            value={form.discount}
            onChange={(e) => updateFormField("discount", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tax %</label>
          <input
            type="number"
            value={form.taxPercent}
            onChange={(e) => updateFormField("taxPercent", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tax</label>
          <input
            type="number"
            value={form.tax}
            onChange={(e) => updateFormField("tax", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Total Price</label>
          <input
            type="number"
            value={form.total}
            onChange={(e) => updateFormField("total", e.target.value)}
            className="w-full border rounded px-2 py-1"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white rounded px-3 py-2 hover:bg-blue-700"
          >
            + Add Invoice
          </button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">Qty</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Discount %</th>
              <th className="p-2 border">Discount</th>
              <th className="p-2 border">Tax %</th>
              <th className="p-2 border">Tax</th>
              <th className="p-2 border">Total Price</th>
            </tr>
          </thead>
          <tbody>
            {invoices.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="p-4 text-center text-gray-500 border"
                >
                  No invoices yet. Create one above.
                </td>
              </tr>
            ) : (
              invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="p-2 border">{inv.qty}</td>
                  <td className="p-2 border">{inv.price}</td>
                  <td className="p-2 border">{inv.discountPercent}%</td>
                  <td className="p-2 border">{inv.discount}</td>
                  <td className="p-2 border">{inv.taxPercent}%</td>
                  <td className="p-2 border">{inv.tax}</td>
                  <td className="p-2 border font-semibold">{inv.total}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;