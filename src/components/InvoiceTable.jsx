import NumberField from "./NumberField";
import { formatCurrency, round2 } from "../utils/calculations";
import { FIELDS } from "../utils/fields";

const formatValue = (field, value) => {
  if (field.prefix) return formatCurrency(value);
  if (field.isPercent) return `${round2(value)}%`;
  return round2(value);
};

const CELL_STYLES = {
  qty: "font-medium text-slate-900",
  price: "font-medium text-slate-900",
  discountPercent: "text-slate-500",
  discount: "font-medium text-emerald-600 dark:text-emerald-400",
  taxPercent: "text-slate-500",
  tax: "font-medium text-amber-600",
  total: "font-display font-bold text-indigo-700",
};

const iconButton =
  "inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500";

function InvoiceTable({ invoices, editingRow, onStartEdit, onEditField, onSave, onCancel, onDelete }) {
  const handleEditKeyDown = (e) => {
    const fromInput = e.target.tagName === "INPUT";
    if (e.key === "Enter" && fromInput && editingRow.qty > 0) onSave();
    if (e.key === "Escape") onCancel();
  };

  return (
    <section className="overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Invoices</h2>
          <p className="mt-0.5 text-sm text-slate-600">
            Edit a row, then press Enter to save or Esc to cancel.
          </p>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100">
          {invoices.length} {invoices.length === 1 ? "invoice" : "invoices"}
        </span>
      </div>

      {invoices.length === 0 ? (
        <div className="mx-auto flex max-w-xs px-5 py-14 flex-col items-center text-center">
          <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-500 ring-1 ring-indigo-100">
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-5">
              <path fillRule="evenodd" d="M4.5 2A1.5 1.5 0 0 0 3 3.5v13A1.5 1.5 0 0 0 4.5 18h11a1.5 1.5 0 0 0 1.5-1.5V7.621a1.5 1.5 0 0 0-.44-1.06l-4.12-4.122A1.5 1.5 0 0 0 11.378 2H4.5Zm2.25 8.5a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Zm0 3a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="font-display text-base font-bold text-slate-900">No invoices yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Fill in the form above and click Add invoice. Your invoices will show up here.
          </p>
        </div>
      ) : (
        <div className="relative overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="w-12 px-4 py-3 text-left">#</th>
                {FIELDS.map((field) => (
                  <th key={field.key} className="whitespace-nowrap px-4 py-3 text-right">
                    {field.label}
                  </th>
                ))}
                <th className="w-28 px-4 py-3 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv, index) => {
                const isEditing = editingRow && editingRow.id === inv.id;

                if (isEditing) {
                  return (
                    <tr
                      key={inv.id}
                      onKeyDown={handleEditKeyDown}
                      className="bg-indigo-50/60 shadow-[inset_3px_0_0_0_var(--color-indigo-500)]"
                    >
                      <td className="px-4 py-3 text-slate-400 tabular-nums">{index + 1}</td>
                      {FIELDS.map((field) => (
                        <td key={field.key} className="min-w-28 px-2 py-3">
                          <NumberField
                            id={`row-${inv.id}-${field.key}`}
                            invalid={field.key === "qty" && editingRow.qty <= 0}
                            label={field.label}
                            hideLabel
                            compact
                            autoFocus={field.key === "qty"}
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
                            disabled={editingRow.qty <= 0}
                            aria-label="Save changes"
                            title={editingRow.qty <= 0 ? "Quantity must be more than 0" : "Save"}
                            className={`${iconButton} bg-emerald-600 text-white hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-slate-300`}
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
                            className={`${iconButton} bg-surface text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100`}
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
                        className={`whitespace-nowrap px-4 py-3.5 text-right tabular-nums ${CELL_STYLES[field.key]}`}
                      >
                        {formatValue(field, inv[field.key])}
                      </td>
                    ))}
                    <td className="px-4 py-3.5">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onStartEdit(inv)}
                          aria-label={`Edit invoice ${index + 1}`}
                          title="Edit"
                          className={`${iconButton} text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:text-indigo-300`}
                        >
                          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path d="M13.6 3.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8l-8.7 8.7a1 1 0 0 1-.5.3l-3.3.8a.5.5 0 0 1-.6-.6l.8-3.3a1 1 0 0 1 .3-.5l8.8-8.6Z" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(inv.id)}
                          aria-label={`Delete invoice ${index + 1}`}
                          title="Delete"
                          className={`${iconButton} text-slate-500 hover:bg-rose-50 hover:text-rose-600`}
                        >
                          <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path
                              fillRule="evenodd"
                              d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.44c-.8.08-1.57.18-2.35.3a.75.75 0 1 0 .23 1.49l.15-.03.84 10.52A2.75 2.75 0 0 0 7.6 19h4.8a2.75 2.75 0 0 0 2.74-2.53l.84-10.52.15.03a.75.75 0 1 0 .23-1.49c-.78-.12-1.56-.22-2.35-.3v-.44A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.67.03 2.5.08v-.33c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.33C8.33 4.03 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z"
                              clipRule="evenodd"
                            />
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
      )}
    </section>
  );
}

export default InvoiceTable;
