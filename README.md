# Invoicer

An invoicing app built with React, Vite and Tailwind CSS. You fill in an invoice using 7 linked fields, add it to a table, and edit any row inline.

**Live demo:** https://vebholic-assignment-flax.vercel.app

## Features

### Invoices

- **7 linked fields:** Qty, Price, Discount %, Discount, Tax %, Tax and Total Price. Every field can be edited, and the related fields update as you type.
- **Edit the total:** typing a Total Price works out the unit price that gives exactly that total.
- **Summary panel:** shows the Subtotal, Discount and Tax next to the form, with the Total highlighted.
- **Inline row editing** with Save and Cancel buttons. Press Enter in a field to save, or Esc to cancel.
- **Delete** any invoice.
- **Total billed** across all invoices, shown in the sidebar, or in the top bar on smaller screens.
- **Empty state** when there are no invoices yet.

### Design

- **Dashboard layout:** a top bar with a sidebar menu. The hamburger button opens and closes the sidebar and stays in the same place either way. On large screens the sidebar is open by default. On small screens it slides in over the page with a dimmed backdrop.
- **Dark mode:** the sun/moon button switches themes. Your choice is saved in `localStorage`. On the first visit the app follows your system setting, and a small script in `index.html` applies the theme before the page renders, so there is no flash of the wrong theme.
- **Grouped form:** fields are grouped into Item, Discount and Tax, each with its own colour. Discount amounts are green and tax amounts are amber everywhere: in the form, the summary panel and the table.
- **Toast messages** when an invoice is added, updated or deleted, or when an edit is cancelled. They show in the top right (top centre on phones) and disappear after 3 seconds.
- **Typography:** Inter for text and Plus Jakarta Sans for headings. Amounts use tabular numbers, so the digits line up in columns.
- **Responsive:** the form stacks on small screens, and the table scrolls sideways inside its card without widening the page.

### Input handling

- **Validation without pop-ups:** while Qty is 0, the Qty field turns red and the Add and Save buttons are disabled, with a short hint.
- **Fields can be cleared:** an empty field counts as 0, and a zero value shows as an empty field with a grey "0" placeholder.
- **Limits:** percentages stay between 0 and 100, and no value can go below 0. Qty goes up to 10,000 and Price up to ₹1 crore, so totals stay readable. Totals of ₹1 crore or more are shortened in the sidebar and the top bar, for example "₹1.10 Cr". Hovering over the sidebar total shows the full amount.
- **Amounts shown in ₹** using `Intl.NumberFormat` with Indian digit grouping.

## How the fields are calculated

```
subtotal = qty × price
discount = subtotal × discount% / 100
tax      = (subtotal − discount) × tax% / 100
total    = subtotal − discount + tax
```

Editing a field updates the others like this:

| You edit                      | What changes                                                          |
| ----------------------------- | --------------------------------------------------------------------- |
| Qty, Price, Discount %, Tax % | Discount, Tax and Total are recalculated                              |
| Discount                      | Discount % = discount / subtotal × 100, then the rest is recalculated |
| Tax                           | Tax % = tax / (subtotal − discount) × 100, then Total is recalculated |
| Total Price                   | Price = total / (qty × (1 − discount%/100) × (1 + tax%/100))          |

The Total Price can't be edited while Qty is 0 or the discount is 100%, because no price gives a different total in those cases.

Values are kept at full precision in state and rounded to 2 decimals only when shown. This stops small rounding errors from building up as you edit fields back and forth.

All of this logic lives in a single function, `applyEdit(invoice, field, value)` in `src/utils/calculations.js`. The form and the table rows both use it.

## State

The app uses exactly 3 `useState` hooks, all in `App.jsx`:

1. `form`: the invoice being created
2. `invoices`: the list of added invoices
3. `editingRow`: a copy of the row being edited, or `null`

Edits to a row go into `editingRow`. They are only copied back into `invoices` on Save, so Cancel simply throws the copy away.

Everything else works without extra `useState`:

- **Toasts** live in a small store in `src/utils/toast.js`. The `Toaster` component reads them with `useSyncExternalStore`.
- **The sidebar** opens and closes with a hidden checkbox and Tailwind's `peer-checked` styles.
- **The theme** is a `dark` class on the `<html>` element, saved in `localStorage`.
- **Number inputs** keep whatever the user is typing in the input itself (through a ref). The input is only rewritten when the stored value changes, for example when a linked field recalculates or the form resets.

## Project structure

```
index.html                   fonts and the theme script that runs before render
public/
  favicon.svg
src/
  App.jsx                    state, handlers, top bar and layout
  index.css                  Tailwind setup, fonts and dark mode colours
  components/
    InvoiceForm.jsx          grouped fields, summary panel, add button
    InvoiceTable.jsx         table, inline edit row, empty state
    NumberField.jsx          shared number input with ₹ / % labels
    Sidebar.jsx              menu, shortcuts and total billed card
    Logo.jsx                 app logo
    Toaster.jsx              toast messages
  utils/
    calculations.js          formulas, applyEdit, limits, rounding and currency formatting
    fields.js                field labels and form groups
    toast.js                 toast store: showToast and dismissToast
    theme.js                 dark mode toggle
```

## Tech stack

- React 19
- Vite 8
- Tailwind CSS 4
- ESLint

## Getting started

```
npm install
npm run dev
```

Then open http://localhost:5173.

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: build for production
- `npm run preview`: preview the production build
- `npm run lint`: run ESLint
