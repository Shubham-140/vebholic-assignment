import { useState } from "react";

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

  return (
    <div>
      <h1>Invoicing App</h1>
    </div>
  );
}

export default App;