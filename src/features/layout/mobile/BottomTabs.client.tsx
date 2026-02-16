"use client";

import { usePathname } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { NAV_ITEMS, type NavLabels } from "@/shared/config/navigation";

type Props = {
  navLabels: NavLabels;
};

export default function BottomTabs({ navLabels }: Props) {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray2 flex items-stretch z-10 pb-safe"
      aria-label="Bottom navigation"
    >
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.key}
            href={item.href}
            className={`flex-1 flex flex-col items-center justify-center gap-0.5 text-xs font-outfit transition-colors ${
              active ? "text-primary font-semibold" : "text-black"
            }`}
            aria-current={active ? "page" : undefined}
          >
            <Icon
              className={`size-6 shrink-0 ${active ? "stroke-[2.5]" : ""}`}
              aria-hidden
            />
            <span className="truncate w-full text-center px-1">
              {navLabels[item.key]}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
