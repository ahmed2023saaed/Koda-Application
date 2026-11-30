import { useCallback, useEffect, useState } from "react";
import { ordersApi } from "@/features/orders/api/ordersApi";
import { mapOrderDetails } from "@/features/orders/utils/mapOrders";

/**
 * useOrder — fetch a single admin order by id.
 * Returns the mapped order (see mapOrderDetails) + loading/error and a
 * `setOrder` mutator for optimistic updates after a status PATCH.
 */
export function useOrder(id) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    if (!id) { setOrder(null); setLoading(false); setError(null); return; }
    setLoading(true);
    setError(null);
    try {
      const res = await ordersApi.getById(id);
      if (res?.order) setOrder(mapOrderDetails(res.order));
      else { setOrder(null); setError("Order not found."); }
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || "Failed to load order");
      setOrder(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { refetch(); }, [refetch]);

  return { order, loading, error, refetch, setOrder };
}

export default useOrder;