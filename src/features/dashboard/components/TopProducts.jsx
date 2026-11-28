import { useState } from "react";
import { formatMoney } from "../utils/formatMoney";
import useDashTheme from "../hooks/useDashTheme";

function ProductImage({ src, alt, boxClass }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl sm:h-14 sm:w-14 ${boxClass}`}
      >
        📦
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-2xl object-cover sm:h-14 sm:w-14"
    />
  );
}

function TopProducts({ products }) {
  const th = useDashTheme();

  return (
    <section className={`min-w-0 rounded-3xl border p-4 sm:p-6 ${th.panel}`}>
      <p className={`text-xs uppercase tracking-[0.35em] sm:text-sm ${th.eyebrow}`}>
        Top products
      </p>
      <h3 className={`mt-2 text-lg font-semibold sm:text-xl ${th.title}`}>Best sellers</h3>

      <div className="mt-4 space-y-3">
        {products.map((p) => (
          <article
            key={p.id}
            className={`flex items-center gap-3 rounded-3xl border p-3 sm:gap-4 sm:p-4 ${th.row}`}
          >
            <ProductImage src={p.image} alt={p.name} boxClass={th.imgBox} />
            <div className="min-w-0 flex-1">
              <p className={`truncate text-sm font-semibold ${th.title}`}>{p.name}</p>
              <p className={`text-xs ${th.muted}`}>
                {p.sold} units sold • {formatMoney(p.revenue)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default TopProducts;