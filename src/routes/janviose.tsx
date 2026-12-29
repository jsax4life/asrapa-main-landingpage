import { createFileRoute } from "@tanstack/react-router";
import { janvioseFr } from "@/components/legal/janvioseRules";
import { PrivacyPage } from "@/components/legal/PrivacyPage";

export const Route = createFileRoute("/janviose")({
  head: () => ({
    meta: [
      { title: "Règlement de La Janviose · AsraPa" },
      { name: "description", content: janvioseFr.intro },
      // À retirer quand le règlement sera validé.
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <PrivacyPage content={janvioseFr} />,
});
