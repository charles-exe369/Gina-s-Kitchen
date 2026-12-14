"use client";

export type DishCategory = "Rice & Mains" | "Grills & Sides" | "Drinks";

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: DishCategory;
  tag?: string;
  imageUrl: string;
}

interface DishCardProps {
  dish: Dish;
  quantity: number;
  onAdd: (dish: Dish) => void;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
}

export function DishCard({
  dish,
  quantity,
  onAdd,
  onIncrement,
  onDecrement,
}: DishCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        <img
          src={dish.imageUrl}
          alt={dish.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {dish.tag && (
          <span className="absolute top-3 left-3 rounded-full bg-[#1C1917]/85 px-3 py-1 text-xs font-medium tracking-wide text-[#FAF6F0] backdrop-blur-sm">
            {dish.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold tracking-wider text-[#C84B31] uppercase">
                {dish.category}
              </span>
              <h3 className="mt-0.5 text-lg leading-snug font-semibold text-[#1C1917]">
                {dish.name}
              </h3>
            </div>
            <span className="shrink-0 font-semibold text-[#C84B31]">
              ₦{dish.price.toLocaleString()}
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
              className="w-full cursor-pointer rounded-xl bg-[#1C1917] px-4 py-2.5 text-sm font-medium text-[#FAF6F0] transition-colors duration-200 hover:bg-[#C84B31] active:scale-[0.99]"
            >
              Add to Order
            </button>
          ) : (
            <div className="flex w-full items-center justify-between rounded-xl bg-[#FAF6F0] p-1 ring-1 ring-[#C84B31]/30">
              <button
                type="button"
                onClick={() => onDecrement(dish.id)}
                aria-label={`Decrease quantity of ${dish.name}`}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white text-base font-semibold text-[#1C1917] shadow-2xs transition hover:bg-stone-100 active:scale-95"
              >
                −
              </button>

              <span className="text-sm font-semibold text-[#1C1917]">
                {quantity} in order
              </span>

              <button
                type="button"
                onClick={() => onIncrement(dish.id)}
                aria-label={`Increase quantity of ${dish.name}`}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#C84B31] text-base font-semibold text-white shadow-2xs transition hover:bg-[#a93b24] active:scale-95"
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
