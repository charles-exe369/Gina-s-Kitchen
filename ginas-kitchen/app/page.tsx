import Link from "next/link";
import { RestaurantShowcase } from "@/components/RestaurantShowcase";
import {
  GINAS_KITCHEN_CONFIG,
  RESTAURANTS_BY_SLUG,
} from "@/data/restaurants";

export default function HomePage() {
  const restaurantEntries = Object.entries(RESTAURANTS_BY_SLUG);

  return (
    <>
      {/* Optional Template Preview Bar */}
      <div className="border-b border-stone-800 bg-[#141210] px-4 py-2.5 text-xs text-stone-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span className="font-medium text-stone-300">
            Template Preview Mode — Switch Client Storefront:
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {restaurantEntries.map(([slug, restaurant]) => (
              <Link
                key={slug}
                href={`/r/${slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-medium text-white transition hover:bg-white/20"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: restaurant.theme?.accent ?? "#C84B31" }}
                />
                {restaurant.name} ({restaurant.currency.trim()})
              </Link>
            ))}
          </div>
        </div>
      </div>

      <RestaurantShowcase config={GINAS_KITCHEN_CONFIG} />
    </>
  );
}