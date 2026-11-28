import useDashTheme from "../hooks/useDashTheme";

const STATUSES = [
  { key: "pending", label: "Pending" },
  { key: "processing", label: "Processing" },
  { key: "confirmed", label: "Confirmed" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
];

function OrderStatusPanel({ counts }) {
  const th = useDashTheme();

  return (
    <section className={`min-w-0 rounded-3xl border p-4 sm:p-6 ${th.panel}`}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className={`text-xs uppercase tracking-[0.35em] sm:text-sm ${th.eyebrow}`}>
            Order status
          </p>
          <h3 className={`mt-2 text-lg font-semibold sm:text-xl ${th.title}`}>
            Live fulfillment breakdown
          </h3>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs ${th.greenPill}`}>Updated from API</span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3">
        {STATUSES.map((s) => (
          <article
            key={s.key}
            className={`min-w-0 rounded-3xl border p-3 sm:p-4 ${th.status[s.key]}`}
          >
            <p className="break-words text-xs uppercase tracking-[0.2em] sm:text-sm sm:tracking-[0.25em]">
              {s.label}
            </p>
            <p className="mt-2 text-2xl font-semibold sm:mt-3 sm:text-3xl">
              {counts[s.key] ?? 0}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default OrderStatusPanel;