import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RestaurantShowcase } from "@/components/RestaurantShowcase";
import { getRestaurantBySlug, RESTAURANTS_BY_SLUG } from "@/data/restaurants";

interface RestaurantPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: RestaurantPageProps): Promise<Metadata> {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);

  if (!restaurant) {
    return { title: "Restaurant Not Found" };
  }

  return {
    title: `${restaurant.name} — Order Online`,
    description: restaurant.hero.subheadline,
  };
}

export function generateStaticParams() {
  return Object.keys(RESTAURANTS_BY_SLUG).map((slug) => ({ slug }));
}

async function RestaurantContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);

  if (!restaurant) {
    notFound();
  }

  return <RestaurantShowcase config={restaurant} />;
}

export default function DynamicRestaurantPage({
  params,
}: RestaurantPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF6F0] px-6 py-24 text-stone-600">
          Loading restaurant menu...
        </div>
      }
    >
      <RestaurantContent params={params} />
    </Suspense>
  );
}
