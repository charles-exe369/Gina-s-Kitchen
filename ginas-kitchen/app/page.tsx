import { RestaurantShowcase } from "@/components/RestaurantShowcase";
import { RestaurantConfig } from "@/types/restaurant";

const GINAS_KITCHEN_CONFIG: RestaurantConfig = {
  name: "Gina's Kitchen",
  currency: "₦",
  whatsappNumber: "22991132401",
  hero: {
    badgeText: "Fresh Today • Ready in ~25 mins",
    headline: "Hot, smoky plates from Gina's Kitchen.",
    subheadline:
      "Cooked fresh in small batches with rich pepper sauces, tender grills, and homestyle warmth that hits the spot on first bite.",
    imageUrl:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Fresly plated Jollof rice with glazed grilled chicken",
  },
  menuHeading: {
    eyebrow: "Made Fresh Daily",
    title: "Today's Cravings",
  },
  kitchenInfo: {
    hours: "Mon – Sat: 10:30 AM – 9:00 PM • Sun: 12:00 PM – 8:00 PM",
    prepTimeNote:
      "Hot meals prepared in fresh batches so rice stays smoky and grills stay juicy.",
    location: "Gina's Kitchen Spot, Cotonou Pickup Point",
    pickupNote:
      "Pickup ready in ~25 mins or local delivery arranged upon WhatsApp confirmation.",
    contactLabel: "Direct Kitchen Line",
    contactValue: "+229 91 13 24 01",
  },
  dishes: [
    {
      id: "jollof-grill",
      name: "Smoky Jollof & Glazed Chicken",
      description:
        "Fire-kissed tomato rice paired with juicy pepper-glazed chicken and crisp side.",
      price: 4500,
      category: "Rice & Mains",
      tag: "Most Ordered",
      imageUrl:
        "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "grilled-fish-plantain",
      name: "Char-Grilled Fish & Sweet Plantain",
      description:
        "Savory grilled fish served with golden sweet plantains and spicy pepper sauce.",
      price: 6000,
      category: "Grills & Sides",
      tag: "Chef's Pick",
      imageUrl:
        "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "chilled-hibiscus-cooler",
      name: "Spiced Ginger & Hibiscus Cooler",
      description:
        "Chilled tart hibiscus infusion steeped with fresh ginger root, pineapple notes, and citrus.",
      price: 1500,
      category: "Drinks",
      tag: "Refreshing",
      imageUrl:
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    },
  ],
};

export default function HomePage() {
  return <RestaurantShowcase config={GINAS_KITCHEN_CONFIG} />;
}