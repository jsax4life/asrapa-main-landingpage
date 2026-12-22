import { createFileRoute } from "@tanstack/react-router";
import { DeleteAccountPage } from "@/components/legal/DeleteAccountPage";

const description =
  "Permanently delete your AsraPa account and your data, with a code sent by email.";

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title: "Delete my account · AsraPa" },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Delete my account · AsraPa" },
      { property: "og:description", content: description },
    ],
    links: [
      { rel: "canonical", href: "https://asrapa.com/delete-account" },
      { rel: "alternate", hrefLang: "en", href: "https://asrapa.com/delete-account" },
      { rel: "alternate", hrefLang: "fr", href: "https://asrapa.com/supprimer-mon-compte" },
    ],
  }),
  component: () => <DeleteAccountPage lang="en" />,
});
