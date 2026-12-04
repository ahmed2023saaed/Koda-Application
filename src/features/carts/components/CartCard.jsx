function CartCard({ cart }) {
  const items = cart.items ?? [];
  const money = (n) => `$${Number(n ?? 0).toFixed(2)}`;
  const imageUrl = (img) => (typeof img === "string" ? img : img?.url);
  const couponLabel =
    typeof cart.coupon === "string" ? cart.coupon : cart.coupon?.code;

  return (
    <article className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5 dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900 sm:text-lg dark:text-white">
          Cart
        </h3>
        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">
          {cart.itemCount ?? items.length} items
        </span>
      </header>

      <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
        {items.map((item) => (
          <li key={item._id} className="flex items-center gap-2 py-3 sm:gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-14 sm:w-14 dark:bg-slate-800">
              {imageUrl(item.image) && (
                <img
                  src={imageUrl(item.image)}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 break-words text-sm font-medium text-slate-900 dark:text-white">
                {item.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Qty: {item.quantity} × {money(item.price)}
              </p>
            </div>
            <p className="shrink-0 text-sm font-semibold text-slate-900 dark:text-white">
              {money(item.price * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <footer className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
        <div className="flex justify-between gap-3 text-slate-500 dark:text-slate-400">
          <span>Subtotal</span>
          <span>{money(cart.subtotal)}</span>
        </div>
        {cart.discountAmount > 0 && (
          <div className="flex justify-between gap-3 text-emerald-600 dark:text-emerald-400">
            <span className="min-w-0 break-words">
              Discount {couponLabel ? `(${couponLabel})` : ""}
            </span>
            <span className="shrink-0">-{money(cart.discountAmount)}</span>
          </div>
        )}
        <div className="flex justify-between gap-3 text-base font-bold text-cyan-700 sm:text-lg dark:text-cyan-300">
          <span>Total</span>
          <span>{money(cart.total)}</span>
        </div>
      </footer>
    </article>
  );
}

export default CartCard;