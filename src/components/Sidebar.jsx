import { formatCompactCurrency, formatCurrency } from "../utils/calculations";

const SHORTCUTS = [
  { keys: "Enter", action: "Save row" },
  { keys: "Esc", action: "Cancel edit" },
];

function Sidebar({ invoiceCount, totalBilled }) {
  return (
    <aside className="fixed top-16 bottom-0 left-0 z-30 flex w-64 -translate-x-full flex-col border-r border-slate-200 bg-surface px-4 py-5 transition-transform duration-200 ease-out peer-checked:translate-x-0 lg:translate-x-0 lg:peer-checked:-translate-x-full">
      <nav aria-label="Main">
        <p className="px-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">Menu</p>
        <a
          href="#"
          aria-current="page"
          className="mt-2 flex items-center gap-3 rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-4 text-indigo-500">
            <path fillRule="evenodd" d="M4.5 2A1.5 1.5 0 0 0 3 3.5v13A1.5 1.5 0 0 0 4.5 18h11a1.5 1.5 0 0 0 1.5-1.5V7.621a1.5 1.5 0 0 0-.44-1.06l-4.12-4.122A1.5 1.5 0 0 0 11.378 2H4.5Zm2.25 8.5a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Zm0 3a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5h-6.5Z" clipRule="evenodd" />
          </svg>
          Invoices
          <span className="ml-auto rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-indigo-700 tabular-nums ring-1 ring-indigo-100">
            {invoiceCount}
          </span>
        </a>
      </nav>

      <div className="mt-8 px-2">
        <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">Shortcuts</p>
        <ul className="mt-3 space-y-2.5">
          {SHORTCUTS.map((shortcut) => (
            <li key={shortcut.keys} className="flex items-center justify-between text-sm text-slate-500">
              {shortcut.action}
              <kbd className="rounded-md bg-slate-50 px-1.5 py-0.5 font-sans text-[11px] font-medium text-slate-600 ring-1 ring-slate-200">
                {shortcut.keys}
              </kbd>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto rounded-xl bg-indigo-600 p-4 text-white shadow-sm">
        <p className="text-xs font-medium text-white/80">Total billed</p>
        <p title={formatCurrency(totalBilled)} className="mt-1 truncate text-xl font-semibold tracking-tight tabular-nums">
          {formatCompactCurrency(totalBilled)}
        </p>
        <p className="mt-1 text-xs text-white/70">
          Across {invoiceCount} {invoiceCount === 1 ? "invoice" : "invoices"}
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
