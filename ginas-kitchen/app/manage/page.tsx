import { Suspense } from "react";
import { RestaurantStudioForm } from "@/components/RestaurantStudioForm";
import { getAllRestaurantsMap } from "@/lib/restaurants-db";
import { createClient } from "@/lib/supabase/server";

async function StudioContent() {
  const restaurantsMap = await getAllRestaurantsMap();
  const restaurants = Object.values(restaurantsMap);

  const supabase = await createClient();
  const { data: allDishes } = await supabase
    .from("dishes")
    .select("id, restaurant_slug, name, price, category, is_available")
    .order("sort_order", { ascending: true });

  const dishesBySlug: Record<
    string,
    {
      id: string;
      name: string;
      price: number;
      category: string;
      is_available: boolean;
    }[]
  > = {};

  for (const d of allDishes ?? []) {
    const list = dishesBySlug[d.restaurant_slug] ?? [];
    list.push({
      id: d.id,
      name: d.name,
      price: Number(d.price),
      category: d.category,
      is_available: Boolean(d.is_available),
    });
    dishesBySlug[d.restaurant_slug] = list;
  }

  return (
    <div className="min-h-screen bg-[#FAF6F0]">
      <RestaurantStudioForm
        restaurants={restaurants}
        dishesBySlug={dishesBySlug}
      />
    </div>
  );
}

export default function ManagePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF6F0] px-6 py-24 text-stone-600">
          Loading kitchen studio...
        </div>
      }
    >
      <StudioContent />
    </Suspense>
  );
}
