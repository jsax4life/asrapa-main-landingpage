import { useState, type FormEvent } from "react";
import { Logo } from "@/components/landing/Logo";
import { deleteAccount, requestDeletionCode } from "@/lib/account-deletion";
import { PRIVACY_CONTACT } from "./privacyContent";

const content = {
  fr: {
    otherPath: "/delete-account",
    otherLabel: "English version",
    privacyPath: "/confidentialite",
    privacy: "Politique de confidentialité",
    home: "Retour à l'accueil",
    title: "Supprimer mon compte AsraPa",
    intro:
      "Auditeurs : la suppression se fait ici, ou dans l'application : Paramètres, puis Supprimer le compte. Artistes : suivez les étapes « Vous êtes artiste ». La suppression est définitive : le compte ne pourra pas être récupéré.",
    erasedTitle: "Ce qui est effacé",
    erased:
      "Votre nom, votre e-mail, votre téléphone, votre photo, votre ville, vos Vibes, vos commentaires, vos mentions J'aime, vos playlists et vos goûts.",
    keptTitle: "Ce qui est gardé",
    kept: "Vos paiements, pour la comptabilité, et vos écoutes sans votre nom, pour payer les artistes.",
    playTitle: "Abonnement Google Play",
    play: "Il s'arrête dans l'application Google Play : Paiements et abonnements, puis Abonnements. Un abonnement payé par carte sur AsraPa est arrêté automatiquement.",
    artistTitle: "Vous êtes artiste",
    artist:
      "Dans l'application AsraPa Artist, ouvrez la page Aide, puis « Supprimer mon compte ». Vous n'avez plus l'application ? Écrivez-nous depuis l'e-mail de votre compte, à l'adresse en bas de cette page. L'équipe AsraPa vérifie la demande et vos gains en attente, puis supprime le compte.",
    artistErasedTitle: "Artiste : ce qui est effacé",
    artistErased:
      "Votre profil (nom, e-mail, téléphone, photo, biographie), votre abonnement artiste, vos Vibes, vos titres, vos albums et vos podcasts. Ils ne sont plus sur AsraPa.",
    artistKeptTitle: "Artiste : ce qui est gardé",
    artistKept:
      "Vos paiements et vos versements, pour la comptabilité, et une trace de la suppression avec votre nom de scène et votre e-mail.",
    email: "Adresse e-mail de votre compte",
    send: "Recevoir un code",
    sent: "Si un compte existe avec cette adresse, un code à 6 chiffres vient d'être envoyé. Il est valable 15 minutes.",
    code: "Code à 6 chiffres",
    sure: "Je comprends que la suppression est définitive.",
    confirm: "Supprimer définitivement",
    again: "Changer d'adresse ou demander un autre code",
    done: "Votre compte est supprimé. Vos vidéos finissent de s'effacer dans les prochaines heures.",
    wrong: "Code incorrect ou expiré. Demandez un nouveau code.",
    wait: "Trop de demandes. Réessayez dans une heure.",
    failed:
      "La demande n'a pas abouti. Votre compte n'a pas été supprimé. Réessayez dans quelques minutes.",
    help: "Vous n'avez plus accès à cet e-mail ? Écrivez à",
  },
  en: {
    otherPath: "/supprimer-mon-compte",
    otherLabel: "Version française",
    privacyPath: "/privacy",
    privacy: "Privacy Policy",
    home: "Back to home",
    title: "Delete my AsraPa account",
    intro:
      "Listeners: delete your account here, or in the app: Settings, then Delete account. Artists: follow the steps under “You are an artist”. Deletion is final: the account cannot be recovered.",
    erasedTitle: "What is erased",
    erased:
      "Your name, email, phone number, photo, city, Vibes, comments, likes, playlists and tastes.",
    keptTitle: "What is kept",
    kept: "Your payments, for accounting, and your plays without your name, to pay the artists.",
    playTitle: "Google Play subscription",
    play: "It must be cancelled in the Google Play app: Payments & subscriptions, then Subscriptions. A subscription paid by card on AsraPa is cancelled automatically.",
    artistTitle: "You are an artist",
    artist:
      "In the AsraPa Artist app, open the Help page, then “Delete my account”. No longer have the app? Write to us from your account's email, at the address at the bottom of this page. The AsraPa team checks the request and your pending earnings, then deletes the account.",
    artistErasedTitle: "Artist: what is erased",
    artistErased:
      "Your profile (name, email, phone, photo, biography), your artist subscription, your Vibes, your songs, your albums and your podcasts. They are no longer on AsraPa.",
    artistKeptTitle: "Artist: what is kept",
    artistKept:
      "Your payments and payouts, for accounting, and a record of the deletion with your stage name and email.",
    email: "Your account's email address",
    send: "Get a code",
    sent: "If an account exists for this address, a 6-digit code was just sent. It is valid for 15 minutes.",
    code: "6-digit code",
    sure: "I understand that deletion is final.",
    confirm: "Delete permanently",
    again: "Change address or request another code",
    done: "Your account is deleted. Your videos will finish being erased within the next few hours.",
    wrong: "Wrong or expired code. Request a new one.",
    wait: "Too many requests. Try again in an hour.",
    failed:
      "The request did not go through. Your account was not deleted. Try again in a few minutes.",
    help: "No longer have access to this email? Write to",
  },
} as const;

