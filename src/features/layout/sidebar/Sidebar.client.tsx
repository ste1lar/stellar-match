"use client";

import { usePathname } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { User } from "lucide-react";
import type { SecondaryPanelStrings } from "../SecondaryPanelContent";
import SecondaryPanelContent from "../SecondaryPanelContent";
import { NAV_ITEMS, type NavLabels } from "@/shared/config/navigation";

export type LayoutStrings = {
  guest: string;
  login: string;
  nav: NavLabels;
};

type Props = {
  layoutStrings: LayoutStrings;
  secondaryPanelStrings: SecondaryPanelStrings;
};

export default function Sidebar({
  layoutStrings,
  secondaryPanelStrings,
}: Props) {
  const pathname = usePathname();
  const t = layoutStrings;

  return (
    <aside
      className="hidden md:flex w-layout-sidebar shrink-0 md:h-dvh md:overflow-hidden bg-white border-r border-solid border-gray2 flex-col p-6 gap-6"
      aria-label="Main navigation"
    >
      <div className="flex items-center gap-3">
        <div
          className="size-14 rounded-full bg-gray3 shrink-0 flex items-center justify-center"
          aria-hidden
        >
          <User className="size-7 text-gray1" aria-hidden />
        </div>
        <span className="font-outfit font-normal text-black text-base truncate flex-1">
          {t.guest}
        </span>
        <button
          type="button"
          className="font-outfit font-semibold text-primary text-sm whitespace-nowrap"
          aria-label={t.login}
        >
          {t.login}
        </button>
      </div>
      <div className="h-px bg-gray2 shrink-0" aria-hidden />

      <nav aria-label="Primary navigation" className="flex flex-col gap-2">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`relative flex items-center gap-4 px-3 py-3 rounded-xl transition-colors font-outfit text-base ${
                active
                  ? "text-primary font-semibold before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:h-3/5 before:w-[2px] before:rounded-full before:bg-primary before:left-0"
                  : "text-black font-normal hover:bg-gray3"
              }`}
              aria-current={active ? "page" : undefined}
            >
              <Icon className="size-7 shrink-0" aria-hidden />
              {t.nav[item.key]}
            </Link>
          );
        })}
      </nav>

      <div className="xl:hidden flex flex-col gap-6">
        <div className="h-px bg-gray2 shrink-0" aria-hidden />
        <SecondaryPanelContent {...secondaryPanelStrings} />
      </div>
    </aside>
  );
}
