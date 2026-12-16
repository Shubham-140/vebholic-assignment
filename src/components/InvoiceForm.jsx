import NumberField from "./NumberField";
import { formatCurrency } from "../utils/calculations";
import { FIELD_GROUPS, getField } from "../utils/fields";

const TONES = {
  indigo: { dot: "bg-indigo-500", title: "text-indigo-700" },
  emerald: { dot: "bg-emerald-500", title: "text-emerald-700" },
  amber: { dot: "bg-amber-500", title: "text-amber-700" },
};

function InvoiceForm({ form, onFieldChange, onSubmit }) {
  const qtyInvalid = form.qty <= 0;

  const renderField = (key, extraProps = {}) => {
    const field = getField(key);
    return (
      <NumberField
        key={key}
        id={`form-${key}`}
        label={field.label}
        prefix={field.prefix}
        suffix={field.suffix}
        value={form[key]}
        invalid={key === "qty" && qtyInvalid}
        onChange={(value) => onFieldChange(key, value)}
        {...extraProps}
      />
    );
  };

  return (
    <form
      onSubmit={onSubmit}
      className="mb-6 overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-slate-200"
    >
      <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
        <h2 className="text-lg font-bold text-slate-900">New invoice</h2>
        <p className="mt-0.5 text-sm text-slate-600">
          Every field is editable. Related values update as you type.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_300px]">
        <div className="grid gap-px bg-slate-100 sm:grid-cols-3">
          {FIELD_GROUPS.map((group) => (
            <fieldset key={group.title} className="bg-surface px-5 py-5 sm:px-6">
              <legend className="sr-only">{group.title}</legend>
              <p className={`flex items-center gap-2 font-display text-sm font-bold ${TONES[group.tone].title}`}>
                <span aria-hidden="true" className={`size-2 rounded-full ${TONES[group.tone].dot}`} />
                {group.title}
              </p>
              <p className="mb-4 text-xs text-slate-500">{group.hint}</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 xl:grid-cols-2">
                {group.keys.map((key) => renderField(key))}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 bg-slate-50/70 px-5 py-5 sm:px-6 lg:border-t-0 lg:border-l">
          <dl className="space-y-2 text-sm text-slate-600">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd className="font-medium text-slate-900 tabular-nums">{formatCurrency(form.qty * form.price)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Discount</dt>
              <dd className="font-medium text-emerald-600 tabular-nums dark:text-emerald-400">− {formatCurrency(form.discount)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Tax</dt>
              <dd className="font-medium text-amber-600 tabular-nums">+ {formatCurrency(form.tax)}</dd>
            </div>
          </dl>

          {renderField("total", { emphasis: true })}

          <div className="mt-auto space-y-2">
            <button
              type="submit"
              disabled={qtyInvalid}
              aria-describedby={qtyInvalid ? "form-hint" : undefined}
              className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none disabled:active:scale-100"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-4">
                <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
              </svg>
              Add invoice
            </button>
            <p id="form-hint" aria-live="polite" className="min-h-4 text-center text-xs text-rose-600">
              {qtyInvalid && "Quantity must be more than 0 to add an invoice."}
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}

export default InvoiceForm;
