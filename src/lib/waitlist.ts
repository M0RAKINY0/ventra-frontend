export type WaitlistAudience = "individual" | "business"

export type WaitlistEntry = {
  email: string
  city: string
  audience: WaitlistAudience
  kinds: string[]
  /** Hidden field. People leave it empty; form-filling bots don't. */
  company: string
}

export const HOST_KINDS = ["Markets", "Parties", "Workshops", "Screenings", "Sports", "Something else"] as const

export const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

export function isWaitlistEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim())
}

/**
 * Saves a signup through the Vercel function at /api/waitlist. It always calls
 * this site's own origin, not VITE_API_URL, because the function ships with
 * the frontend.
 */
export async function joinWaitlist(entry: WaitlistEntry): Promise<void> {
  let response: Response
  try {
    response = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...entry, email: entry.email.trim(), city: entry.city.trim() }),
    })
  } catch {
    throw new Error("We couldn't reach Ventra. Check your connection and try again.")
  }
  if (response.ok) return

  const body = (await response.json().catch(() => null)) as { error?: string } | null
  throw new Error(body?.error ?? "We couldn't add you just now. Try again in a minute.")
}
