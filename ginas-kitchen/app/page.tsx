import { Suspense } from "react";
import Link from "next/link";
import { DiscoveryHub } from "@/components/DiscoveryHub";
import { getAllRestaurantsMap } from "@/lib/restaurants-db";

async function DiscoveryContent() {
  const restaurantsBySlug = await getAllRestaurantsMap();
  const restaurantEntries = Object.entries(restaurantsBySlug);

  return (
    <>
      <div className="border-b border-stone-800 bg-[#141210] px-4 py-2.5 text-xs text-stone-200">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <span className="font-medium text-stone-300">
            Live Kitchens ({restaurantEntries.length}):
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
                  style={{
                    backgroundColor: restaurant.theme?.accent ?? "#C84B31",
                  }}
                />
                {restaurant.name} ({restaurant.currency.trim()})
              </Link>
            ))}

            <Link
              href="/manage"
              className="inline-flex items-center gap-1 rounded-full bg-[#C84B31] px-3.5 py-1 font-semibold text-white transition hover:opacity-90"
            >
              Kitchen Studio →
            </Link>
          </div>
        </div>
      </div>

      <DiscoveryHub restaurantsBySlug={restaurantsBySlug} />
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF6F0] px-6 py-24 text-stone-600">
          Loading kitchens and dishes...
        </div>
      }
    >
      <DiscoveryContent />
    </Suspense>
  );
}
