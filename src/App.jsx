import { useState } from "react";
import InvoiceForm from "./components/InvoiceForm";
import InvoiceTable from "./components/InvoiceTable";
import Toaster from "./components/Toaster";
import { applyEdit, formatCurrency } from "./utils/calculations";
import { showToast } from "./utils/toast";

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
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-5">
                <path fillRule="evenodd" d="M4.5 2A1.5 1.5 0 0 0 3 3.5v13A1.5 1.5 0 0 0 4.5 18h11a1.5 1.5 0 0 0 1.5-1.5V7.621a1.5 1.5 0 0 0-.44-1.06l-4.12-4.122A1.5 1.5 0 0 0 11.378 2H4.5Zm2.25 8.5a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Zm0 3a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-semibold leading-tight">Invoicer</h1>
              <p className="text-xs text-slate-500">Create and manage invoices</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Total billed</p>
            <p className="text-lg font-semibold tabular-nums">{formatCurrency(totalBilled)}</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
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

      <Toaster />
    </div>
  );
}

export default App;