import { Home, Heart, User, ShoppingBag } from "lucide-react";

export const NAV_ITEMS = [
  { key: "home", href: "/", icon: Home },
  { key: "matching", href: "/matching", icon: Heart },
  { key: "mypage", href: "/mypage", icon: User },
  { key: "shop", href: "/shop", icon: ShoppingBag },
] as const;

export type NavKey = (typeof NAV_ITEMS)[number]["key"];
export type NavLabels = Record<NavKey, string>;
