import NumberField from "./NumberField";
import { formatCurrency, round2 } from "../utils/calculations";
import { FIELDS } from "../utils/fields";

const formatValue = (field, value) => {
  if (field.prefix) return formatCurrency(value);
  if (field.isPercent) return `${round2(value)}%`;
  return round2(value);
};

const iconButton =
  "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500";

function InvoiceTable({ invoices, editingRow, onStartEdit, onEditField, onSave, onCancel }) {
  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Invoices</h2>
          <p className="mt-0.5 text-sm text-slate-500">Click edit on any row to change its values.</p>
        </div>
        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100">
          {invoices.length} {invoices.length === 1 ? "invoice" : "invoices"}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
              <th className="w-12 px-4 py-3 text-left font-medium">#</th>
              {FIELDS.map((field) => (
                <th key={field.key} className="whitespace-nowrap px-4 py-3 text-right font-medium">
                  {field.label}
                </th>
              ))}
              <th className="w-28 px-4 py-3 text-right font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.length === 0 ? (
              <tr>
                <td colSpan={FIELDS.length + 2} className="px-4 py-10 text-center text-slate-500">
                  No invoices yet. Create one above.
                </td>
              </tr>
            ) : (
              invoices.map((inv, index) => {
                const isEditing = editingRow && editingRow.id === inv.id;

                if (isEditing) {
                  return (
                    <tr key={inv.id} className="bg-indigo-50/60 shadow-[inset_3px_0_0_0_var(--color-indigo-500)]">
                      <td className="px-4 py-3 text-slate-400 tabular-nums">{index + 1}</td>
                      {FIELDS.map((field) => (
                        <td key={field.key} className="min-w-28 px-2 py-3">
                          <NumberField
                            id={`row-${inv.id}-${field.key}`}
                            label={field.label}
                            hideLabel
                            compact
                            prefix={field.prefix}
                            suffix={field.suffix}
                            value={editingRow[field.key]}
                            onChange={(value) => onEditField(field.key, value)}
                          />
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={onSave}
                            aria-label="Save changes"
                            title="Save"
                            className={`${iconButton} bg-emerald-600 text-white hover:bg-emerald-700`}
                          >
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                              <path
                                fillRule="evenodd"
                                d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={onCancel}
                            aria-label="Cancel editing"
                            title="Cancel"
                            className={`${iconButton} bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100`}
                          >
                            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                              <path d="M5.7 4.3a1 1 0 0 0-1.4 1.4L8.6 10l-4.3 4.3a1 1 0 1 0 1.4 1.4l4.3-4.3 4.3 4.3a1 1 0 0 0 1.4-1.4L11.4 10l4.3-4.3a1 1 0 0 0-1.4-1.4L10 8.6 5.7 4.3Z" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr key={inv.id} className="transition-colors hover:bg-slate-50/80">
                    <td className="px-4 py-3.5 text-slate-400 tabular-nums">{index + 1}</td>
                    {FIELDS.map((field) => (
                      <td
                        key={field.key}
                        className={`whitespace-nowrap px-4 py-3.5 text-right tabular-nums ${
                          field.key === "total"
                            ? "font-semibold text-slate-900"
                            : field.key === "discount"
                              ? "text-emerald-600"
                              : "text-slate-700"
                        }`}
                      >
                        {formatValue(field, inv[field.key])}
                      </td>
                    ))}
                    <td className="px-4 py-3.5">
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => onStartEdit(inv)}
                          aria-label={`Edit invoice ${index + 1}`}
                          title="Edit"
                          className={`${iconButton} text-slate-500 hover:bg-indigo-50 hover:text-indigo-600`}
                        >
                          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path d="M13.6 3.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8l-8.7 8.7a1 1 0 0 1-.5.3l-3.3.8a.5.5 0 0 1-.6-.6l.8-3.3a1 1 0 0 1 .3-.5l8.8-8.6Z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default InvoiceTable;
