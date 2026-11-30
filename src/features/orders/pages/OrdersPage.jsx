import { useEffect, useState } from "react";
import { cn } from "@/lib/util";
import { useOrders } from "@/features/orders/hooks/useOrders";
import { OrdersToolbar } from "@/features/orders/components/OrdersToolbar";
import { OrdersTable } from "@/features/orders/components/OrdersTable";
import { OrdersPagination } from "@/features/orders/components/OrdersPagination";
import BrandLoader from "@/components/ui/BrandLoader";
import { OrdersEmpty } from "@/features/orders/components/OrdersEmpty";
import { OrdersError } from "@/features/orders/components/OrdersError";
import { OrderDetailsPanel } from "@/features/orders/components/OrderDetailsPanel";

/**
 * OrdersPage — admin orders list with filters, pagination, and a slide-over
 * detail panel that opens when a row is clicked.
 *
 * Architecture (mirrors dashboard / users features):
 *   api/ordersApi.js            → 3 backend calls
 *   utils/mapOrders.js           → formatters + status colour maps
 *   hooks/useOrders.js           → list + filters + pagination
 *   hooks/useOrder.js            → single order (panel)
 *   hooks/useUpdateOrderStatus.js→ PATCH /status mutation
 *   components/*                 → table, toolbar, panel, …
 *   pages/OrdersPage.jsx         → this file
 */
export default function OrdersPage() {
  const {
    rows,
    total,
    totalPages,
    currentPage,
    loading,
    error,
    filters,
    setPage,
    setStatus,
    setPaymentStatus,
    setSearch,
    resetFilters,
    refetch,
  } = useOrders();

  // Local-only filter that the API doesn't accept — kept in the page so it
  // survives pagination without forcing a refetch.
  const [paymentMethod, setPaymentMethod] = useState("");

  // Track which row is highlighted and whether the side panel is open.
  const [selectedId, setSelectedId] = useState(null);
  const [panelOpen, setPanelOpen] = useState(false);

  const openPanel = (row) => {
    setSelectedId(row.id);
    setPanelOpen(true);
  };
  const closePanel = () => {
    setPanelOpen(false);
    // Keep selectedId so the row stays highlighted during the close animation.
    setTimeout(() => setSelectedId(null), 200);
  };

  // Esc closes the panel.
  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closePanel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panelOpen]);

  // After a status update, refresh the list so the table shows the new status.
  const handleOrderUpdated = () => {
    refetch();
  };

  // The payment-method filter is client-side because the API doesn't expose it.
  const visibleRows = paymentMethod
    ? rows.filter(
        (r) =>
          String(r.paymentMethod).toLowerCase() === paymentMethod.toLowerCase(),
      )
    : rows;

  const isFiltered =
    Boolean(filters.status) ||
    Boolean(filters.paymentStatus) ||
    Boolean(paymentMethod) ||
    Boolean(filters.search) ||
    Boolean(filters.from) ||
    Boolean(filters.to);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Page header — title left, total-orders pill right */}
      <header className="flex flex-col gap-3 xs:flex-row xs:items-center xs:justify-between sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Admin · Management
          </p>
          <h1 className="mt-0.5 text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
            Orders
          </h1>
        </div>

        {/* Total-orders pill — dark with green dot, exactly like the screenshot */}
        <span
          className={cn(
            "inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm",
            "bg-slate-900 text-white",
            "dark:bg-slate-100 dark:text-slate-900",
          )}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 dark:bg-emerald-500" />
          {total} total orders
        </span>
      </header>

      {/* Filters */}
      <OrdersToolbar
        search={filters.search}
        onSearchChange={setSearch}
        status={filters.status}
        onStatusChange={setStatus}
        paymentStatus={filters.paymentStatus}
        onPaymentStatusChange={setPaymentStatus}
        paymentMethod={paymentMethod}
        onPaymentMethodChange={setPaymentMethod}
      />

      {/* Body */}
      {error ? (
        <OrdersError message={error} onRetry={refetch} />
      ) : loading ? (
        <BrandLoader message="Loading orders…" />
      ) : visibleRows.length === 0 ? (
        <OrdersEmpty filtered={isFiltered} onReset={resetFilters} />
      ) : (
        <>
          <OrdersTable
            rows={visibleRows}
            selectedId={selectedId}
            onRowClick={openPanel}
          />
          <OrdersPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      {/* Slide-over detail panel */}
      {panelOpen && selectedId ? (
        <OrderDetailsPanel
          orderId={selectedId}
          onClose={closePanel}
          onUpdated={handleOrderUpdated}
        />
      ) : null}
    </div>
  );
}