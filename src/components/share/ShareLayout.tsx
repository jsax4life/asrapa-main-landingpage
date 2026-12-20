import { useState, type ReactNode } from "react";
import { Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/landing/Logo";
import { LanguageSwitcher } from "@/components/landing/LanguageSwitcher";
import { LocaleProvider, useLocale } from "@/i18n/locale";
import { cn } from "@/lib/utils";
import { shareCopy, type ShareKind } from "./share-copy";

export function ShareLayout({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <Shell>{children}</Shell>
    </LocaleProvider>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const { locale } = useLocale();
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 container-pad py-5">
        <a
          href="/"
          aria-label={shareCopy[locale].home}
          className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </a>
        <LanguageSwitcher />
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 items-center container-pad pb-12">
        {children}
      </main>
    </div>
  );
}

export function Cover({
  src,
  alt,
  className,
  priority = false,
}: {
  src?: string | undefined;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn("aspect-square overflow-hidden bg-secondary", className)}>
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          width={600}
          height={600}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      ) : (
        <div className="flex size-full items-center justify-center text-muted-foreground">
          <Music2 className="size-1/4" aria-hidden />
        </div>
      )}
    </div>
  );
}

/** Mène à la précommande tant que l'application n'est pas publiée. */
export function AppButton() {
  const { locale } = useLocale();
  return (
    <Button asChild size="lg" className="w-full rounded-full">
      <a href="/#precommande">{shareCopy[locale].app}</a>
    </Button>
  );
}

function Message({ missing }: { missing?: ShareKind }) {
  const { locale } = useLocale();
  const t = shareCopy[locale];
  return (
    <div className="max-w-lg">
      <h1 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {missing ? t.missing[missing] : t.unavailableTitle}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        {missing ? t.missingBody : t.unavailableBody}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {missing ? null : (
          <Button size="lg" className="rounded-full" onClick={() => window.location.reload()}>
            {t.retry}
          </Button>
        )}
        <Button
          asChild
          size="lg"
          variant={missing ? "default" : "outline"}
          className="rounded-full"
        >
          <a href="/">{t.discover}</a>
        </Button>
      </div>
    </div>
  );
}

export function MissingPage({ kind }: { kind: ShareKind }) {
  return (
    <ShareLayout>
      <Message missing={kind} />
    </ShareLayout>
  );
}

export function UnavailablePage() {
  return (
    <ShareLayout>
      <Message />
    </ShareLayout>
  );
}
