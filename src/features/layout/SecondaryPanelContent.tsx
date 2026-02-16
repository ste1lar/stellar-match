import { Globe } from "lucide-react";

export type SecondaryPanelStrings = {
  languageLabel: string;
  eventLabel: string;
  newsLabel: string;
  footerText: string;
};

type Props = SecondaryPanelStrings;

export default function SecondaryPanelContent({
  languageLabel,
  eventLabel,
  newsLabel,
  footerText,
}: Props) {
  return (
    <div className="flex flex-1 min-h-0 min-w-0 flex-col gap-6">
      <div className="flex items-center gap-4 text-black shrink-0">
        <Globe className="size-7 shrink-0" aria-hidden />
        <span className="font-outfit font-normal text-base">
          {languageLabel}
        </span>
      </div>
      <div className="h-px bg-gray2 shrink-0" aria-hidden />

      <div className="flex-1 flex flex-col gap-8 min-h-0 min-w-0 overflow-hidden">
        <section aria-labelledby="event-heading">
          <h2
            id="event-heading"
            className="font-outfit font-normal text-black text-2xl tracking-tight mb-4"
          >
            {eventLabel}
          </h2>
          <div className="flex flex-col gap-2">
            <div className="rounded-xl border border-gray2 bg-white p-3">
              <p className="font-outfit font-medium text-black text-sm">
                Spring matching week
              </p>
              <p className="font-outfit font-normal text-gray1 text-xs mt-0.5">
                Mar 1 - Mar 7
              </p>
            </div>
            <div className="rounded-xl border border-gray2 bg-white p-3">
              <p className="font-outfit font-medium text-black text-sm">
                Community meetup
              </p>
              <p className="font-outfit font-normal text-gray1 text-xs mt-0.5">
                Mar 15, 2:00 PM
              </p>
            </div>
          </div>
        </section>
        <section aria-labelledby="news-heading">
          <h2
            id="news-heading"
            className="font-outfit font-normal text-black text-2xl tracking-tight mb-4"
          >
            {newsLabel}
          </h2>
          <div className="flex flex-col gap-2">
            <div className="rounded-xl border border-gray2 bg-white p-3">
              <p className="font-outfit font-medium text-black text-sm">
                New features this month
              </p>
              <p className="font-outfit font-normal text-gray1 text-xs mt-0.5">
                Feb 10, 2025
              </p>
            </div>
            <div className="rounded-xl border border-gray2 bg-white p-3">
              <p className="font-outfit font-medium text-black text-sm">
                Tips for better matches
              </p>
              <p className="font-outfit font-normal text-gray1 text-xs mt-0.5">
                Feb 3, 2025
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="h-px bg-gray2 shrink-0" aria-hidden />
      <footer className="mt-auto font-outfit font-normal text-sm shrink-0">
        {footerText}
      </footer>
    </div>
  );
}
