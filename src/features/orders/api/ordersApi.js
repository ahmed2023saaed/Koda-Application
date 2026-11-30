import api from "@/api/axios";

/**
 * ordersApi — Admin endpoints for orders.
 *
 *  - GET    /orders/admin            → list with pagination/filters
 *  - GET    /orders/admin/:id        → single order (populated user)
 *  - PATCH  /orders/admin/:id/status → update status (+ optional admin note)
 *
 * Every method returns the parsed JSON body (already unwrapped from
 * axios's `response.data`). Callers consume `.orders`, `.order`,
 * `.total`, `.totalPages` etc. directly.
 */
export const ordersApi = {
  async getAll(params = {}) {
    const {
      page = 1,
      limit = 20,
      status = "",
      paymentStatus = "",
      from = "",
      to = "",
      sortBy = "createdAt",
      sortDir = "desc",
    } = params;

    const query = { page, limit, sortBy, sortDir };
    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;
    if (from) query.from = from;
    if (to) query.to = to;

    const res = await api.get("/orders/admin", { params: query });
    return res.data;
  },

  async getById(id) {
    const res = await api.get(`/orders/admin/${id}`);
    return res.data;
  },

  async updateStatus(id, payload) {
    const res = await api.patch(`/orders/admin/${id}/status`, payload);
    return res.data;
  },
};

export default ordersApi;