import { cn } from "@/lib/util";
import { OrderStatusBadge } from "./OrderStatusBadge";

/**
 * CustomerAvatar — small circular avatar with the customer's initial.
 * Styled to match the dark circles in the screenshot.
 */
function CustomerAvatar({ name }) {
  const initial = String(name || "?").trim().charAt(0).toUpperCase() || "?";
  return (
    <div
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
        "bg-slate-900 text-xs font-bold text-white",
        "dark:bg-slate-100 dark:text-slate-900",
      )}
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}

/**
 * OrdersTable — the main orders table.
 *
 * Columns: ORDER · CUSTOMER · DATE · STATUS · PAYMENT · TOTAL
 *
 * - The whole row is clickable (mouse + keyboard) and opens the detail panel.
 * - The Customer cell shows a circular avatar + name + email, exactly like
 *   the screenshot.
 * - The Order cell shows ONLY the order number (no items count beside it).
 *
 * Responsive: the table scrolls horizontally on small screens (min-w-full
 * keeps the columns from squishing; the wrapper has overflow-x-auto).
 */
export function OrdersTable({ rows, selectedId, onRowClick }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
        <thead className="bg-slate-50 dark:bg-slate-900/70">
          <tr className="text-left text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <th className="px-4 py-3 whitespace-nowrap">Order</th>
            <th className="px-4 py-3 whitespace-nowrap">Customer</th>
            <th className="px-4 py-3 whitespace-nowrap">Date</th>
            <th className="px-4 py-3 whitespace-nowrap">Status</th>
            <th className="px-4 py-3 whitespace-nowrap">Payment</th>
            <th className="px-4 py-3 text-right whitespace-nowrap">Total</th>
            <th className="px-2 py-3" aria-hidden="true" />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm text-slate-700 dark:divide-slate-800 dark:text-slate-300">
          {rows.map((row) => {
            const isSelected = row.id === selectedId;
            return (
              <tr
                key={row.id}
                tabIndex={0}
                onClick={() => onRowClick?.(row)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onRowClick?.(row);
                  }
                }}
                className={cn(
                  "cursor-pointer transition-colors outline-none",
                  "hover:bg-slate-50 focus-visible:bg-slate-50",
                  "dark:hover:bg-slate-800/60 dark:focus-visible:bg-slate-800/60",
                  isSelected && "bg-slate-50 dark:bg-slate-800/60",
                )}
              >
                {/* Order — only the number, no items count */}
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {row.number}
                  </span>
                </td>

                {/* Customer — avatar + name + email */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <CustomerAvatar name={row.customerName} />
                    <div className="min-w-0">
                      <div className="truncate font-medium text-slate-900 dark:text-slate-100">
                        {row.customerName}
                      </div>
                      {row.customerEmail ? (
                        <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                          {row.customerEmail}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </td>

                <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                  {row.date}
                </td>

                <td className="px-4 py-3 whitespace-nowrap">
                  <OrderStatusBadge status={row.status} kind="order" />
                </td>

                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="flex flex-col gap-1">
                    <OrderStatusBadge status={row.paymentStatus} kind="payment" />
                    <span className="text-[11px] text-slate-400 capitalize">
                      {row.paymentMethod || "—"}
                    </span>
                  </div>
                </td>

                <td className="px-4 py-3 text-right font-semibold tabular-nums whitespace-nowrap text-slate-900 dark:text-slate-100">
                  {row.total}
                </td>

                <td className="px-2 py-3 text-right">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ml-auto h-4 w-4 text-slate-300 dark:text-slate-600"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default OrdersTable;