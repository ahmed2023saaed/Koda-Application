import { cn } from "@/lib/util";
import {
  STATUS_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
} from "@/features/orders/utils/mapOrders";

/**
 * FilterSelect — compact inline dropdown.
 *
 * When nothing is selected the box shows the category name itself (e.g.
 * "Status"), matching the screenshots. When a value is picked the box
 * shows that value instead. There are no labels above the select so the
 * whole toolbar fits in one row on desktop.
 */
function FilterSelect({ label, value, onChange, options, disabled, className }) {
  // Capitalise the selected value for display ("pending" → "Pending")
  const display = value
    ? String(value).charAt(0).toUpperCase() + String(value).slice(1)
    : label;

  return (
    <div className={cn("relative", className)}>
      <select
        value={value}
        onChange={onChange}
        disabled={disabled}
        aria-label={label}
        className={cn(
          "h-9 w-full appearance-none rounded-lg border bg-white pl-3 pr-9 text-sm font-medium shadow-sm transition",
          "focus:outline-none focus:ring-2 focus:ring-slate-200",
          "disabled:cursor-not-allowed disabled:opacity-50",
          // Border + text colour depends on whether a filter is active
          value
            ? "border-slate-900 text-slate-900 dark:border-slate-100 dark:text-slate-100"
            : "border-slate-200 text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600",
        )}
      >
        {/* The first option IS the label — shown when value === "" */}
        <option value="">{label}</option>
        {options.map((opt) => {
          const v = typeof opt === "string" ? opt : opt.value;
          const t = typeof opt === "string" ? opt : opt.label;
          return (
            <option key={v} value={v}>
              {t}
            </option>
          );
        })}
      </select>

      {/* Chevron */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

/**
 * OrdersToolbar — filters bar above the table.
 *
 * Layout (matches the screenshot):
 *   [Search grows] [Status] [Payment] [Method]
 *
 * On mobile everything stacks; on ≥sm screens they sit in one row.
 */
export function OrdersToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  paymentStatus,
  onPaymentStatusChange,
  paymentMethod,
  onPaymentMethodChange,
}) {
  return (
    <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
      {/* Search — grows to fill remaining width */}
      <div className="relative flex-1 min-w-[200px]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search orders…"
          className={cn(
            "h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-700 shadow-sm",
            "transition focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200",
            "dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:ring-slate-700",
          )}
        />
      </div>

      {/* Compact filter dropdowns */}
      <FilterSelect
        label="Status"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        options={STATUS_OPTIONS}
        className="sm:w-32"
      />
      <FilterSelect
        label="Payment"
        value={paymentStatus}
        onChange={(e) => onPaymentStatusChange(e.target.value)}
        options={PAYMENT_STATUS_OPTIONS}
        className="sm:w-32"
      />
      <FilterSelect
        label="Method"
        value={paymentMethod}
        onChange={(e) => onPaymentMethodChange(e.target.value)}
        options={PAYMENT_METHOD_OPTIONS}
        className="sm:w-32"
      />
    </div>
  );
}

export default OrdersToolbar;