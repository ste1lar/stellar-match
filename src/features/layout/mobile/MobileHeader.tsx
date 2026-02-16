import { Menu } from "lucide-react";
import { Logo } from "@/shared/ui/logo";

type Props = {
  title: string;
};

export default function MobileHeader({ title }: Props) {
  return (
    <header className="md:hidden fixed top-0 left-0 right-0 h-[56px] shrink-0 flex items-center justify-between px-4 bg-white border-b border-gray2 z-10">
      <button
        type="button"
        className="size-10 flex items-center justify-center text-black shrink-0"
        aria-label="Open menu"
      >
        <Menu className="size-6" />
      </button>
      <h1 className="absolute left-0 right-0 top-0 bottom-0 flex items-center justify-center pointer-events-none">
        <Logo className="h-8" alt={title} />
      </h1>
      <div className="size-10 shrink-0" aria-hidden />
    </header>
  );
}
