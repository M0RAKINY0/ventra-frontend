import { createHash } from "node:crypto"
import { put } from "@vercel/blob"

// Vercel Function behind POST /api/waitlist. Each signup is one private JSON
// file in the project's Blob store, at waitlist/<audience>/<email hash>.json,
// so signing up twice updates the same file instead of adding a duplicate.

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/
const HOST_KINDS = new Set(["Markets", "Parties", "Workshops", "Screenings", "Sports", "Something else"])

function json(body: unknown, status: number): Response {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } })
}

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : ""
}

export async function POST(request: Request): Promise<Response> {
  let input: Record<string, unknown>
  try {
    const body: unknown = await request.json()
    if (!body || typeof body !== "object") throw new Error("not an object")
    input = body as Record<string, unknown>
  } catch {
    return json({ error: "Send the form again. We couldn't read it." }, 400)
  }

  // Bots fill the hidden "company" field. Answer as if it worked and save nothing.
  if (text(input.company, 200)) return json({ ok: true }, 201)

  const email = text(input.email, 254).toLowerCase()
  if (!EMAIL_PATTERN.test(email)) {
    return json({ error: "Add an email with an @ so we can reach you." }, 400)
  }

  const audience = input.audience === "business" ? "business" : "individual"
  const kinds = Array.isArray(input.kinds)
    ? input.kinds.filter((kind): kind is string => typeof kind === "string" && HOST_KINDS.has(kind))
    : []
  const entry = {
    email,
    city: text(input.city, 80),
    audience,
    kinds: audience === "business" ? kinds : [],
    joinedAt: new Date().toISOString(),
  }

  const key = createHash("sha256").update(email).digest("hex").slice(0, 32)
  try {
    await put(`waitlist/${audience}/${key}.json`, JSON.stringify(entry), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
    })
  } catch (error) {
    console.error("waitlist: could not save signup", error)
    return json({ error: "We couldn't add you just now. Try again in a minute." }, 500)
  }

  return json({ ok: true }, 201)
}
