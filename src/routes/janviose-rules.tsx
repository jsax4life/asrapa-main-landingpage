import { createFileRoute } from "@tanstack/react-router";
import { janvioseEn } from "@/components/legal/janvioseRules";
import { PrivacyPage } from "@/components/legal/PrivacyPage";

export const Route = createFileRoute("/janviose-rules")({
  head: () => ({
    meta: [
      { title: "La Janviose rules · AsraPa" },
      { name: "description", content: janvioseEn.intro },
      // À retirer quand le règlement sera validé.
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <PrivacyPage content={janvioseEn} />,
});
