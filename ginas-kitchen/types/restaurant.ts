export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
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

export interface RestaurantTheme {
  accent: string;
  accentHover?: string;
  background?: string;
  ink?: string;
}

export interface RestaurantConfig {
  name: string;
  currency: string;
  whatsappNumber: string;
  theme?: RestaurantTheme;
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
