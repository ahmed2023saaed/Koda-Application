import { useCallback, useState } from "react";
import { ordersApi } from "@/features/orders/api/ordersApi";
import { mapOrderDetails } from "@/features/orders/utils/mapOrders";

/**
 * useUpdateOrderStatus — wraps PATCH /orders/admin/:id/status.
 * Returns a stable `updateStatus(id, { status, adminNote })` function,
 * loading + error state, and the most recent server-returned order.
 */
export function useUpdateOrderStatus() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [updatedOrder, setUpdatedOrder] = useState(null);

  const updateStatus = useCallback(async (id, payload) => {
    if (!id) throw new Error("Order id is required");
    setLoading(true);
    setError(null);
    try {
      const res = await ordersApi.updateStatus(id, payload);
      const next = res?.order ? mapOrderDetails(res.order) : null;
      setUpdatedOrder(next);
      return { success: res?.success ?? true, message: res?.message, order: next };
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message || "Failed to update order status";
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { updateStatus, loading, error, updatedOrder, clearError };
}

export default useUpdateOrderStatus;