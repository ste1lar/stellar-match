import type { SecondaryPanelStrings } from "../SecondaryPanelContent";
import SecondaryPanelContent from "../SecondaryPanelContent";

type Props = {
  secondaryPanelStrings: SecondaryPanelStrings;
};

export default function Aside({ secondaryPanelStrings }: Props) {
  return (
    <aside
      className="hidden xl:flex w-layout-sidebar shrink-0 xl:h-dvh xl:overflow-hidden bg-white border-l border-solid border-gray2 flex-col p-6 gap-6"
      aria-label="Secondary content"
    >
      <SecondaryPanelContent {...secondaryPanelStrings} />
    </aside>
  );
}
