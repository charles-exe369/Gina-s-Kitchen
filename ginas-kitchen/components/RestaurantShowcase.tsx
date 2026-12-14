"use client";

import { useState } from "react";
import { Dish, DishCard } from "./DishCard";

export interface KitchenInfo {
  hours: string;
  prepTimeNote: string;
  location: string;
  pickupNote: string;
  contactLabel: string;
  contactValue: string;
}

interface RestaurantShowcaseProps {
  heroImage: string;
  dishes: Dish[];
  whatsappNumber?: string; // digits only, e.g. "22991132401"
  kitchenInfo?: KitchenInfo;
}

const CATEGORIES = ["All", "Rice & Mains", "Grills & Sides", "Drinks"] as const;
type FilterCategory = (typeof CATEGORIES)[number];
type FulfillmentMode = "pickup" | "delivery";

const DEFAULT_KITCHEN_INFO: KitchenInfo = {
  hours: "Mon – Sat: 10:30 AM – 9:00 PM • Sun: 12:00 PM – 8:00 PM",
  prepTimeNote:
    "Hot meals prepared in fresh batches so rice stays smoky and grills stay juicy.",
  location: "Gina's Kitchen Spot, Cotonou Pickup Point",
  pickupNote:
    "Pickup ready in ~25 mins or local delivery arranged upon WhatsApp confirmation.",
  contactLabel: "Direct Kitchen Line",
  contactValue: "+229 91 13 24 01",
};

