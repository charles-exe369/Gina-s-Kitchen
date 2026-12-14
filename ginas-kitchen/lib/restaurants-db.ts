import { createClient } from "@/lib/supabase/server";
import type { Dish, RestaurantConfig } from "@/types/restaurant";

export interface RestaurantServices {
  offersPickup: boolean;
  offersDelivery: boolean;
  deliveryFee: number;
  servicesNote?: string;
}

export interface PlatformRestaurant extends RestaurantConfig {
  slug: string;
  services: RestaurantServices;
}

interface RestaurantRow {
  slug: string;
  name: string;
  currency: string;
  whatsapp_number: string;
  theme_accent: string;
  theme_accent_hover: string | null;
  theme_background: string | null;
  theme_ink: string | null;
  hero_badge_text: string;
  hero_headline: string;
  hero_subheadline: string;
  hero_image_url: string;
  hero_image_alt: string;
  menu_eyebrow: string;
  menu_title: string;
  hours: string;
  prep_time_note: string;
  location: string;
  pickup_note: string;
  contact_label: string;
  contact_value: string;
  offers_pickup: boolean;
  offers_delivery: boolean;
  delivery_fee: number | string;
  services_note: string | null;
}

interface DishRow {
  id: string;
  restaurant_slug: string;
  name: string;
  description: string;
  price: number | string;
  category: string;
  tag: string | null;
  image_url: string;
}

function mapRowToConfig(row: RestaurantRow, dishes: Dish[]): PlatformRestaurant {
  return {
    slug: row.slug,
    name: row.name,
    currency: row.currency,
    whatsappNumber: row.whatsapp_number,
    theme: {
      accent: row.theme_accent,
      accentHover: row.theme_accent_hover ?? undefined,
      background: row.theme_background ?? undefined,
      ink: row.theme_ink ?? undefined,
    },
    hero: {
      badgeText: row.hero_badge_text,
      headline: row.hero_headline,
      subheadline: row.hero_subheadline,
      imageUrl: row.hero_image_url,
      imageAlt: row.hero_image_alt,
    },
    menuHeading: {
      eyebrow: row.menu_eyebrow,
      title: row.menu_title,
    },
    kitchenInfo: {
      hours: row.hours,
      prepTimeNote: row.prep_time_note,
      location: row.location,
      pickupNote: row.pickup_note,
      contactLabel: row.contact_label,
      contactValue: row.contact_value,
    },
    services: {
      offersPickup: row.offers_pickup,
      offersDelivery: row.offers_delivery,
      deliveryFee: Number(row.delivery_fee) || 0,
      servicesNote: row.services_note ?? undefined,
    },
    dishes,
  };
}

export async function getAllRestaurantsMap(): Promise<
  Record<string, PlatformRestaurant>
> {
  const supabase = await createClient();

  const [{ data: restaurantRows, error: rError }, { data: dishRows, error: dError }] =
    await Promise.all([
      supabase.from("restaurants").select("*").order("created_at", { ascending: true }),
      supabase
        .from("dishes")
        .select("*")
        .eq("is_available", true)
        .order("sort_order", { ascending: true }),
    ]);

  if (rError) {
    throw new Error(`Failed to load restaurants: ${rError.message}`);
  }
  if (dError) {
    throw new Error(`Failed to load dishes: ${dError.message}`);
  }

  const dishesBySlug = new Map<string, Dish[]>();
  for (const d of (dishRows ?? []) as DishRow[]) {
    const list = dishesBySlug.get(d.restaurant_slug) ?? [];
    list.push({
      id: d.id,
      name: d.name,
      description: d.description,
      price: Number(d.price),
      category: d.category,
      tag: d.tag ?? undefined,
      imageUrl: d.image_url,
    });
    dishesBySlug.set(d.restaurant_slug, list);
  }

  const map: Record<string, PlatformRestaurant> = {};
  for (const r of (restaurantRows ?? []) as RestaurantRow[]) {
    map[r.slug] = mapRowToConfig(r, dishesBySlug.get(r.slug) ?? []);
  }

  return map;
}

export async function getRestaurantBySlugFromDb(
  slug: string
): Promise<PlatformRestaurant | null> {
  const supabase = await createClient();

  const { data: row, error: rError } = await supabase
    .from("restaurants")
    .select("*")
    .eq("slug", slug)
    .single();

  if (rError || !row) {
    return null;
  }

  const { data: dishRows, error: dError } = await supabase
    .from("dishes")
    .select("*")
    .eq("restaurant_slug", slug)
    .eq("is_available", true)
    .order("sort_order", { ascending: true });

  if (dError) {
    throw new Error(`Failed to load dishes for ${slug}: ${dError.message}`);
  }

  const dishes: Dish[] = ((dishRows ?? []) as DishRow[]).map((d) => ({
    id: d.id,
    name: d.name,
    description: d.description,
    price: Number(d.price),
    category: d.category,
    tag: d.tag ?? undefined,
    imageUrl: d.image_url,
  }));

  return mapRowToConfig(row as RestaurantRow, dishes);
}
