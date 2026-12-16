import NumberField from "./NumberField";
import { round2 } from "../utils/calculations";
import { FIELDS } from "../utils/fields";

function InvoiceTable({ invoices, editingRow, onStartEdit, onEditField, onSave, onCancel }) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-gray-50 text-left border-b border-gray-200">
            {FIELDS.map((field) => (
              <th key={field.key} className="p-3 text-xs font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                {field.label}
              </th>
            ))}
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
                    {FIELDS.map((field) => (
                      <td key={field.key} className="p-3 border-b border-gray-100">
                        <NumberField
                          id={`row-${inv.id}-${field.key}`}
                          label={field.label}
                          hideLabel
                          compact
                          value={editingRow[field.key]}
                          onChange={(value) => onEditField(field.key, value)}
                        />
                      </td>
                    ))}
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
                  {FIELDS.map((field) => (
                    <td
                      key={field.key}
                      className={field.key === "total" ? "p-3 font-semibold text-gray-900" : "p-3 text-gray-700"}
                    >
                      {round2(inv[field.key])}
                      {field.isPercent && "%"}
                    </td>
                  ))}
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
