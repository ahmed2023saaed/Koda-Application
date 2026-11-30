import { cn } from "@/lib/util";

/** "1 / 25" + Prev/Next buttons. */
export function OrdersPagination({ currentPage, totalPages, onPageChange }) {
  const total = Math.max(1, Number(totalPages) || 1);
  const current = Math.min(Math.max(1, Number(currentPage) || 1), total);

  const go = (p) => {
    const next = Math.min(Math.max(1, p), total);
    if (next !== current) onPageChange?.(next);
  };

  const btn =
    "inline-flex h-8 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800";

  return (
    <div className="flex items-center justify-between gap-4 px-1 py-3 text-xs text-slate-500 dark:text-slate-400">
      <span>
        Page <span className="font-semibold text-slate-700 dark:text-slate-200">{current}</span>
        {" / "}
        <span className="font-semibold text-slate-700 dark:text-slate-200">{total}</span>
      </span>
      <div className="flex items-center gap-2">
        <button type="button" className={cn(btn)} onClick={() => go(current - 1)} disabled={current <= 1}>Prev</button>
        <button type="button" className={cn(btn)} onClick={() => go(current + 1)} disabled={current >= total}>Next</button>
      </div>
    </div>
  );
}

export default OrdersPagination;