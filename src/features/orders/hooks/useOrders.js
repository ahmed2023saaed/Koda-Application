import { useCallback, useEffect, useRef, useState } from "react";
import { ordersApi } from "@/features/orders/api/ordersApi";
import { mapOrderRow } from "@/features/orders/utils/mapOrders";

/**
 * useOrders — fetches the admin orders list with pagination + filters.
 *
 * Plain useState + useEffect (no React Query) to match the rest of the
 * project's pattern. Returns { rows, total, totalPages, currentPage,
 * loading, error, filters, setters, refetch }.
 *
 * `search` is kept client-side (the spec has no text-search param); it
 * filters the already-loaded page so the UX is instant.
 */
export function useOrders(initial = {}) {
  const [filters, setFilters] = useState({
    page: 1,
    limit: 20,
    status: "",
    paymentStatus: "",
    from: "",
    to: "",
    sortBy: "createdAt",
    sortDir: "desc",
    search: "",
    ...initial,
  });

  const [data, setData] = useState({
    success: true,
    total: 0,
    currentPage: 1,
    totalPages: 0,
    orders: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const abortRef = useRef(null);

  const refetch = useCallback(async () => {
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    try {
      const params = {
        page: filters.page,
        limit: filters.limit,
        status: filters.status,
        paymentStatus: filters.paymentStatus,
        from: filters.from,
        to: filters.to,
        sortBy: filters.sortBy,
        sortDir: filters.sortDir,
      };
      const res = await ordersApi.getAll(params);
      if (controller.signal.aborted) return;
      setData(res ?? data);
    } catch (err) {
      if (controller.signal.aborted) return;
      if (err?.name === "CanceledError") return;
      setError(err?.response?.data?.message || err?.message || "Failed to load orders");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filters.page, filters.limit, filters.status, filters.paymentStatus,
    filters.from, filters.to, filters.sortBy, filters.sortDir,
  ]);

  useEffect(() => {
    refetch();
    return () => { if (abortRef.current) abortRef.current.abort(); };
  }, [refetch]);

  /* derived: rows actually shown (search is client-side) */
  const rawRows = (data.orders || []).map(mapOrderRow);
  const search = filters.search.trim().toLowerCase();
  const rows = search
    ? rawRows.filter((r) =>
        r.number.toLowerCase().includes(search) ||
        r.customerName.toLowerCase().includes(search) ||
        (r.customerEmail || "").toLowerCase().includes(search) ||
        r.status.toLowerCase().includes(search) ||
        r.paymentStatus.toLowerCase().includes(search) ||
        r.paymentMethod.toLowerCase().includes(search))
    : rawRows;

  /* filter setters — each resets page to 1 where appropriate */
  const setPage          = (page)          => setFilters((f) => ({ ...f, page }));
  const setLimit         = (limit)         => setFilters((f) => ({ ...f, limit, page: 1 }));
  const setStatus        = (status)        => setFilters((f) => ({ ...f, status, page: 1 }));
  const setPaymentStatus = (paymentStatus) => setFilters((f) => ({ ...f, paymentStatus, page: 1 }));
  const setFrom          = (from)          => setFilters((f) => ({ ...f, from, page: 1 }));
  const setTo            = (to)            => setFilters((f) => ({ ...f, to, page: 1 }));
  const setSortBy        = (sortBy)        => setFilters((f) => ({ ...f, sortBy, page: 1 }));
  const setSortDir       = (sortDir)       => setFilters((f) => ({ ...f, sortDir, page: 1 }));
  const setSearch        = (search)        => setFilters((f) => ({ ...f, search }));

  const resetFilters = () =>
    setFilters((f) => ({
      ...f, page: 1, status: "", paymentStatus: "", from: "", to: "",
      search: "", sortBy: "createdAt", sortDir: "desc",
    }));

  return {
    rows, rawRows,
    total: data.total ?? 0,
    totalPages: data.totalPages ?? 0,
    currentPage: data.currentPage ?? filters.page,
    limit: filters.limit,
    loading, error, filters,
    setPage, setLimit, setStatus, setPaymentStatus, setFrom, setTo,
    setSortBy, setSortDir, setSearch, resetFilters, refetch,
  };
}

export default useOrders;