import { Route } from "lucide-react"
import type { ReactNode } from "react"
import { Link } from "@/lib/router"
import { useSession } from "@/lib/session"
import { smallPhoto, type PhotoKey } from "@/components/landing/photos"

export type Audience = "individual" | "business"

/** In-page anchors stay plain links; app routes go through the router. */
export function NavTo({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  if (to.startsWith("#")) {
    return (
      <a className={className} href={to}>
        {children}
      </a>
    )
  }
  return (
    <Link className={className} to={to}>
      {children}
    </Link>
  )
}

export function LandingNav({ audience }: { audience: Audience }) {
  const { user } = useSession()
  const isBiz = audience === "business"
  const links = isBiz
    ? [
        { to: "/events", label: "Browse" },
        { to: "/find-tickets", label: "Find my tickets" },
        { to: "/hosting", label: "Hosting" },
      ]
    : [
        { to: "#browse", label: "Browse" },
        { to: "#find-tickets", label: "Find my tickets" },
        { to: "/business", label: "Hosting" },
      ]
  const account = user ? { to: "/tickets", label: "My tickets" } : { to: "/login", label: "Sign in" }

  return (
    <header className="lp-nav">
      <div className="lp-nav-left">
        <Link aria-label="Ventra home" className="lp-brand" to="/">
          <Route aria-hidden="true" size={20} strokeWidth={2.4} />
          <span>ventra</span>
        </Link>
        <nav aria-label="Show Ventra for" className="lp-segs-hero">
          <Link aria-current={isBiz ? undefined : "page"} className={isBiz ? "lp-seg-hero" : "lp-seg-hero is-on"} to="/">
            Individual
          </Link>
          <Link aria-current={isBiz ? "page" : undefined} className={isBiz ? "lp-seg-hero is-on" : "lp-seg-hero"} to="/business">
            Business
          </Link>
        </nav>
      </div>
      <nav aria-label="Primary" className="lp-links">
        {[...links, account].map((link) => (
          <NavTo className="lp-link" key={link.label} to={link.to}>
            {link.label}
          </NavTo>
        ))}
      </nav>
    </header>
  )
}

type BandAction = { to: string; label: string }

export function EndBand({
  title,
  body,
  primary,
  secondary,
  photos,
}: {
  title: ReactNode
  body: string
  primary: BandAction
  secondary: BandAction
  photos: [PhotoKey, PhotoKey, PhotoKey]
}) {
  const placements = [
    { left: "4%", top: 60, transform: "rotate(-12deg)" },
    { left: "30%", top: 10, transform: "rotate(4deg)", zIndex: 2 },
    { left: "54%", top: 110, transform: "rotate(14deg)" },
  ]
  return (
    <section aria-labelledby="e-title" className="e-band">
      <div className="i-wrap">
        <div className="e-inner">
          <div className="e-copy">
            <h2 className="i-h2" id="e-title">
              {title}
            </h2>
            <p>{body}</p>
            <div className="e-actions">
              <NavTo className="i-btn i-btn-orange" to={primary.to}>
                {primary.label}
              </NavTo>
              <NavTo className="i-btn i-btn-ghost-light" to={secondary.to}>
                {secondary.label}
              </NavTo>
            </div>
          </div>
          <div aria-hidden="true" className="e-fan">
            {photos.map((key, index) => (
              <img alt="" decoding="async" key={key} loading="lazy" src={smallPhoto(key)} style={placements[index]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function LandingFooter({ links }: { links: BandAction[] }) {
  return (
    <footer className="f-foot">
      <div className="i-wrap">
        <div className="f-row">
          <span className="f-brand">
            <Route aria-hidden="true" size={20} strokeWidth={2.4} />
            ventra
          </span>
          <nav aria-label="Footer" className="f-links">
            {links.map((link) => (
              <NavTo key={link.label} to={link.to}>
                {link.label}
              </NavTo>
            ))}
          </nav>
        </div>
        <p className="f-copy">© {new Date().getFullYear()} Ventra</p>
      </div>
    </footer>
  )
}
