"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface ActionResult {
  ok: boolean;
  message: string;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function upsertRestaurantAction(
  formData: FormData
): Promise<ActionResult> {
  const rawSlug = String(formData.get("slug") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const slug = slugify(rawSlug || name);

  if (!slug || !name) {
    return { ok: false, message: "Restaurant name and slug are required." };
  }

  const currency = String(formData.get("currency") ?? "₦");
  const whatsappNumber = String(formData.get("whatsapp_number") ?? "").trim();
  const themeAccent = String(formData.get("theme_accent") ?? "#C84B31").trim();
  const themeAccentHover = String(
    formData.get("theme_accent_hover") ?? "#b03f27"
  ).trim();
  const themeBackground = String(
    formData.get("theme_background") ?? "#FAF6F0"
  ).trim();
  const themeInk = String(formData.get("theme_ink") ?? "#1C1917").trim();

  const heroBadgeText = String(
    formData.get("hero_badge_text") ?? "Fresh Today"
  ).trim();
  const heroHeadline = String(formData.get("hero_headline") ?? "").trim();
  const heroSubheadline = String(formData.get("hero_subheadline") ?? "").trim();
  const heroImageUrl = String(formData.get("hero_image_url") ?? "").trim();
  const heroImageAlt = String(
    formData.get("hero_image_alt") ?? `${name} featured dish`
  ).trim();

  const menuEyebrow = String(formData.get("menu_eyebrow") ?? "Menu").trim();
  const menuTitle = String(formData.get("menu_title") ?? "Today's Dishes").trim();

  const hours = String(formData.get("hours") ?? "").trim();
  const prepTimeNote = String(formData.get("prep_time_note") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const pickupNote = String(formData.get("pickup_note") ?? "").trim();
  const contactLabel = String(
    formData.get("contact_label") ?? "Kitchen WhatsApp"
  ).trim();
  const contactValue = String(
    formData.get("contact_value") ?? whatsappNumber
  ).trim();

  const offersPickup = formData.get("offers_pickup") === "on";
  const offersDelivery = formData.get("offers_delivery") === "on";
  const deliveryFee = Number(formData.get("delivery_fee") ?? 0) || 0;
  const servicesNote =
    String(formData.get("services_note") ?? "").trim() || null;

  if (!heroHeadline || !heroSubheadline || !heroImageUrl || !hours || !location) {
    return {
      ok: false,
      message:
        "Please fill in hero headline, subheadline, image URL, hours, and location.",
    };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("restaurants").upsert(
    {
      slug,
      name,
      currency,
      whatsapp_number: whatsappNumber,
      theme_accent: themeAccent,
      theme_accent_hover: themeAccentHover || null,
      theme_background: themeBackground || null,
      theme_ink: themeInk || null,
      hero_badge_text: heroBadgeText,
      hero_headline: heroHeadline,
      hero_subheadline: heroSubheadline,
      hero_image_url: heroImageUrl,
      hero_image_alt: heroImageAlt,
      menu_eyebrow: menuEyebrow,
      menu_title: menuTitle,
      hours,
      prep_time_note: prepTimeNote,
      location,
      pickup_note: pickupNote,
      contact_label: contactLabel,
      contact_value: contactValue,
      offers_pickup: offersPickup,
      offers_delivery: offersDelivery,
      delivery_fee: deliveryFee,
      services_note: servicesNote,
    },
    { onConflict: "slug" }
  );

  if (error) {
    return { ok: false, message: `Could not save restaurant: ${error.message}` };
  }

  revalidatePath("/");
  revalidatePath(`/r/${slug}`);
  revalidatePath("/manage");

  return {
    ok: true,
    message: `Saved "${name}" (/r/${slug}). Changes are now live.`,
  };
}

export async function addDishAction(formData: FormData): Promise<ActionResult> {
  const restaurantSlug = slugify(String(formData.get("restaurant_slug") ?? ""));
  const dishName = String(formData.get("name") ?? "").trim();
  const customId = String(formData.get("id") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price"));
  const category = String(formData.get("category") ?? "").trim();
  const tag = String(formData.get("tag") ?? "").trim() || null;
  const imageUrl = String(formData.get("image_url") ?? "").trim();
  const sortOrder = Number(formData.get("sort_order") ?? 0) || 0;

  if (!restaurantSlug || !dishName || !description || !category || !imageUrl) {
    return {
      ok: false,
      message: "Restaurant, dish name, description, category, and image URL are required.",
    };
  }

  if (Number.isNaN(price) || price <= 0) {
    return { ok: false, message: "Enter a valid dish price greater than 0." };
  }

  const dishId = slugify(customId || `${restaurantSlug}-${dishName}`);
  const supabase = await createClient();

  const { error } = await supabase.from("dishes").upsert(
    {
      id: dishId,
      restaurant_slug: restaurantSlug,
      name: dishName,
      description,
      price,
      category,
      tag,
      image_url: imageUrl,
      is_available: true,
      sort_order: sortOrder,
    },
    { onConflict: "id" }
  );

  if (error) {
    return { ok: false, message: `Could not save dish: ${error.message}` };
  }

  revalidatePath("/");
  revalidatePath(`/r/${restaurantSlug}`);
  revalidatePath("/manage");

  return {
    ok: true,
    message: `Added "${dishName}" to ${restaurantSlug}.`,
  };
}

export async function toggleDishAvailabilityAction(
  dishId: string,
  restaurantSlug: string,
  nextAvailable: boolean
): Promise<ActionResult> {
  const supabase = await createClient();

  const { error } = await supabase
    .from("dishes")
    .update({ is_available: nextAvailable })
    .eq("id", dishId);

  if (error) {
    return { ok: false, message: `Failed to update dish: ${error.message}` };
  }

  revalidatePath("/");
  revalidatePath(`/r/${restaurantSlug}`);
  revalidatePath("/manage");

  return {
    ok: true,
    message: `Dish marked as ${nextAvailable ? "Available" : "Sold Out / Hidden"}.`,
  };
}
