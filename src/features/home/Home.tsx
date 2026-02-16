import { ProfileCard } from "@/features/profile/ui";
import { Logo } from "@/shared/ui/logo";
import { HashtagButton } from "@/shared/ui/button";
import { SearchInput } from "@/shared/ui/search";

export type HomeStrings = {
  title: string;
  searchPlaceholder: string;
  searchLabel: string;
  searchHelper: string;
  newProfilesTitle: string;
  browseProfilesTitle: string;
  tagLabels: { cute: string; active: string; quiet: string; cheerful: string };
  cardLabels: { badgeNew: string; subtitleNew: string; subtitleBrowse: string };
};

export type HomeProps = { strings: HomeStrings };

/* 테스트용: 가로 스크롤 확인을 위해 개수 많게 */
const NEW_PROFILE_IDS = Array.from({ length: 16 }, (_, i) => i + 1);
/* 무한 스크롤 테스트용 */
const BROWSE_PROFILE_IDS = Array.from({ length: 24 }, (_, i) => i + 1);

export default function Home({ strings }: HomeProps) {
  const { title, searchPlaceholder, searchLabel, searchHelper, newProfilesTitle, browseProfilesTitle, tagLabels, cardLabels } = strings;
  const tags = [
    { id: "cute" as const, label: tagLabels.cute },
    { id: "active" as const, label: tagLabels.active },
    { id: "quiet" as const, label: tagLabels.quiet },
    { id: "cheerful" as const, label: tagLabels.cheerful },
  ];

  return (
    <div className="flex flex-col min-h-full w-full">
      <header className="hidden md:block sticky top-0 z-50 w-full h-[72px] shrink-0 bg-white border-b border-gray2">
        <div className="container h-full flex items-center justify-center">
          <Logo className="h-12" priority />
        </div>
      </header>

      <div className="container py-6">
        <div className="w-full mb-6">
          <SearchInput
            placeholder={searchPlaceholder}
            label={searchLabel}
            helperText={searchHelper}
            id="home-search"
          />
        </div>

        <div
          className="flex flex-wrap gap-3 mb-10"
          role="group"
          aria-label="Profile tags"
        >
          {tags.map((tag) => (
            <HashtagButton
              key={tag.id}
              label={tag.label}
              aria-label={tag.label}
            />
          ))}
        </div>

        <section aria-labelledby="new-profiles-heading" className="mb-10">
          <h2
            id="new-profiles-heading"
            className="font-outfit font-normal text-black text-2xl tracking-tight mb-4"
          >
            {newProfilesTitle}
          </h2>
          <div className="overflow-x-auto overflow-y-hidden flex flex-nowrap gap-5 pb-2 snap-x snap-mandatory">
            {NEW_PROFILE_IDS.map((id) => (
              <div
                key={id}
                className="shrink-0 basis-28 sm:basis-32 snap-start w-28 sm:w-32"
              >
                <ProfileCard
                  id={id}
                  variant="compact"
                  name={`Profile ${id}`}
                  subtitle={cardLabels.subtitleNew}
                  isNew
                  badgeNewLabel={cardLabels.badgeNew}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="browse-profiles-heading">
          <h2
            id="browse-profiles-heading"
            className="font-outfit font-normal text-black text-2xl tracking-tight mb-4"
          >
            {browseProfilesTitle}
          </h2>
          <div
            className="grid gap-6 md:gap-7 grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4"
            role="list"
          >
            {BROWSE_PROFILE_IDS.map((id) => (
              <div key={id} className="w-full min-w-0">
                <ProfileCard
                  id={id}
                  variant="regular"
                  name={`Profile ${id}`}
                  subtitle={cardLabels.subtitleBrowse}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
