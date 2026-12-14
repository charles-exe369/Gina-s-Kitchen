import type { RestaurantConfig } from "../types/restaurant";

export const GINAS_KITCHEN_CONFIG: RestaurantConfig = {
  name: "Gina's Kitchen",
  currency: "₦",
  whatsappNumber: "22991132401",
  theme: {
    accent: "#C84B31",
    accentHover: "#b03f27",
    background: "#FAF6F0",
    ink: "#1C1917",
  },
  hero: {
    badgeText: "Fresh Today • Ready in ~25 mins",
    headline: "Hot, smoky plates from Gina's Kitchen.",
    subheadline:
      "Cooked fresh in small batches with rich pepper sauces, tender grills, and homestyle warmth that hits the spot on first bite.",
    imageUrl:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Freshly plated Jollof rice with glazed grilled chicken",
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

export const COTONOU_EMBER_GRILL_CONFIG: RestaurantConfig = {
  name: "Cotonou Ember & Grill",
  currency: "CFA ",
  whatsappNumber: "22991132401",
  theme: {
    accent: "#1E5631",
    accentHover: "#153E23",
    background: "#F6F8F5",
    ink: "#142118",
  },
  hero: {
    badgeText: "Wood-Fired Tonight • Ready in ~30 mins",
    headline: "Charcoal-kissed cuts & late-evening grills in Cotonou.",
    subheadline:
      "Marinated over open embers with herb-garlic butter, smoky suya-style spice, and cold house refreshers.",
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Char-grilled meat and sides plated warm from the grill",
  },
  menuHeading: {
    eyebrow: "Open Flame Kitchen",
    title: "Evening Grill Selection",
  },
  kitchenInfo: {
    hours: "Tue – Sun: 1:00 PM – 11:00 PM • Mon: Closed for prep",
    prepTimeNote:
      "Meats are rested and carved fresh off the charcoal grill for every order.",
    location: "Haie Vive Grill Deck, Cotonou",
    pickupNote:
      "Express grill-side pickup or dispatch riders across Cotonou zones.",
    contactLabel: "Grill Desk WhatsApp",
    contactValue: "+229 91 13 24 01",
  },
  dishes: [
    {
      id: "ember-beef-skewers",
      name: "Herb & Pepper Ember Skewers",
      description:
        "Tender beef cuts glazed with roasted chili, garlic herb oil, and charred onions.",
      price: 4500,
      category: "Charcoal Grills",
      tag: "House Favorite",
      imageUrl:
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "smoky-garlic-fries",
      name: "Crispy Rosemary & Garlic Fries",
      description:
        "Double-fried golden potatoes tossed in roasted garlic, sea salt, and fresh herbs.",
      price: 2000,
      category: "Sides & Bowls",
      imageUrl:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "citrus-mint-spritzer",
      name: "Lime, Pineapple & Mint Refresher",
      description:
        "Crisp cold-pressed pineapple and fresh lime shaken with garden mint over ice.",
      price: 1500,
      category: "Cold Refreshers",
      tag: "Chilled",
      imageUrl:
        "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    },
  ],
};

export const RESTAURANTS_BY_SLUG: Record<string, RestaurantConfig> = {
  "ginas-kitchen": GINAS_KITCHEN_CONFIG,
  "cotonou-ember-grill": COTONOU_EMBER_GRILL_CONFIG,
};

export function getRestaurantBySlug(slug: string): RestaurantConfig | undefined {
  return RESTAURANTS_BY_SLUG[slug];
}
