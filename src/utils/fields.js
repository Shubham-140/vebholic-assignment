export const FIELDS = [
  { key: "qty", label: "Qty" },
  { key: "price", label: "Price", prefix: "₹" },
  { key: "discountPercent", label: "Discount %", suffix: "%", isPercent: true },
  { key: "discount", label: "Discount", prefix: "₹" },
  { key: "taxPercent", label: "Tax %", suffix: "%", isPercent: true },
  { key: "tax", label: "Tax", prefix: "₹" },
  { key: "total", label: "Total Price", prefix: "₹" },
];

export const FIELD_GROUPS = [
  { title: "Item", hint: "Quantity and unit price", tone: "indigo", keys: ["qty", "price"] },
  { title: "Discount", hint: "Edit the % or the amount", tone: "emerald", keys: ["discountPercent", "discount"] },
  { title: "Tax", hint: "Applied after discount", tone: "amber", keys: ["taxPercent", "tax"] },
];

export const getField = (key) => FIELDS.find((field) => field.key === key);
