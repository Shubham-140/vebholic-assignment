import { useState } from "react";
import InvoiceForm from "./components/InvoiceForm";
import InvoiceTable from "./components/InvoiceTable";
import { applyEdit } from "./utils/calculations";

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

    if (form.qty <= 0) {
      window.alert("Quantity must be greater than 0 to create an invoice.");
      return;
    }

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

  const startEdit = (invoice) => {
    setEditingRow({ ...invoice });
  };

  const cancelEdit = () => {
    setEditingRow(null);
  };

  const saveEdit = () => {
    if (!editingRow) return;
    setInvoices(invoices.map((inv) => (inv.id === editingRow.id ? editingRow : inv)));
    setEditingRow(null);
  };

  const handleEditField = (field, value) => {
    if (!editingRow) return;
    setEditingRow(applyEdit(editingRow, field, value));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Invoicing App</h1>
          <p className="text-sm text-gray-500 mt-1">Create invoices with ease</p>
        </div>

        <InvoiceForm form={form} onFieldChange={updateFormField} onSubmit={handleSubmit} />

        <InvoiceTable
          invoices={invoices}
          editingRow={editingRow}
          onStartEdit={startEdit}
          onEditField={handleEditField}
          onSave={saveEdit}
          onCancel={cancelEdit}
        />
      </div>
    </div>
  );
}

export default App;