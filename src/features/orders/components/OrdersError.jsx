/** Error state with retry. */
export function OrdersError({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-6 py-16 text-center dark:border-rose-500/30 dark:bg-rose-500/10">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-500 dark:bg-rose-500/20 dark:text-rose-300">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
      </div>
      <h3 className="text-base font-semibold text-rose-900 dark:text-rose-100">Failed to load orders</h3>
      <p className="mt-1 max-w-sm text-sm text-rose-700 dark:text-rose-300">
        {message || "Something went wrong while fetching the orders."}
      </p>
      {onRetry ? (
        <button type="button" onClick={onRetry}
          className="mt-4 inline-flex h-9 items-center rounded-lg border border-rose-300 bg-white px-4 text-xs font-semibold text-rose-700 shadow-sm transition hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200 dark:hover:bg-rose-500/20">
          Try again
        </button>
      ) : null}
    </div>
  );
}

export default OrdersError;