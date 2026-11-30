import { cn } from "@/lib/util";
import { STATUS_STYLES, PAYMENT_STATUS_STYLES } from "@/features/orders/utils/mapOrders";

/**
 * OrderStatusBadge — coloured pill used in the table and detail panel.
 *
 * @param {Object} props
 * @param {string} props.status
 * @param {"order"|"payment"} [props.kind="order"]
 * @param {boolean} [props.dot=true]
 * @param {string} [props.className]
 */
export function OrderStatusBadge({ status, kind = "order", dot = true, className }) {
  const normalized = String(status ?? "").toLowerCase();
  const styles = kind === "payment" ? PAYMENT_STATUS_STYLES[normalized] : STATUS_STYLES[normalized];
  const fallback = "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-700/30 dark:text-slate-300 dark:ring-slate-600/40";
  const label = String(status || "—").replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ring-1 ring-inset",
        styles || fallback,
        className,
      )}
      data-status={normalized}
    >
      {dot ? <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" /> : null}
      <span>{label}</span>
    </span>
  );
}

export default OrderStatusBadge;