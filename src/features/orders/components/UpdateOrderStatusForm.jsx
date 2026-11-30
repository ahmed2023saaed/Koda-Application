import { useEffect, useState } from "react";
import { cn } from "@/lib/util";
import { STATUS_OPTIONS } from "@/features/orders/utils/mapOrders";

/**
 * UpdateOrderStatusForm — the "Update status" block inside the side panel.
 * Calls `onSubmit({ status, adminNote })`. After a successful submit the
 * parent (OrderDetailsPanel) patches the local order via useOrder's setOrder.
 */
export function UpdateOrderStatusForm({ order, onSubmit, loading = false, error = null }) {
  const [status, setStatus] = useState(order?.status || STATUS_OPTIONS[0]);
  const [adminNote, setAdminNote] = useState(order?.adminNote || "");
  const [localError, setLocalError] = useState(null);

  useEffect(() => {
    setStatus(order?.status || STATUS_OPTIONS[0]);
    setAdminNote(order?.adminNote || "");
    setLocalError(null);
  }, [order?.id, order?.status, order?.adminNote]);

  const isDirty =
    status !== (order?.status || STATUS_OPTIONS[0]) ||
    adminNote !== (order?.adminNote || "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isDirty) return;
    setLocalError(null);
    try {
      await onSubmit({
        status,
        adminNote: adminNote.trim() ? adminNote.trim() : undefined,
      });
    } catch (err) {
      setLocalError(err?.message || "Failed to update status");
    }
  };

  const shownError = localError || error;

  return (
    <form onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-700 dark:bg-slate-800/40">
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Update status
      </h4>

      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        New status
      </label>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        disabled={loading}
        className={cn(
          "mb-3 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 pr-8 text-sm text-slate-700 shadow-sm",
          "transition focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200",
          "disabled:cursor-not-allowed disabled:opacity-60",
          "dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:ring-slate-700",
        )}
      >
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
        ))}
      </select>

      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        Admin note (optional)
      </label>
      <textarea
        value={adminNote}
        onChange={(e) => setAdminNote(e.target.value)}
        disabled={loading}
        rows={3}
        placeholder="e.g. Shipped via FedEx, tracking #…"
        className={cn(
          "mb-3 w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm",
          "transition focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200",
          "disabled:cursor-not-allowed disabled:opacity-60",
          "dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:ring-slate-700",
        )}
      />

      {shownError ? (
        <p className="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
          {shownError}
        </p>
      ) : null}

      <button type="submit" disabled={loading || !isDirty}
        className={cn(
          "inline-flex h-9 w-full items-center justify-center rounded-lg px-4 text-xs font-semibold shadow-sm transition",
          "bg-slate-900 text-white hover:bg-slate-800",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white",
        )}>
        {loading ? (
          <>
            <Spinner />
            <span className="ml-2">Saving…</span>
          </>
        ) : "Save changes"}
      </button>

      {!isDirty ? (
        <p className="mt-2 text-center text-[11px] text-slate-400">
          No changes yet — pick a new status or edit the note to enable Save.
        </p>
      ) : null}
    </form>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z" />
    </svg>
  );
}

export default UpdateOrderStatusForm;