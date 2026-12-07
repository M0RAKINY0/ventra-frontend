import { useState, type FormEvent } from "react"
import type { Audience } from "@/components/landing/LandingChrome"
import { HOST_KINDS, isWaitlistEmail, joinWaitlist } from "@/lib/waitlist"

const COPY = {
  individual: {
    kicker: "Early access",
    title: (
      <>
        Get in before
        <br />
        the doors open
      </>
    ),
    lede: "Ventra opens city by city. Join the waitlist and we send one email on launch day with the first events near you.",
    button: "Join the waitlist",
    small: "One email when your city opens. No newsletter.",
    done: (email: string, city: string) => `We'll email ${email} when Ventra opens in ${city}.`,
    pass: "Ventra · early access",
  },
  business: {
    kicker: "Hosts first",
    title: (
      <>
        Host the first
        <br />
        events on Ventra
      </>
    ),
    lede: "We're letting hosts in before buyers. Join the host waitlist, tell us what you run, and we'll help you set up your first event before launch day.",
    button: "Join the host waitlist",
    // TODO: replace [REPLY TIME] once the team agrees on a reply window.
    small: "We reply within [REPLY TIME] to set up your first event.",
    done: (email: string, city: string) => `We'll email ${email} to set up your first event in ${city}.`,
    pass: "Ventra · host early access",
  },
} as const

export function WaitlistSection({ audience }: { audience: Audience }) {
  const copy = COPY[audience]
  const [email, setEmail] = useState("")
  const [city, setCity] = useState("Lagos")
  const [kinds, setKinds] = useState<string[]>(["Markets"])
  const [company, setCompany] = useState("")
  const [status, setStatus] = useState<"open" | "sending" | "done">("open")
  const [error, setError] = useState<string | null>(null)

  const emailShown = email.trim() || "you@example.com"
  const cityShown = city.trim() || "your city"

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!isWaitlistEmail(email)) {
      setError("Add an email with an @ so we can reach you.")
      return
    }
    setStatus("sending")
    setError(null)
    try {
      await joinWaitlist({ email, city, audience, kinds: audience === "business" ? kinds : [], company })
      setStatus("done")
    } catch (caught) {
      setStatus("open")
      setError(caught instanceof Error ? caught.message : "We couldn't add you just now. Try again in a minute.")
    }
  }

  const toggleKind = (kind: string) =>
    setKinds((current) => (current.includes(kind) ? current.filter((item) => item !== kind) : [...current, kind]))

  return (
    <section aria-labelledby="w-title" className="w-sec" id="waitlist">
      <div className="i-wrap">
        <div className="w-card">
          <div className="w-form">
            <span className="w-kicker">{copy.kicker}</span>
            <h2 className="i-h2" id="w-title">
              {copy.title}
            </h2>
            <p className="i-lede">{copy.lede}</p>

            {status === "done" ? (
              <div className="w-done" role="status">
                <b>You're on the list.</b>
                <span>{copy.done(emailShown, cityShown)}</span>
                <button className="w-undo" onClick={() => setStatus("open")} type="button">
                  Use a different email
                </button>
              </div>
            ) : (
              <form aria-label="Join the waitlist" className="w-fields" noValidate onSubmit={submit}>
                <div className="w-row">
                  <div className="i-field">
                    <label htmlFor={`w-email-${audience}`}>Email</label>
                    <input
                      autoComplete="email"
                      id={`w-email-${audience}`}
                      onChange={(event) => {
                        setEmail(event.target.value)
                        setError(null)
                      }}
                      placeholder="you@example.com"
                      type="email"
                      value={email}
                    />
                  </div>
                  <div className="i-field">
                    <label htmlFor={`w-city-${audience}`}>City</label>
                    <input
                      autoComplete="address-level2"
                      id={`w-city-${audience}`}
                      maxLength={80}
                      onChange={(event) => setCity(event.target.value)}
                      type="text"
                      value={city}
                    />
                  </div>
                </div>
                <div aria-hidden="true" className="w-trap">
                  <label htmlFor={`w-company-${audience}`}>Company</label>
                  <input
                    autoComplete="off"
                    id={`w-company-${audience}`}
                    onChange={(event) => setCompany(event.target.value)}
                    tabIndex={-1}
                    type="text"
                    value={company}
                  />
                </div>
                {audience === "business" ? (
                  <div className="w-kinds">
                    <span className="i-label" id="w-kinds-label">
                      What do you host?
                    </span>
                    <div aria-labelledby="w-kinds-label" className="w-chips" role="group">
                      {HOST_KINDS.map((kind) => (
                        <button
                          aria-pressed={kinds.includes(kind)}
                          className={kinds.includes(kind) ? "w-chip is-on" : "w-chip"}
                          key={kind}
                          onClick={() => toggleKind(kind)}
                          type="button"
                        >
                          {kind}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
                {error ? (
                  <p className="w-err" role="alert">
                    {error}
                  </p>
                ) : null}
                <div className="w-submit">
                  <button className="i-btn i-btn-orange" disabled={status === "sending"} type="submit">
                    {status === "sending" ? "Joining…" : copy.button}
                  </button>
                  <p className="w-small">{copy.small}</p>
                </div>
              </form>
            )}
          </div>

          <div aria-hidden="true" className="w-side">
            <div className="w-pass">
              <div className="w-pass-top">
                <span className="w-pass-label">{copy.pass}</span>
                <span className="w-pass-city">{cityShown}</span>
                {/* TODO: replace [LAUNCH DATE] once the launch date is set. */}
                <span className="w-pass-date">Opens [LAUNCH DATE]</span>
              </div>
              <div className="w-pass-perf" />
              <div className="w-pass-bottom">
                <span className="w-holder">
                  <b>Pass holder</b>
                  <span>{emailShown}</span>
                </span>
                <span className={status === "done" ? "w-stamp is-on" : "w-stamp"}>
                  {status === "done" ? "On the list" : "Pending"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