const field =
  "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const button =
  "w-full rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40";

export function DeleteAccountPage({ lang }: { lang: "fr" | "en" }) {
  const t = content[lang];
  const [step, setStep] = useState<"email" | "code" | "done">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sure, setSure] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      if (step === "email") {
        await requestDeletionCode(email);
        setStep("code");
      } else {
        await deleteAccount(email, code);
        setStep("done");
      }
    } catch (e) {
      const status = (e as { status?: number }).status;
      setError(status === 429 ? t.wait : status === 400 && step === "code" ? t.wrong : t.failed);
    } finally {
      setBusy(false);
    }
  }

  function restart() {
    setStep("email");
    setCode("");
    setSure(false);
    setError("");
  }

  return (
    <div lang={lang} className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/70">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 container-pad py-5">
          <a
            href="/"
            aria-label={t.home}
            className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo />
          </a>
          <a
            href={t.otherPath}
            hrefLang={lang === "fr" ? "en" : "fr"}
            className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t.otherLabel}
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-2xl container-pad py-12 sm:py-16">
        <h1 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {t.title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">{t.intro}</p>

        <dl className="mt-8 space-y-5">
          {(
            [
              [t.erasedTitle, t.erased],
              [t.keptTitle, t.kept],
              [t.playTitle, t.play],
              [t.artistTitle, t.artist],
              [t.artistErasedTitle, t.artistErased],
              [t.artistKeptTitle, t.artistKept],
            ] as const
          ).map(([title, text]) => (
            <div key={title}>
              <dt className="font-medium">{title}</dt>
              <dd className="mt-1 text-base leading-relaxed text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 rounded-2xl border border-border bg-secondary/30 p-5 sm:p-6">
          {step === "done" ? (
            <p role="status" className="text-base leading-relaxed">
              {t.done}
            </p>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              {step === "email" ? (
                <label className="block text-sm">
                  {t.email}
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={field}
                  />
                </label>
              ) : (
                <>
                  <p role="status" className="text-sm leading-relaxed text-muted-foreground">
                    {t.sent}
                  </p>
                  <label className="block text-sm">
                    {t.code}
                    <input
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      required
                      pattern="[0-9]{6}"
                      maxLength={6}
                      value={code}
                      onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                      className={field}
                    />
                  </label>
                  <label className="flex items-start gap-3 text-sm">
                    <input
                      type="checkbox"
                      required
                      checked={sure}
                      onChange={(e) => setSure(e.target.checked)}
                      className="mt-0.5 size-4 accent-primary"
                    />
                    {t.sure}
                  </label>
                </>
              )}
              {error ? (
                <p role="alert" className="text-sm text-primary">
                  {error}
                </p>
              ) : null}
              <button
                type="submit"
                disabled={busy || (step === "code" && (code.length !== 6 || !sure))}
                className={button}
              >
                {step === "email" ? t.send : t.confirm}
              </button>
              {step === "code" ? (
                <button
                  type="button"
                  onClick={restart}
                  className="w-full py-2 text-sm text-muted-foreground hover:text-primary"
                >
                  {t.again}
                </button>
              ) : null}
            </form>
          )}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
          {t.help}{" "}
          <a href={`mailto:${PRIVACY_CONTACT}`} className="text-foreground hover:text-primary">
            {PRIVACY_CONTACT}
          </a>
        </p>
        <p className="mt-3 text-sm">
          <a href={t.privacyPath} className="text-muted-foreground underline hover:text-primary">
            {t.privacy}
          </a>
        </p>
      </main>
    </div>
  );
}
