"use client";

import { Dish } from "@/types/restaurant";

interface DishCardProps {
  dish: Dish;
  currency: string;
  quantity: number;
  onAdd: (dish: Dish) => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
}

export function DishCard({
  dish,
  currency,
  quantity,
  onAdd,
  onIncrement,
  onDecrement,
}: DishCardProps) {
  return (
    <article className="group animate-fade-up flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[var(--brand-accent)]/30 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        <img
          src={dish.imageUrl}
          alt={dish.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {dish.tag && (
          <span className="absolute top-3 left-3 rounded-full bg-[var(--brand-ink)]/85 px-3 py-1 text-xs font-medium tracking-wide text-[var(--brand-bg)] backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-0.5">
            {dish.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold tracking-wider text-[var(--brand-accent)] uppercase">
                {dish.category}
              </span>
              <h3 className="mt-0.5 text-lg leading-snug font-semibold text-[var(--brand-ink)] transition-colors duration-200 group-hover:text-[var(--brand-accent)]">
                {dish.name}
              </h3>
            </div>
            <span className="shrink-0 font-semibold text-[var(--brand-accent)]">
              {currency}
              {dish.price.toLocaleString()}
            </span>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
            {dish.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3">
          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => onAdd(dish)}
              className="w-full cursor-pointer rounded-xl bg-[var(--brand-ink)] px-4 py-2.5 text-sm font-medium text-[var(--brand-bg)] transition-all duration-200 hover:bg-[var(--brand-accent)] active:scale-[0.98]"
            >
              Add to Order
            </button>
          ) : (
            <div className="flex w-full items-center justify-between rounded-xl bg-[var(--brand-bg)] p-1 ring-1 ring-[var(--brand-accent)]/30 transition-all duration-200">
              <button
                type="button"
                onClick={() => onDecrement(dish.id)}
                aria-label={`Decrease quantity of ${dish.name}`}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white text-base font-semibold text-[var(--brand-ink)] shadow-2xs transition-all duration-150 hover:bg-stone-100 active:scale-90"
              >
                −
              </button>

              <span className="text-sm font-semibold text-[var(--brand-ink)] tabular-nums">
                {quantity} in order
              </span>

              <button
                type="button"
                onClick={() => onIncrement(dish.id)}
                aria-label={`Increase quantity of ${dish.name}`}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[var(--brand-accent)] text-base font-semibold text-white shadow-2xs transition-all duration-150 hover:bg-[var(--brand-accent-hover)] active:scale-90"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
