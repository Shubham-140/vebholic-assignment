import { useState } from "react";
import InvoiceForm from "./components/InvoiceForm";
import InvoiceTable from "./components/InvoiceTable";
import Toaster from "./components/Toaster";
import Sidebar from "./components/Sidebar";
import Logo from "./components/Logo";
import { applyEdit, formatCompactCurrency, formatCurrency } from "./utils/calculations";
import { showToast } from "./utils/toast";
import { toggleTheme } from "./utils/theme";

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
    setForm(applyEdit(form, field, value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.qty <= 0) return;

    const newInvoice = { id: Date.now(), ...form };
    setInvoices([newInvoice, ...invoices]);
    showToast(`Invoice of ${formatCurrency(newInvoice.total)} added`);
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
    showToast("Changes discarded", "info");
  };

  const saveEdit = () => {
    if (!editingRow) return;
    setInvoices(invoices.map((inv) => (inv.id === editingRow.id ? editingRow : inv)));
    setEditingRow(null);
    showToast(`Invoice updated to ${formatCurrency(editingRow.total)}`);
  };

  const deleteInvoice = (id) => {
    const invoice = invoices.find((inv) => inv.id === id);
    setInvoices(invoices.filter((inv) => inv.id !== id));
    if (editingRow && editingRow.id === id) setEditingRow(null);
    showToast(`Invoice of ${formatCurrency(invoice.total)} deleted`, "danger");
  };

  const handleEditField = (field, value) => {
    if (!editingRow) return;
    setEditingRow(applyEdit(editingRow, field, value));
  };

  const totalBilled = invoices.reduce((sum, inv) => sum + inv.total, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      <input id="sidebar-toggle" type="checkbox" aria-label="Toggle sidebar" className="peer sr-only" />

      <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-surface px-4 sm:px-5">
        <div className="flex items-center gap-3">
          <label
            htmlFor="sidebar-toggle"
            aria-hidden="true"
            title="Toggle sidebar"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 active:bg-slate-200 [.peer:focus-visible~header_&]:ring-2 [.peer:focus-visible~header_&]:ring-indigo-500"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="size-5">
              <path fillRule="evenodd" d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 10Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
            </svg>
          </label>
          <Logo />
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden text-right min-[400px]:block lg:hidden">
            <p className="text-[11px] text-slate-500">Total billed</p>
            <p className="text-sm font-semibold tabular-nums">{formatCompactCurrency(totalBilled)}</p>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 active:bg-slate-200 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-5 dark:hidden">
              <path d="M10 2a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 2ZM10 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 15ZM10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM15.657 5.404a.75.75 0 1 0-1.06-1.06l-1.061 1.06a.75.75 0 0 0 1.06 1.06l1.06-1.06ZM6.464 14.596a.75.75 0 1 0-1.06-1.06l-1.06 1.06a.75.75 0 0 0 1.06 1.06l1.06-1.06ZM18 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 18 10ZM5 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 5 10ZM14.596 15.657a.75.75 0 0 0 1.06-1.06l-1.06-1.061a.75.75 0 1 0-1.06 1.06l1.06 1.06ZM5.404 6.464a.75.75 0 0 0 1.06-1.06l-1.06-1.06a.75.75 0 1 0-1.061 1.06l1.06 1.06Z" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="hidden size-5 dark:block">
              <path fillRule="evenodd" d="M7.455 2.004a.75.75 0 0 1 .26.77 7 7 0 0 0 9.958 7.967.75.75 0 0 1 1.067.853A8.5 8.5 0 1 1 6.647 1.921a.75.75 0 0 1 .808.083Z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </header>

      <Sidebar invoiceCount={invoices.length} totalBilled={totalBilled} />
      <label
        htmlFor="sidebar-toggle"
        aria-hidden="true"
        className="fixed inset-x-0 top-16 bottom-0 z-20 hidden bg-black/40 peer-checked:block lg:peer-checked:hidden"
      />

      <div className="transition-[padding] duration-200 ease-out lg:pl-64 lg:peer-checked:pl-0">
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">Billing</p>
            <h1 className="mt-1 text-3xl font-bold text-slate-900">Invoices</h1>
            <p className="mt-1.5 text-sm text-slate-600">Create, edit and keep track of your invoices.</p>
          </div>

          <InvoiceForm form={form} onFieldChange={updateFormField} onSubmit={handleSubmit} />

          <InvoiceTable
            invoices={invoices}
            editingRow={editingRow}
            onStartEdit={startEdit}
            onEditField={handleEditField}
            onSave={saveEdit}
            onCancel={cancelEdit}
            onDelete={deleteInvoice}
          />
        </main>
      </div>

      <Toaster />
    </div>
  );
}

export default App;
