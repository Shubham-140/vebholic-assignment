import { useLayoutEffect, useRef } from "react";
import { round2 } from "../utils/calculations";

const toNumber = (text) => (text === "" ? 0 : Number(text));
const toDisplay = (value) => (value === 0 ? "" : String(round2(value)));

function NumberField({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  compact = false,
  hideLabel = false,
  emphasis = false,
  invalid = false,
  autoFocus = false,
}) {
  const inputRef = useRef(null);

  useLayoutEffect(() => {
    const input = inputRef.current;
    if (Math.abs(toNumber(input.value) - value) >= 0.005) {
      input.value = toDisplay(value);
    }
  });

  const ring = invalid
    ? "ring-rose-300 focus-within:ring-rose-500"
    : emphasis
      ? "ring-indigo-200 focus-within:ring-indigo-500"
      : "ring-slate-200 hover:ring-slate-300 focus-within:ring-indigo-500";

  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className={hideLabel ? "sr-only" : "mb-1.5 block text-xs font-medium text-slate-600"}
      >
        {label}
      </label>
      <div
        className={`flex items-center rounded-lg bg-surface ring-1 transition-shadow duration-150 focus-within:ring-2 ${ring} ${compact ? "h-9" : "h-10"}`}
      >
        {prefix && <span className="pl-3 text-sm text-slate-400 select-none">{prefix}</span>}
        <input
          ref={inputRef}
          id={id}
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          placeholder="0"
          autoFocus={autoFocus}
          aria-invalid={invalid || undefined}
          defaultValue={toDisplay(value)}
          onChange={(e) => onChange(e.target.value)}
          onFocus={(e) => e.target.select()}
          onBlur={(e) => {
            if (e.target.validity.badInput) e.target.value = toDisplay(value);
          }}
          className={`w-full min-w-0 bg-transparent text-slate-900 tabular-nums outline-none placeholder:text-slate-400 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
            prefix ? "pl-1.5" : "pl-3"
          } ${suffix ? "pr-1" : "pr-3"} ${compact ? "text-sm" : "text-[15px]"} ${emphasis ? "font-semibold" : ""}`}
        />
        {suffix && <span className="pr-3 text-sm text-slate-400 select-none">{suffix}</span>}
      </div>
    </div>
  );
}

export default NumberField;
