"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  addDishAction,
  toggleDishAvailabilityAction,
  upsertRestaurantAction,
  type ActionResult,
} from "@/app/manage/actions";
import type { PlatformRestaurant } from "@/lib/restaurants-db";

interface RestaurantStudioFormProps {
  restaurants: PlatformRestaurant[];
  dishesBySlug: Record<
    string,
    {
      id: string;
      name: string;
      price: number;
      category: string;
      is_available: boolean;
    }[]
  >;
}

const EMPTY_RESTAURANT = {
  slug: "",
  name: "",
  currency: "₦",
  whatsappNumber: "",
  accent: "#C84B31",
  accentHover: "#b03f27",
  background: "#FAF6F0",
  ink: "#1C1917",
  badgeText: "Fresh Today • Ready in ~25 mins",
  headline: "",
  subheadline: "",
  imageUrl: "",
  imageAlt: "",
  menuEyebrow: "Made Fresh Daily",
  menuTitle: "Today's Menu",
  hours: "Mon – Sat: 10:00 AM – 9:00 PM",
  prepTimeNote: "Prepared fresh to order.",
  location: "",
  pickupNote: "Pickup and local delivery available.",
  contactLabel: "Kitchen WhatsApp",
  contactValue: "",
  offersPickup: true,
  offersDelivery: true,
  deliveryFee: 1000,
  servicesNote: "",
};

