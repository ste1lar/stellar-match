import { getTranslations } from "next-intl/server";
import Home from "@/features/home";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Page({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  const homeStrings = {
    title: t("title"),
    searchPlaceholder: t("searchPlaceholder"),
    searchLabel: t("searchLabel"),
    searchHelper: t("search.helper"),
    newProfilesTitle: t("newProfiles"),
    browseProfilesTitle: t("browseProfiles"),
    tagLabels: {
      cute: t("tags.cute"),
      active: t("tags.active"),
      quiet: t("tags.quiet"),
      cheerful: t("tags.cheerful"),
    },
    cardLabels: {
      badgeNew: t("card.badgeNew"),
      subtitleNew: t("card.subtitleNew"),
      subtitleBrowse: t("card.subtitleBrowse"),
    },
  };

  return <Home strings={homeStrings} />;
}
