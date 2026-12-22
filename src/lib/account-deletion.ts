const API_BASE = "https://api.asrapa.com";

async function post(path: string, body: Record<string, string>): Promise<void> {
  const res = await fetch(`${API_BASE}/api/v1/user/${path}`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (res.ok) return;
  const json = (await res.json().catch(() => null)) as { message?: string } | null;
  // The server only writes these messages in French: the page picks its own words from the status.
  throw Object.assign(new Error(json?.message ?? ""), { status: res.status });
}

/** Same answer whether or not an account exists for this address. */
export const requestDeletionCode = (email: string) =>
  post("account-deletion/code", { email: email.trim().toLowerCase() });

export const deleteAccount = (email: string, code: string) =>
  post("account-deletion", { email: email.trim().toLowerCase(), code: code.trim() });