export function RestaurantStudioForm({
  restaurants,
  dishesBySlug,
}: RestaurantStudioFormProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    restaurants[0]?.slug ?? "new"
  );
  const [status, setStatus] = useState<ActionResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const active =
    selectedSlug === "new"
      ? null
      : restaurants.find((r) => r.slug === selectedSlug) ?? null;

  const initial = active
    ? {
        slug: active.slug,
        name: active.name,
        currency: active.currency,
        whatsappNumber: active.whatsappNumber,
        accent: active.theme?.accent ?? "#C84B31",
        accentHover: active.theme?.accentHover ?? "#b03f27",
        background: active.theme?.background ?? "#FAF6F0",
        ink: active.theme?.ink ?? "#1C1917",
        badgeText: active.hero.badgeText,
        headline: active.hero.headline,
        subheadline: active.hero.subheadline,
        imageUrl: active.hero.imageUrl,
        imageAlt: active.hero.imageAlt,
        menuEyebrow: active.menuHeading.eyebrow,
        menuTitle: active.menuHeading.title,
        hours: active.kitchenInfo.hours,
        prepTimeNote: active.kitchenInfo.prepTimeNote,
        location: active.kitchenInfo.location,
        pickupNote: active.kitchenInfo.pickupNote,
        contactLabel: active.kitchenInfo.contactLabel,
        contactValue: active.kitchenInfo.contactValue,
        offersPickup: active.services.offersPickup,
        offersDelivery: active.services.offersDelivery,
        deliveryFee: active.services.deliveryFee,
        servicesNote: active.services.servicesNote ?? "",
      }
    : EMPTY_RESTAURANT;

  const activeDishes = active ? dishesBySlug[active.slug] ?? [] : [];

  function handleRestaurantSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await upsertRestaurantAction(formData);
      setStatus(res);
      if (res.ok) {
        const nextSlug = String(formData.get("slug") ?? "").trim().toLowerCase();
        if (nextSlug) setSelectedSlug(nextSlug);
      }
    });
  }

  function handleDishSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      const res = await addDishAction(formData);
      setStatus(res);
      if (res.ok) {
        form.reset();
      }
    });
  }

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-widest text-[#C84B31] uppercase">
            Kitchen Self-Service Studio
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#1C1917]">
            Manage Restaurant Profile, Services &amp; Menu
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            ← Discovery Hub
          </Link>
          {active && (
            <Link
              href={`/r/${active.slug}`}
              className="rounded-xl bg-[#1C1917] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              View Storefront →
            </Link>
          )}
        </div>
      </div>

      {status && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
            status.ok
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-red-300 bg-red-50 text-red-900"
          }`}
        >
          {status.message}
        </div>
      )}

      {/* Restaurant Selector */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-stone-200 bg-white p-4">
        <span className="mr-2 text-xs font-semibold tracking-wide text-stone-500 uppercase">
          Select Kitchen:
        </span>
        {restaurants.map((r) => (
          <button
            key={r.slug}
            type="button"
            onClick={() => {
              setSelectedSlug(r.slug);
              setStatus(null);
            }}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedSlug === r.slug
                ? "bg-[#1C1917] text-white"
                : "bg-stone-100 text-stone-700 hover:bg-stone-200"
            }`}
          >
            {r.name}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setSelectedSlug("new");
            setStatus(null);
          }}
          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            selectedSlug === "new"
              ? "bg-[#C84B31] text-white"
              : "border border-dashed border-stone-400 text-stone-700 hover:bg-stone-50"
          }`}
        >
          + New Restaurant
        </button>
      </div>

      {/* 1. Restaurant Profile & Services Form */}
      <form
        key={selectedSlug}
        onSubmit={handleRestaurantSubmit}
        className="space-y-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-xs"
      >
        <h2 className="text-xl font-bold text-[#1C1917]">
          {active ? `Edit ${active.name}` : "Publish a New Restaurant"}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block text-xs font-semibold text-stone-700">
            Restaurant Name *
            <input
              name="name"
              defaultValue={initial.name}
              required
              placeholder="e.g., Lagos & Cotonou Bites"
              className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
            />
          </label>

          <label className="block text-xs font-semibold text-stone-700">
            URL Slug (/r/slug) *
            <input
              name="slug"
              defaultValue={initial.slug}
              required
              placeholder="e.g., lagos-cotonou-bites"
              className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
            />
          </label>

          <label className="block text-xs font-semibold text-stone-700">
            Currency Symbol
            <select
              name="currency"
              defaultValue={initial.currency}
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
            >
              <option value="₦">₦ (NGN)</option>
              <option value="CFA ">CFA (XOF)</option>
              <option value="$">$ (USD)</option>
            </select>
          </label>

          <label className="block text-xs font-semibold text-stone-700">
            WhatsApp Order Number *
            <input
              name="whatsapp_number"
              defaultValue={initial.whatsappNumber}
              required
              placeholder="22991132401"
              className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
            />
          </label>
        </div>

        {/* Services & Fulfillment */}
        <div className="space-y-4 border-t border-stone-100 pt-5">
          <h3 className="text-sm font-bold text-[#1C1917]">
            Kitchen Hours, Location &amp; Services
          </h3>

          <div className="flex flex-wrap gap-6">
            <label className="inline-flex items-center gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                name="offers_pickup"
                defaultChecked={initial.offersPickup}
                className="h-4 w-4 rounded border-stone-300"
              />
              Offers Pickup
            </label>

            <label className="inline-flex items-center gap-2 text-sm text-stone-700">
              <input
                type="checkbox"
                name="offers_delivery"
                defaultChecked={initial.offersDelivery}
                className="h-4 w-4 rounded border-stone-300"
              />
              Offers Delivery
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-stone-700">
              Opening Hours *
              <input
                name="hours"
                defaultValue={initial.hours}
                required
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Location / Pickup Point *
              <input
                name="location"
                defaultValue={initial.location}
                required
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Standard Delivery Fee
              <input
                type="number"
                name="delivery_fee"
                defaultValue={initial.deliveryFee}
                min={0}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Services &amp; Special Offerings Note
              <input
                name="services_note"
                defaultValue={initial.servicesNote}
                placeholder="e.g., Event platters, rider dispatch, custom spice"
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Prep Time Note
              <input
                name="prep_time_note"
                defaultValue={initial.prepTimeNote}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Pickup &amp; Ordering Note
              <input
                name="pickup_note"
                defaultValue={initial.pickupNote}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>
          </div>
        </div>

        {/* Storefront Hero & Theme */}
        <div className="space-y-4 border-t border-stone-100 pt-5">
          <h3 className="text-sm font-bold text-[#1C1917]">
            Storefront Hero &amp; Brand Colors
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-stone-700">
              Hero Badge
              <input
                name="hero_badge_text"
                defaultValue={initial.badgeText}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Brand Accent Color (Hex)
              <input
                name="theme_accent"
                defaultValue={initial.accent}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700 sm:col-span-2">
              Hero Headline *
              <input
                name="hero_headline"
                defaultValue={initial.headline}
                required
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700 sm:col-span-2">
              Hero Subheadline *
              <textarea
                name="hero_subheadline"
                defaultValue={initial.subheadline}
                required
                rows={2}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Hero Image URL *
              <input
                name="hero_image_url"
                defaultValue={initial.imageUrl}
                required
                placeholder="https://images.unsplash.com/..."
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Hero Image Alt Text
              <input
                name="hero_image_alt"
                defaultValue={initial.imageAlt}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Menu Eyebrow
              <input
                name="menu_eyebrow"
                defaultValue={initial.menuEyebrow}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Menu Heading Title
              <input
                name="menu_title"
                defaultValue={initial.menuTitle}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>
          </div>

          <input type="hidden" name="theme_accent_hover" value={initial.accentHover} />
          <input type="hidden" name="theme_background" value={initial.background} />
          <input type="hidden" name="theme_ink" value={initial.ink} />
          <input type="hidden" name="contact_label" value={initial.contactLabel} />
          <input type="hidden" name="contact_value" value={initial.contactValue || initial.whatsappNumber} />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="cursor-pointer rounded-xl bg-[#1C1917] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Save Restaurant Profile & Services"}
        </button>
      </form>

      {/* 2. Add a Dish Form */}
      {restaurants.length > 0 && (
        <form
          onSubmit={handleDishSubmit}
          className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-xs"
        >
          <h2 className="text-xl font-bold text-[#1C1917]">Add or Update a Dish</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-stone-700">
              Restaurant *
              <select
                name="restaurant_slug"
                defaultValue={active?.slug ?? restaurants[0].slug}
                className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              >
                {restaurants.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {r.name} ({r.slug})
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Dish Name *
              <input
                name="name"
                required
                placeholder="e.g., Jollof Rice & Grilled Chicken"
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Price *
              <input
                type="number"
                name="price"
                required
                min={1}
                placeholder="4500"
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Category *
              <input
                name="category"
                required
                placeholder="e.g., Rice & Mains, Grills, Drinks"
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Badge Tag (Optional)
              <input
                name="tag"
                placeholder="e.g., Most Ordered, Chef's Pick"
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700">
              Image URL *
              <input
                name="image_url"
                required
                placeholder="https://images.unsplash.com/..."
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>

            <label className="block text-xs font-semibold text-stone-700 sm:col-span-2">
              Description *
              <textarea
                name="description"
                required
                rows={2}
                placeholder="Short appetizing description of ingredients and flavor..."
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-normal text-[#1C1917]"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="cursor-pointer rounded-xl bg-[#C84B31] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {isPending ? "Adding Dish..." : "Add Dish to Menu"}
          </button>
        </form>
      )}

      {/* 3. Existing Dishes Availability */}
      {active && activeDishes.length > 0 && (
        <div className="space-y-3 rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-[#1C1917]">
            {active.name} Menu Availability
          </h2>
          <div className="divide-y divide-stone-100">
            {activeDishes.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between gap-4 py-3 text-sm"
              >
                <div>
                  <span className="font-semibold text-[#1C1917]">{d.name}</span>
                  <span className="ml-2 text-xs text-stone-500">
                    {d.category} • {active.currency}
                    {d.price.toLocaleString()}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() =>
                    startTransition(async () => {
                      const res = await toggleDishAvailabilityAction(
                        d.id,
                        active.slug,
                        !d.is_available
                      );
                      setStatus(res);
                    })
                  }
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                    d.is_available
                      ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                      : "bg-stone-200 text-stone-700 hover:bg-stone-300"
                  }`}
                >
                  {d.is_available ? "Available" : "Hidden / Sold Out"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
