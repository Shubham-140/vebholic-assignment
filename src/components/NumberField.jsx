import { round2 } from "../utils/calculations";

function NumberField({ id, label, value, onChange, compact = false, hideLabel = false }) {
  return (
    <div>
      <label
        htmlFor={id}
        className={hideLabel ? "sr-only" : "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5"}
      >
        {label}
      </label>
      <input
        id={id}
        type="number"
        value={round2(value)}
        onChange={(e) => onChange(e.target.value)}
        onFocus={(e) => e.target.select()}
        className={`w-full border border-gray-300 rounded-lg ${compact ? "px-2 py-1.5" : "px-3 py-2"} text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
      />
    </div>
  );
}

export default NumberField;
