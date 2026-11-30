/** Shimmering table placeholder shown while the list loads. */
export function OrdersSkeleton({ rows = 6 }) {
  const arr = Array.from({ length: rows });
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2 bg-slate-50 px-4 py-3 dark:bg-slate-900/70">
        {["Order", "Customer", "Date", "Status", "Payment", "Total"].map((h) => (
          <div key={h} className="flex-1 text-[10px] font-semibold uppercase tracking-wider text-slate-300 first:flex-[1.2]">{h}</div>
        ))}
      </div>
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {arr.map((_, i) => (
          <div key={i} className="flex items-center gap-2 px-4 py-4">
            <div className="flex-[1.2]"><Shimmer className="h-3 w-24" /></div>
            <div className="flex-1">
              <Shimmer className="mb-1.5 h-3 w-32" />
              <Shimmer className="h-2.5 w-28" />
            </div>
            <div className="flex-1"><Shimmer className="h-3 w-16" /></div>
            <div className="flex-1"><Shimmer className="h-5 w-20 rounded-full" /></div>
            <div className="flex-1"><Shimmer className="h-5 w-16 rounded-full" /></div>
            <div className="flex-1 text-right"><Shimmer className="ml-auto h-3 w-20" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Shimmer({ className = "" }) {
  return (
    <div className={`relative overflow-hidden rounded bg-slate-200/80 dark:bg-slate-700/50 ${className}`}>
      <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/40 to-transparent dark:via-white/10" />
    </div>
  );
}

export default OrdersSkeleton;