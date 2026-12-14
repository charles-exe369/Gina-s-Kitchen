export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string; // Open string so any restaurant can define its own menu tabs
  tag?: string;
  imageUrl: string;
}

export interface KitchenInfo {
  hours: string;
  prepTimeNote: string;
  location: string;
  pickupNote: string;
  contactLabel: string;
  contactValue: string;
}

export interface RestaurantConfig {
  name: string;
  currency: string;
  whatsappNumber: string; // digits only, e.g., "22991132401"
  hero: {
    badgeText: string;
    headline: string;
    subheadline: string;
    imageUrl: string;
    imageAlt: string;
  };
  menuHeading: {
    eyebrow: string;
    title: string;
  };
  kitchenInfo: KitchenInfo;
  dishes: Dish[];
}