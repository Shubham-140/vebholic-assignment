import { round2 } from "../utils/calculations";

function InvoiceForm({ form, onFieldChange, onSubmit }) {
  const handleFocus = (e) => e.target.select();

  return (
    <form
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200"
      onSubmit={onSubmit}
    >
      <div>
        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Qty</label>
        <input
          type="number"
          value={round2(form.qty)}
          onChange={(e) => onFieldChange("qty", e.target.value)}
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
          onChange={(e) => onFieldChange("price", e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Discount %</label>
        <input
          type="number"
          onFocus={handleFocus}
          value={round2(form.discountPercent)}
          onChange={(e) => onFieldChange("discountPercent", e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Discount</label>
        <input
          type="number"
          onFocus={handleFocus}
          value={round2(form.discount)}
          onChange={(e) => onFieldChange("discount", e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Tax %</label>
        <input
          type="number"
          onFocus={handleFocus}
          value={round2(form.taxPercent)}
          onChange={(e) => onFieldChange("taxPercent", e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Tax</label>
        <input
          type="number"
          value={round2(form.tax)}
          onChange={(e) => onFieldChange("tax", e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          onFocus={handleFocus}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">Total Price</label>
        <input
          type="number"
          value={round2(form.total)}
          onChange={(e) => onFieldChange("total", e.target.value)}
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
  );
}

export default InvoiceForm;
