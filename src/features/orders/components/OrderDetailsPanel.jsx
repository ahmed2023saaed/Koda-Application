import { cn } from "@/lib/util";
import { useOrder } from "@/features/orders/hooks/useOrder";
import { useUpdateOrderStatus } from "@/features/orders/hooks/useUpdateOrderStatus";
import { OrderStatusBadge } from "./OrderStatusBadge";
import { UpdateOrderStatusForm } from "./UpdateOrderStatusForm";

/**
 * OrderDetailsPanel — slide-over panel on the right of the orders table.
 *
 * Layout: sticky header (order # + status + close) → scroll body
 * (customer · shipping · items · summary · notes) → sticky footer
 * (Update status form).
 *
 * Click backdrop or press Esc to close.
 */
export function OrderDetailsPanel({ orderId, onClose, onUpdated }) {
  const { order, loading, error, refetch, setOrder } = useOrder(orderId);
  const { updateStatus, loading: updating, error: updateError } = useUpdateOrderStatus();

  const handleSubmit = async (payload) => {
    const res = await updateStatus(orderId, payload);
    if (res?.order) {
      setOrder(res.order);          // optimistic local update
      onUpdated?.(res.order);       // let parent refresh the table row
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      {/* Panel */}
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col",
          "border-l border-slate-200 bg-white shadow-2xl",
          "dark:border-slate-800 dark:bg-slate-900",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Order details"
        onKeyDown={(e) => { if (e.key === "Escape") onClose?.(); }}
        tabIndex={-1}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="min-w-0">
            {loading ? (
              <div className="h-4 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
            ) : (
              <h2 className="font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                {order?.number ?? "Order"}
              </h2>
            )}
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {order ? (
                <>
                  <OrderStatusBadge status={order.status} kind="order" />
                  <OrderStatusBadge status={order.paymentStatus} kind="payment" />
                </>
              ) : null}
            </div>
          </div>
          <button type="button" onClick={onClose}
            className={cn(
              "rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700",
              "dark:hover:bg-slate-800 dark:hover:text-slate-200",
            )}
            aria-label="Close panel">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {loading ? (
            <PanelSkeleton />
          ) : error ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300">
              <p className="font-semibold">Failed to load order</p>
              <p className="mt-1 text-xs">{error}</p>
              <button onClick={refetch}
                className="mt-3 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200 dark:hover:bg-rose-500/20">
                Retry
              </button>
            </div>
          ) : order ? (
            <div className="space-y-5">
              <Section title="Order info">
                <Row label="Order #"><span className="font-mono">{order.number}</span></Row>
                <Row label="Created"><span>{order.createdAt}</span></Row>
                {order.transactionId ? (
                  <Row label="Transaction"><span className="font-mono text-xs">{order.transactionId}</span></Row>
                ) : null}
                <Row label="Payment method">
                  <span className="capitalize">{order.paymentMethod || "—"}</span>
                </Row>
              </Section>

              <Section title="Customer">
                <div className="flex items-center gap-3">
                  <Avatar initial={(order.customer.name || "?")[0]} />
                  <div className="min-w-0">
                    <div className="truncate font-medium text-slate-900 dark:text-slate-100">
                      {order.customer.name}
                    </div>
                    {order.customer.email ? (
                      <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {order.customer.email}
                      </div>
                    ) : null}
                  </div>
                </div>
              </Section>

              <Section title="Shipping address">
                <div className="space-y-0.5 text-sm">
                  <div className="font-medium text-slate-900 dark:text-slate-100">
                    {order.shippingAddress.fullName || "—"}
                  </div>
                  <div className="text-slate-600 dark:text-slate-300">{order.shippingAddress.address || "—"}</div>
                  <div className="text-slate-600 dark:text-slate-300">
                    {[order.shippingAddress.city, order.shippingAddress.postalCode].filter(Boolean).join(", ") || "—"}
                  </div>
                  <div className="text-slate-600 dark:text-slate-300">{order.shippingAddress.country || "—"}</div>
                  {order.shippingAddress.phone ? (
                    <div className="text-slate-500 dark:text-slate-400">{order.shippingAddress.phone}</div>
                  ) : null}
                </div>
              </Section>

              <Section title={`Items (${order.itemsCount})`}>
                <ul className="space-y-3">
                  {order.items.map((it, idx) => (
                    <li key={`${it.product}-${idx}`} className="flex items-start gap-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                        {it.image ? <img src={it.image} alt={it.name} className="h-full w-full object-cover" loading="lazy" /> : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">{it.name}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{it.quantity} × {it.price}</div>
                      </div>
                      <div className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">{it.lineTotal}</div>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="Order summary">
                <SummaryRow label="Subtotal" value={order.subtotal} />
                <SummaryRow label="Shipping" value={order.shippingFee} />
                <SummaryRow label="Tax" value={order.tax} />
                {Number(order.discount) > 0 ? (
                  <SummaryRow label="Discount" value={`- ${order.discount}`} accent="emerald" />
                ) : null}
                <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-2 dark:border-slate-700">
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">Total</span>
                  <span className="text-base font-bold tabular-nums text-slate-900 dark:text-slate-100">{order.totalPrice}</span>
                </div>
              </Section>

              {order.customerNote ? (
                <Section title="Customer note">
                  <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
                    {order.customerNote}
                  </p>
                </Section>
              ) : null}

              {order.adminNote ? (
                <Section title="Existing admin note">
                  <p className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {order.adminNote}
                  </p>
                </Section>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Footer: update status form */}
        {order ? (
          <div className="border-t border-slate-200 px-5 py-4 dark:border-slate-800">
            <UpdateOrderStatusForm
              order={order}
              onSubmit={handleSubmit}
              loading={updating}
              error={updateError}
            />
          </div>
        ) : null}
      </aside>
    </>
  );
}

/* ---------- presentational helpers ---------- */

function Section({ title, children }) {
  return (
    <section>
      <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">{title}</h3>
      {children}
    </section>
  );
}

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-3 py-0.5 text-sm">
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className="text-right font-medium text-slate-800 dark:text-slate-200">{children}</span>
    </div>
  );
}

function SummaryRow({ label, value, accent }) {
  const valueColor = accent === "emerald"
    ? "text-emerald-600 dark:text-emerald-400"
    : "text-slate-800 dark:text-slate-200";
  return (
    <div className="flex items-center justify-between py-0.5 text-sm">
      <span className="text-slate-500 dark:text-slate-400">{label}</span>
      <span className={`tabular-nums ${valueColor}`}>{value}</span>
    </div>
  );
}

function Avatar({ initial }) {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900">
      {String(initial || "?").charAt(0).toUpperCase()}
    </div>
  );
}

function PanelSkeleton() {
  const Shimmer = ({ className = "" }) => (
    <div className={`relative overflow-hidden rounded bg-slate-200/80 dark:bg-slate-700/50 ${className}`}>
      <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/40 to-transparent dark:via-white/10" />
    </div>
  );
  return (
    <div className="space-y-5">
      <Shimmer className="h-3 w-24" />
      <Shimmer className="h-24 w-full rounded-lg" />
      <Shimmer className="h-3 w-24" />
      <Shimmer className="h-16 w-full rounded-lg" />
      <Shimmer className="h-3 w-24" />
      <Shimmer className="h-32 w-full rounded-lg" />
    </div>
  );
}

export default OrderDetailsPanel;