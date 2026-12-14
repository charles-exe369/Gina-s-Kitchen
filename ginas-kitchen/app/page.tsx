import { Dish } from "@/components/DishCard";
import { RestaurantShowcase } from "@/components/RestaurantShowcase";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=80";

const SAMPLE_DISHES: Dish[] = [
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
];

export default function HomePage() {
  return <RestaurantShowcase heroImage={HERO_IMAGE} dishes={SAMPLE_DISHES} />;
}
