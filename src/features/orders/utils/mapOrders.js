/**
 * mapOrders — pure helpers for shaping raw API orders into the structures
 * the UI consumes. Nothing here touches the network.
 *
 *  - status / payment-status colour maps for OrderStatusBadge
 *  - the canonical list of allowed status + paymentStatus values
 *  - formatters: order number (#last8Hex), currency (EGP), dates
 *  - mappers: mapOrderRow (table rows) + mapOrderDetails (side panel)
 */

/* ---------- Status colour maps ---------- */

export const STATUS_STYLES = {
  pending:    "bg-amber-100 text-amber-700 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30",
  confirmed:  "bg-blue-100 text-blue-700 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-500/30",
  processing: "bg-violet-100 text-violet-700 ring-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-500/30",
  shipped:    "bg-cyan-100 text-cyan-700 ring-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:ring-cyan-500/30",
  delivered:  "bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30",
  cancelled:  "bg-rose-100 text-rose-700 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30",
  returned:   "bg-orange-100 text-orange-700 ring-orange-200 dark:bg-orange-500/15 dark:text-orange-300 dark:ring-orange-500/30",
};

export const PAYMENT_STATUS_STYLES = {
  pending:  "bg-amber-100 text-amber-700 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30",
  paid:     "bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30",
  failed:   "bg-rose-100 text-rose-700 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/30",
  refunded: "bg-violet-100 text-violet-700 ring-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-500/30",
};

/* ---------- Allowed dropdown values (mirror the swagger spec) ---------- */

export const STATUS_OPTIONS = [
  "pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "returned",
];

export const PAYMENT_STATUS_OPTIONS = ["pending", "paid", "failed", "refunded"];

export const PAYMENT_METHOD_OPTIONS = ["cash", "card", "paypal", "stripe"];

export const SORT_FIELD_OPTIONS = [
  { value: "createdAt",  label: "Created date" },
  { value: "totalPrice", label: "Total amount" },
  { value: "status",     label: "Status" },
];

/* ---------- Formatters ---------- */

/** #A1B2C3D4 — last 8 hex chars of Mongo _id, uppercased. */
export function formatOrderNumber(order) {
  const id = typeof order === "string" ? order : order?._id;
  if (!id) return "—";
  return `#${String(id).slice(-8).toUpperCase()}`;
}

/** "12 Nov 2026" */
export function formatOrderDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

/** "12 Nov 2026, 09:34" */
export function formatOrderDateTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  const date = d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false });
  return `${date}, ${time}`;
}

/** 393.19 → "393.19 EGP" */
export function formatCurrency(amount, currency = "EGP") {
  const n = Number(amount ?? 0);
  const safe = Number.isFinite(n) ? n : 0;
  return `${safe.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`;
}

/* ---------- Customer helpers ---------- */

export function getCustomerName(order) {
  if (!order) return "Unknown customer";
  if (order.shippingAddress?.fullName) return order.shippingAddress.fullName;
  if (typeof order.user === "object" && order.user?.name) return order.user.name;
  if (typeof order.user === "object" && order.user?.email)
    return order.user.email.split("@")[0];
  if (typeof order.user === "string" && order.user) return order.user.slice(-6);
  return "Unknown customer";
}

export function getCustomerEmail(order) {
  if (!order) return null;
  if (typeof order.user === "object" && order.user?.email) return order.user.email;
  return null;
}

/* ---------- Mappers ---------- */

export function mapOrderRow(order) {
  return {
    id: order._id,
    number: formatOrderNumber(order),
    customerName: getCustomerName(order),
    customerEmail: getCustomerEmail(order),
    date: formatOrderDate(order.createdAt),
    createdAtISO: order.createdAt,
    status: order.status,
    paymentStatus: order.paymentStatus,
    paymentMethod: order.paymentMethod,
    total: formatCurrency(order.totalPrice),
    totalRaw: Number(order.totalPrice || 0),
    itemsCount: (order.items || []).reduce((sum, it) => sum + Number(it.quantity || 0), 0),
  };
}

export function mapOrderDetails(order) {
  const items = (order.items || []).map((it) => {
    const qty = Number(it.quantity || 0);
    const price = Number(it.price || 0);
    return {
      product: it.product,
      name: it.name || "Unnamed product",
      image: it.image || "",
      price: formatCurrency(price),
      priceRaw: price,
      quantity: qty,
      lineTotal: formatCurrency(price * qty),
    };
  });

  return {
    id: order._id,
    number: formatOrderNumber(order),
    status: order.status,
    paymentStatus: order.paymentStatus,
    paymentMethod: order.paymentMethod,
    transactionId: order.transactionId || null,

    customer: {
      name: getCustomerName(order),
      email: getCustomerEmail(order),
      id: typeof order.user === "object" ? order.user?._id : order.user,
    },

    shippingAddress: {
      fullName: order.shippingAddress?.fullName ?? "",
      phone: order.shippingAddress?.phone ?? "",
      country: order.shippingAddress?.country ?? "",
      city: order.shippingAddress?.city ?? "",
      address: order.shippingAddress?.address ?? "",
      postalCode: order.shippingAddress?.postalCode ?? "",
    },

    items,
    itemsCount: items.reduce((s, it) => s + it.quantity, 0),

    subtotal:   formatCurrency(order.subtotal),
    shippingFee: formatCurrency(order.shippingFee),
    tax:        formatCurrency(order.tax),
    discount:   formatCurrency(order.discount),
    totalPrice:  formatCurrency(order.totalPrice),

    paidAt: order.paidAt || null,
    deliveredAt: order.deliveredAt || null,
    cancelledAt: order.cancelledAt || null,

    customerNote: order.customerNote || "",
    adminNote: order.adminNote || "",

    createdAt: formatOrderDateTime(order.createdAt),
    updatedAt: formatOrderDateTime(order.updatedAt),
  };
}