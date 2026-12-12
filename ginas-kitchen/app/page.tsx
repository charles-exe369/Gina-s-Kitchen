import { Dish } from "@/components/DishCard";
import { RestaurantShowcase } from "@/components/RestaurantShowcase";

const HERO_IMAGE =
  "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRWqoOie418h1x9c3awpeUZswTP_hYobI9fsxVUmpSvtRFhj7figUFzEG8K0AAQTWovWABx1NruwZvAmR8";

const SAMPLE_DISHES: Dish[] = [
  {
    id: "jollof-grill",
    name: "Smoky Jollof & Glazed Chicken",
    description:
      "Fire-kissed tomato rice paired with juicy pepper-glazed chicken and crisp salad.",
    price: 4500,
    tag: "Most Ordered",
    imageUrl: HERO_IMAGE,
  },
];

export default function HomePage() {
  return <RestaurantShowcase heroImage={HERO_IMAGE} dishes={SAMPLE_DISHES} />;
}