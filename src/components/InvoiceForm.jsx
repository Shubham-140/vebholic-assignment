import NumberField from "./NumberField";
import { FIELDS } from "../utils/fields";

function InvoiceForm({ form, onFieldChange, onSubmit }) {
  return (
    <form
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-gray-200"
      onSubmit={onSubmit}
    >
      {FIELDS.map((field) => (
        <NumberField
          key={field.key}
          id={`form-${field.key}`}
          label={field.label}
          value={form[field.key]}
          onChange={(value) => onFieldChange(field.key, value)}
        />
      ))}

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
