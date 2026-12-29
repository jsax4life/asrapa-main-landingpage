import { LINKS } from "@/components/landing/links";

const API_BASE = "https://api.asrapa.com";
const TIMEOUT_MS = 6000;

export type Invitation = {
  sponsor: string;
  running: boolean;
  vibe?: { thumbnailUrl?: string | undefined; caption?: string | undefined } | undefined;
};

type RawInvitation = {
  campaign?: { running?: boolean };
  sponsor?: string;
  vibe?: { thumbnailUrl?: string | null; caption?: string | null } | null;
};

/** Code d'un parrain (« ABCDE-23456 »), ou undefined s'il n'en a pas la forme. */
export function inviteCode(value: unknown): string | undefined {
  const code = typeof value === "string" ? value.trim().toUpperCase() : "";
  return /^[A-Z0-9]{5}-[A-Z0-9]{5}$/.test(code) ? code : undefined;
}

const isVibeId = (id: string) => /^[a-f0-9]{24}$/i.test(id);

/** null : lien inconnu, campagne éteinte ou serveur injoignable. */
export async function fetchInvitation(
  code: string | undefined,
  vibeId: string,
): Promise<Invitation | null> {
  if (!code) return null;
  try {
    const vibe = isVibeId(vibeId) ? `?vibe=${vibeId}` : "";
    const res = await fetch(`${API_BASE}/api/v1/janviose/invitations/${code}${vibe}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const { data } = (await res.json()) as { data?: RawInvitation };
    if (!data?.sponsor) return null;
    const image = data.vibe?.thumbnailUrl;
    return {
      sponsor: data.sponsor,
      running: data.campaign?.running === true,
      vibe: data.vibe
        ? {
            thumbnailUrl: image?.startsWith("https://") ? image : undefined,
            caption: data.vibe.caption?.trim() || undefined,
          }
        : undefined,
    };
  } catch {
    return null;
  }
}

/** Google Play garde ce texte pendant l'installation : l'application s'ouvre ensuite sur la Vibe. */
export function playStoreLink(code: string | undefined, vibeId: string): string {
  if (!code || !isVibeId(vibeId)) return LINKS.playStore;
  return `${LINKS.playStore}&referrer=${encodeURIComponent(`p=${code}&v=${vibeId}`)}`;
}
