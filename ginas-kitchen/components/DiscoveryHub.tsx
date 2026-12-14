"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Dish, RestaurantConfig } from "@/types/restaurant";

interface DiscoveryHubProps {
  restaurantsBySlug: Record<string, RestaurantConfig>;
}

interface CatalogDish extends Dish {
  slug: string;
  restaurantName: string;
  currency: string;
  accentColor: string;
  location: string;
  hours: string;
}

export function DiscoveryHub({ restaurantsBySlug }: DiscoveryHubProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSlug, setSelectedSlug] = useState<string>("all");

  const restaurantEntries = useMemo(
    () => Object.entries(restaurantsBySlug),
    [restaurantsBySlug]
  );

  const catalogDishes = useMemo<CatalogDish[]>(() => {
    return restaurantEntries.flatMap(([slug, restaurant]) =>
      restaurant.dishes.map((dish) => ({
        ...dish,
        slug,
        restaurantName: restaurant.name,
        currency: restaurant.currency,
        accentColor: restaurant.theme?.accent ?? "#C84B31",
        location: restaurant.kitchenInfo.location,
        hours: restaurant.kitchenInfo.hours,
      }))
    );
  }, [restaurantEntries]);

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const item of catalogDishes) {
      unique.add(item.category);
    }
    return ["All", ...Array.from(unique)];
  }, [catalogDishes]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDishes = useMemo(() => {
    return catalogDishes.filter((dish) => {
      const matchesRestaurant =
        selectedSlug === "all" || dish.slug === selectedSlug;
      const matchesCategory =
        selectedCategory === "All" || dish.category === selectedCategory;
      const matchesSearch =
        normalizedQuery === "" ||
        dish.name.toLowerCase().includes(normalizedQuery) ||
        dish.description.toLowerCase().includes(normalizedQuery) ||
        dish.category.toLowerCase().includes(normalizedQuery) ||
        dish.restaurantName.toLowerCase().includes(normalizedQuery);

      return matchesRestaurant && matchesCategory && matchesSearch;
    });
  }, [catalogDishes, selectedSlug, selectedCategory, normalizedQuery]);

  const hasActiveFilters =
    normalizedQuery !== "" || selectedCategory !== "All" || selectedSlug !== "all";

  return (
    <div className="min-h-screen bg-[#FAF6F0] pb-24 text-[#1C1917]">
      {/* Discovery Hero + Search */}
      <section className="border-b border-stone-200/80 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
          <p className="text-xs font-semibold tracking-widest text-[#C84B31] uppercase">
            Multi-Kitchen Food Discovery
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Find what you&apos;re craving across local kitchens.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-600">
            Browse independent restaurants, compare dishes and hours, and jump
            straight into a kitchen&apos;s storefront to place your order.
          </p>

          {/* Search Bar */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by dish, grill, drink, or restaurant name..."
                aria-label="Search dishes and restaurants"
                className="w-full rounded-2xl border border-stone-300 bg-[#FAF6F0] px-4 py-3.5 pr-10 text-sm text-[#1C1917] placeholder:text-stone-400 transition focus:border-[#C84B31] focus:bg-white focus:ring-2 focus:ring-[#C84B31]/20 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-lg px-2 py-1 text-xs font-semibold text-stone-500 hover:bg-stone-200/70 hover:text-[#1C1917]"
                >
                  ✕
                </button>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setSelectedSlug("all");
                }}
                className="cursor-pointer rounded-2xl border border-stone-300 bg-white px-4 py-3.5 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-50"
              >
                Reset All Filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 1. Restaurants Directory */}
      <section className="mx-auto max-w-6xl px-6 pt-12">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#C84B31] uppercase">
              Participating Kitchens
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Explore Restaurants
            </h2>
          </div>
          <span className="text-sm text-stone-500 tabular-nums">
            {restaurantEntries.length}{" "}
            {restaurantEntries.length === 1 ? "restaurant" : "restaurants"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {restaurantEntries.map(([slug, restaurant]) => {
            const accent = restaurant.theme?.accent ?? "#C84B31";
            const isSelected = selectedSlug === slug;

            return (
              <article
                key={slug}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm transition-all duration-200 ${
                  isSelected
                    ? "border-[#1C1917] ring-2 ring-[#1C1917]/15"
                    : "border-stone-200/90 hover:-translate-y-0.5 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-stone-600 uppercase">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: accent }}
                      />
                      {restaurant.currency.trim()} Menu • {restaurant.dishes.length}{" "}
                      dishes
                    </span>
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                      {restaurant.kitchenInfo.location}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-[#1C1917]">
                    {restaurant.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-stone-600">
                    {restaurant.hero.subheadline}
                  </p>
                  <p className="mt-3 text-xs text-stone-500">
                    {restaurant.kitchenInfo.hours}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-stone-100 pt-4">
                  <Link
                    href={`/r/${slug}`}
                    style={{ backgroundColor: accent }}
                    className="rounded-xl px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
                  >
                    Open Kitchen Menu →
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSlug((prev) => (prev === slug ? "all" : slug))
                    }
                    className="cursor-pointer rounded-xl border border-stone-300 px-3.5 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-50"
                  >
                    {isSelected ? "Showing Dishes Below" : "Filter Dishes Here"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Cross-Restaurant Dish Discovery */}
      <section className="mx-auto max-w-6xl px-6 pt-14">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#C84B31] uppercase">
              All Menus Combined
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Discover Dishes
            </h2>
          </div>
          <p className="text-sm text-stone-500 tabular-nums">
            Showing {filteredDishes.length}{" "}
            {filteredDishes.length === 1 ? "dish" : "dishes"}
          </p>
        </div>

        {/* Restaurant + Category Filter Controls */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition active:scale-95 ${
                    active
                      ? "bg-[#1C1917] text-white"
                      : "border border-stone-300 bg-white text-stone-700 hover:border-[#1C1917]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Restaurant Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-stone-500">Kitchen:</span>
            <button
              type="button"
              onClick={() => setSelectedSlug("all")}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                selectedSlug === "all"
                  ? "bg-[#C84B31] text-white"
                  : "border border-stone-300 bg-white text-stone-700 hover:border-[#C84B31]"
              }`}
            >
              All Kitchens
            </button>
            {restaurantEntries.map(([slug, restaurant]) => {
              const active = selectedSlug === slug;
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => setSelectedSlug(slug)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-[#C84B31] text-white"
                      : "border border-stone-300 bg-white text-stone-700 hover:border-[#C84B31]"
                  }`}
                >
                  {restaurant.name}
                </button>
              );
            })}
          </div>
        </div>

        {filteredDishes.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish) => (
              <article
                key={`${dish.slug}-${dish.id}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <img
                      src={dish.imageUrl}
                      alt={dish.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {dish.tag && (
                      <span className="absolute top-3 left-3 rounded-full bg-[#1C1917]/85 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                        {dish.tag}
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold tracking-wider text-stone-500 uppercase">
                        {dish.category}
                      </span>
                      <Link
                        href={`/r/${dish.slug}`}
                        className="inline-flex items-center gap-1.5 font-semibold hover:underline"
                        style={{ color: dish.accentColor }}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: dish.accentColor }}
                        />
                        {dish.restaurantName}
                      </Link>
                    </div>

                    <div className="mt-2 flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold text-[#1C1917]">
                        {dish.name}
                      </h3>
                      <span className="shrink-0 font-bold text-[#1C1917] tabular-nums">
                        {dish.currency}
                        {dish.price.toLocaleString()}
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
                      {dish.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-stone-100 px-5 py-3.5">
                  <Link
                    href={`/r/${dish.slug}#menu`}
                    className="block w-full rounded-xl bg-[#1C1917] px-4 py-2.5 text-center text-sm font-medium text-white transition hover:opacity-90"
                  >
                    Order from {dish.restaurantName}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
            <p className="text-base font-semibold text-[#1C1917]">
              No matching dishes found.
            </p>
            <p className="mt-1 text-sm text-stone-600">
              Try clearing your search or switching back to All Kitchens.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedSlug("all");
              }}
              className="mt-4 cursor-pointer rounded-xl bg-[#1C1917] px-4 py-2 text-sm font-medium text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