export function RestaurantShowcase({
  heroImage,
  dishes,
  whatsappNumber = "22991132401",
  kitchenInfo = DEFAULT_KITCHEN_INFO,
}: RestaurantShowcaseProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Checkout / fulfillment states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [fulfillmentMode, setFulfillmentMode] = useState<FulfillmentMode>("pickup");
  const [orderNote, setOrderNote] = useState("");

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

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleDishes = dishes.filter((dish) => {
    const matchesCategory =
      selectedCategory === "All" || dish.category === selectedCategory;

    const matchesSearch =
      normalizedQuery === "" ||
      dish.name.toLowerCase().includes(normalizedQuery) ||
      dish.description.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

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

    const trimmedNote = orderNote.trim();
    const messageLines = [
      "Hello Gina's Kitchen! I'd like to place an order:",
      "",
      ...lines,
      "",
      `Total: ₦${totalAmount.toLocaleString()}`,
      `Order Type: ${fulfillmentMode === "delivery" ? "Delivery" : "Pickup"}`,
    ];

    if (trimmedNote) {
      messageLines.push(
        `${fulfillmentMode === "delivery" ? "Delivery Address / Note" : "Pickup Note"}: ${trimmedNote}`
      );
    }

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;
  })();

  return (
    <div className="min-h-screen bg-[#FAF6F0] pb-32 text-[#1C1917]">
      {/* 1. Appetizing Hero Section */}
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
            <a
              href="#kitchen-info"
              className="rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-medium text-[#FAF6F0] backdrop-blur-sm transition hover:bg-white/20"
            >
              Hours &amp; Location
            </a>
          </div>
        </div>
      </section>

      {/* 2. Interactive Menu Grid */}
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

        {/* Category Filter Pills + Controlled Search Input */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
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

          <div className="relative w-full md:w-72">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jollof, fish, ginger..."
              aria-label="Search menu dishes"
              className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 pr-9 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#C84B31] focus:ring-2 focus:ring-[#C84B31]/20 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md px-1.5 py-0.5 text-xs font-semibold text-stone-500 hover:bg-stone-100 hover:text-[#1C1917]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {visibleDishes.length > 0 ? (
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
        ) : (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 py-12 text-center">
            <p className="text-base font-semibold text-[#1C1917]">
              No dishes match &ldquo;{searchQuery}&rdquo; in {selectedCategory}.
            </p>
            <p className="mt-1 text-sm text-stone-600">
              Try another keyword or reset your filters to see everything on
              today&apos;s menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 cursor-pointer rounded-xl bg-[#1C1917] px-4 py-2 text-sm font-medium text-[#FAF6F0] transition hover:bg-[#C84B31]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 3. Kitchen Info, Hours & Contact Section */}
      <section
        id="kitchen-info"
        aria-labelledby="kitchen-info-heading"
        className="mx-auto max-w-6xl px-6 pt-20"
      >
        <div className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#C84B31] uppercase">
              Kitchen &amp; Service Details
            </p>
            <h2
              id="kitchen-info-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl"
            >
              Freshly prepared, easy to reach.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Every plate is cooked to order or in fresh daily batches. Confirm
              availability or ask about custom portions directly via WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-stone-200/70 bg-[#FAF6F0] p-5">
              <p className="text-xs font-semibold tracking-wider text-[#C84B31] uppercase">
                Opening Hours
              </p>
              <p className="mt-2 text-base font-bold text-[#1C1917]">
                {kitchenInfo.hours}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {kitchenInfo.prepTimeNote}
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200/70 bg-[#FAF6F0] p-5">
              <p className="text-xs font-semibold tracking-wider text-[#C84B31] uppercase">
                Location &amp; Pickup
              </p>
              <p className="mt-2 text-base font-bold text-[#1C1917]">
                {kitchenInfo.location}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {kitchenInfo.pickupNote}
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200/70 bg-[#FAF6F0] p-5">
              <p className="text-xs font-semibold tracking-wider text-[#C84B31] uppercase">
                {kitchenInfo.contactLabel}
              </p>
              <p className="mt-2 text-base font-bold text-[#1C1917]">
                {kitchenInfo.contactValue}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Tap <strong className="text-[#1C1917]">Order on WhatsApp</strong>{" "}
                on any selected order to send your itemized list straight to the
                kitchen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Floating Order Bar + Expandable Checkout Review */}
      {totalItems > 0 && (
        <div className="fixed bottom-5 left-1/2 z-40 w-[min(92%,42rem)] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#1C1917] p-4 text-[#FAF6F0] shadow-2xl">
          {isCheckoutOpen && (
            <div className="mb-4 border-b border-white/15 pb-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold tracking-wide text-[#FDE68A] uppercase">
                  Order Details
                </h3>
                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(false)}
                  className="cursor-pointer text-xs text-stone-300 hover:text-white"
                >
                  Hide ▾
                </button>
              </div>

              <ul className="mb-4 space-y-1.5 text-xs text-stone-200">
                {selectedItems.map(({ dish, qty, lineTotal }) => (
                  <li key={dish.id} className="flex justify-between">
                    <span>
                      {qty}× {dish.name}
                    </span>
                    <span className="font-medium">
                      ₦{lineTotal.toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mb-3 grid grid-cols-2 gap-2 rounded-xl bg-white/10 p-1">
                <button
                  type="button"
                  onClick={() => setFulfillmentMode("pickup")}
                  className={`cursor-pointer rounded-lg py-1.5 text-xs font-semibold transition ${
                    fulfillmentMode === "pickup"
                      ? "bg-[#FAF6F0] text-[#1C1917]"
                      : "text-stone-300 hover:text-white"
                  }`}
                >
                  Pickup
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillmentMode("delivery")}
                  className={`cursor-pointer rounded-lg py-1.5 text-xs font-semibold transition ${
                    fulfillmentMode === "delivery"
                      ? "bg-[#FAF6F0] text-[#1C1917]"
                      : "text-stone-300 hover:text-white"
                  }`}
                >
                  Delivery
                </button>
              </div>

              <input
                type="text"
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder={
                  fulfillmentMode === "delivery"
                    ? "Enter delivery address & landmark (optional)..."
                    : "Add pickup time or spice note (optional)..."
                }
                aria-label="Order address or note"
                className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs text-[#FAF6F0] placeholder:text-stone-400 focus:border-[#C84B31] focus:outline-none"
              />
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-stone-300">
                {totalItems} {totalItems === 1 ? "item" : "items"} •{" "}
                <span className="capitalize">{fulfillmentMode}</span>
              </p>
              <p className="text-base font-bold">
                Total: ₦{totalAmount.toLocaleString()}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsCheckoutOpen((prev) => !prev)}
                className="cursor-pointer rounded-xl border border-white/15 px-3 py-2 text-xs font-medium text-stone-200 transition hover:bg-white/10"
              >
                {isCheckoutOpen ? "Close" : "Add Note / Details"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setQuantities({});
                  setIsCheckoutOpen(false);
                }}
                className="cursor-pointer rounded-xl border border-white/15 px-3 py-2 text-xs font-medium text-stone-300 transition hover:bg-white/10"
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
        </div>
      )}
    </div>
  );
}
