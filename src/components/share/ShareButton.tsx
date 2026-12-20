import { useEffect, useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale";
import { shareCopy } from "./share-copy";

type ShareState = "idle" | "copied" | "failed";

/** Ouvre le menu de partage du téléphone ; sinon, copie le lien. */
export function ShareButton({ title }: { title: string }) {
  const { locale } = useLocale();
  const t = shareCopy[locale];
  const [state, setState] = useState<ShareState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (next: ShareState) => {
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 3000);
  };

  const share = async () => {
    // Sans les paramètres de suivi ajoutés par les réseaux sociaux.
    const url = window.location.origin + window.location.pathname;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: t.shareText(title), url });
        return;
      } catch (error) {
        // Menu refermé sans partager : rien à signaler.
        if ((error as DOMException).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      show("copied");
    } catch {
      show("failed");
    }
  };

  return (
    <div>
      <Button size="lg" variant="outline" className="w-full rounded-full" onClick={share}>
        {state === "copied" ? <Check aria-hidden /> : <Share2 aria-hidden />}
        {state === "copied" ? t.copied : t.share}
      </Button>
      <p
        role="status"
        className={state === "failed" ? "mt-2 text-sm text-muted-foreground" : "sr-only"}
      >
        {state === "failed" ? t.shareFailed : state === "copied" ? t.copied : ""}
      </p>
    </div>
  );
}
