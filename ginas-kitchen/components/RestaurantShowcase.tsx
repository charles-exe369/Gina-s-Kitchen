"use client";

import { useState } from "react";
import { Dish, DishCard } from "./DishCard";

interface RestaurantShowcaseProps {
  heroImage: string;
  dishes: Dish[];
  whatsappNumber?: string; // digits only, e.g. "2348012345678"
}

const CATEGORIES = ["All", "Rice & Mains", "Grills & Sides", "Drinks"] as const;
type FilterCategory = (typeof CATEGORIES)[number];

export function RestaurantShowcase({
  heroImage,
  dishes,
  whatsappNumber = "22991132401",
}: RestaurantShowcaseProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("All");

  const handleAdd = (dish: Dish) => {
    setQuantities((prev) => ({ ...prev, [dish.id]: (prev[dish.id] ?? 0) + 1 }));
  };

  const handleIncrement = (id: string) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const handleDecrement = (id: string) => {
    setQuantities((prev) => {
      const current = prev[id] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  const visibleDishes =
    selectedCategory === "All"
      ? dishes
      : dishes.filter((dish) => dish.category === selectedCategory);

  const selectedItems = dishes
    .filter((dish) => (quantities[dish.id] ?? 0) > 0)
    .map((dish) => {
      const qty = quantities[dish.id];
      return {
        dish,
        qty,
        lineTotal: dish.price * qty,
      };
    });

  const totalItems = selectedItems.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = selectedItems.reduce(
    (sum, item) => sum + item.lineTotal,
    0
  );

  const whatsappUrl = (() => {
    const lines = selectedItems.map(
      ({ dish, qty, lineTotal }) =>
        `• ${qty}x ${dish.name} — ₦${lineTotal.toLocaleString()}`
    );
    const message = [
      "Hello Gina's Kitchen! I'd like to place an order:",
      "",
      ...lines,
      "",
      `Total: ₦${totalAmount.toLocaleString()}`,
    ].join("\n");

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  })();

  return (
    <div className="min-h-screen bg-[#FAF6F0] pb-28 text-[#1C1917]">
      {/* Appetizing Hero Section */}
      <section className="group relative overflow-hidden bg-[#1C1917] text-[#FAF6F0]">
        <img
          src={heroImage}
          alt="Freshly plated Jollof rice with glazed grilled chicken"
          className="absolute inset-0 h-full w-full object-cover opacity-45 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col justify-end px-6 py-24 sm:py-32">
          <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-medium tracking-wide text-[#FAF6F0] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Fresh Today • Ready in ~25 mins
          </span>

          <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
            Hot, smoky plates from Gina&apos;s Kitchen.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
            Cooked fresh in small batches with rich pepper sauces, tender
            grills, and homestyle warmth that hits the spot on first bite.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="rounded-xl bg-[#C84B31] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#b03f27]"
            >
              Browse Today&apos;s Menu
            </a>
            <span className="text-sm text-stone-300">
              Direct WhatsApp ordering • No app download needed
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Menu Grid */}
      <section id="menu" className="mx-auto max-w-6xl px-6 pt-16">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#C84B31] uppercase">
              Made Fresh Daily
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight">
              Today&apos;s Cravings
            </h2>
          </div>
          <p className="text-sm text-stone-600">
            Tap <strong className="text-[#1C1917]">Add to Order</strong> to build
            your meal.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#1C1917] text-[#FAF6F0] shadow-sm"
                    : "border border-stone-300 bg-white text-stone-700 hover:border-[#C84B31] hover:text-[#C84B31]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDishes.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              quantity={quantities[dish.id] ?? 0}
              onAdd={handleAdd}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
            />
          ))}
        </div>
      </section>

      {/* Floating Order Summary Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-5 left-1/2 z-40 flex w-[min(92%,42rem)] -translate-x-1/2 items-center justify-between gap-3 rounded-2xl bg-[#1C1917] px-5 py-3.5 text-[#FAF6F0] shadow-2xl">
          <div>
            <p className="text-xs text-stone-300">
              {totalItems} {totalItems === 1 ? "item" : "items"} selected
            </p>
            <p className="text-base font-bold">
              Total: ₦{totalAmount.toLocaleString()}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuantities({})}
              className="cursor-pointer rounded-xl border border-white/15 px-3.5 py-2 text-xs font-medium text-stone-200 transition hover:bg-white/10"
            >
              Clear
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#C84B31] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#b03f27]"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
