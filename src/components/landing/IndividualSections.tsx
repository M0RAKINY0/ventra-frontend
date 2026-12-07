import {
  Check,
  Download,
  Link as LinkIcon,
  Mail,
  Minus,
  Paperclip,
  Plus,
  RotateCw,
  Route,
  ScanLine,
  Search,
  Shield,
  ShieldCheck,
  Ticket,
  User,
  Users,
} from "lucide-react"
import { useState, type FormEvent, type ReactNode } from "react"
import { TICKET_QR_PATH } from "@/components/home/ticket-qr"
import { NavTo } from "@/components/landing/LandingChrome"
import { PHOTOS, smallPhoto, type PhotoKey } from "@/components/landing/photos"
import { api } from "@/lib/api"
import { eventSrcSet } from "@/lib/event-image"
import { errorMessage } from "@/lib/format"
import { Link, useRouter } from "@/lib/router"
import { useSession } from "@/lib/session"

function QrCode({ size, label }: { size: number; label?: string }) {
  return (
    <svg
      aria-hidden={label ? undefined : true}
      aria-label={label}
      height={size}
      role={label ? "img" : undefined}
      shapeRendering="crispEdges"
      viewBox="-1 -1 31 31"
      width={size}
    >
      <rect fill="#ffffff" height="31" width="31" x="-1" y="-1" />
      <path d={TICKET_QR_PATH} fill="#17231f" />
    </svg>
  )
}

/* ---------- Browse ---------- */

const WHEN_CHIPS = [
  { when: "weekend", label: "This weekend" },
  { when: "week", label: "Next 7 days" },
  { when: "month", label: "Next 30 days" },
]

const CATEGORY_CHIPS = [
  { category: "MUSIC", label: "Music" },
  { category: "FOOD_DRINK", label: "Food & Drink" },
  { category: "ARTS_CULTURE", label: "Arts & Culture" },
  { category: "TECHNOLOGY", label: "Tech" },
  { category: "COMMUNITY", label: "Community" },
  { category: "SPORTS_FITNESS", label: "Sports & Fitness" },
]

const SAMPLE_EVENTS: Array<{
  title: string
  slug: string
  date: string
  place: string
  price: string
  photo: PhotoKey
  alt: string
  badge?: { label: string; tone: "low" | "sold" }
}> = [
  {
    title: "Night Market After Dark",
    slug: "/e/night-market",
    date: "Fri 28 Aug, 6:30 PM",
    place: "Harbor Square, Lagos",
    price: "Free entry",
    photo: "night",
    alt: "Food stalls and string lights at a night market",
  },
  {
    title: "Rooftop Cinema: Sunlit",
    slug: "/e/rooftop-cinema",
    date: "Sat 29 Aug, 7:00 PM",
    place: "Skyline House, Lagos",
    price: "From NGN 8,000",
    photo: "rooftop",
    alt: "An outdoor film screening on a rooftop",
    badge: { label: "12 left", tone: "low" },
  },
  {
    title: "Clay After Hours",
    slug: "/e/clay-after-hours",
    date: "Sun 30 Aug, 11:00 AM",
    place: "Makers Yard, Lagos",
    price: "From NGN 18,500",
    photo: "clay",
    alt: "Hands shaping clay at a pottery workshop",
    badge: { label: "Sold out", tone: "sold" },
  },
  {
    title: "Street Sessions",
    slug: "/e/street-sessions",
    date: "Sat 5 Sep, 4:00 PM",
    place: "Palm Grove Lane, Lagos",
    price: "Free entry",
    photo: "street",
    alt: "A DJ playing to a crowd at a street party",
  },
]

export function BrowseSection() {
  const { navigate } = useRouter()
  const [query, setQuery] = useState("")

  function search(event: FormEvent) {
    event.preventDefault()
    const q = query.trim()
    navigate(q ? `/events?q=${encodeURIComponent(q)}` : "/events")
  }

  return (
    <section aria-labelledby="d-title" className="i-sec" id="browse">
      <div className="i-wrap">
        <div className="d-head">
          <div className="d-head-copy">
            <h2 className="i-h2" id="d-title">
              What's on this weekend
            </h2>
            <p className="i-lede">
              Filter by when and what you're into, or search an event, venue, city or host. Every card shows the date, the
              starting price and how many spots are left.
            </p>
          </div>
          <form className="i-search" onSubmit={search} role="search">
            <Search aria-hidden="true" size={20} strokeWidth={2.2} />
            <input
              aria-label="Search events, venues, cities or hosts"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search events, venues, cities or hosts"
              type="search"
              value={query}
            />
          </form>
        </div>

        <nav aria-label="Browse events by date or category" className="d-chips">
          {WHEN_CHIPS.map((chip) => (
            <Link className="i-chip" key={chip.when} to={`/events?when=${chip.when}`}>
              {chip.label}
            </Link>
          ))}
          <span aria-hidden="true" className="d-sep" />
          {CATEGORY_CHIPS.map((chip) => (
            <Link className="i-chip" key={chip.category} to={`/events?category=${chip.category}`}>
              {chip.label}
            </Link>
          ))}
        </nav>

        <div className="d-grid">
          {SAMPLE_EVENTS.map((event) => (
            <article className="i-card" key={event.title}>
              <Link aria-label={`${event.title}, ${event.date}. ${event.price}`} className="i-card-link" to="/events">
                <div className="i-media">
                  <img
                    alt={event.alt}
                    decoding="async"
                    loading="lazy"
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 45vw, 290px"
                    src={PHOTOS[event.photo]}
                    srcSet={eventSrcSet(PHOTOS[event.photo])}
                  />
                  <div className="i-scrim" />
                  <span className="i-glass">{event.date}</span>
                  {event.badge ? <span className={`i-badge is-${event.badge.tone}`}>{event.badge.label}</span> : null}
                  <div className="i-media-text">
                    <h3>{event.title}</h3>
                    <span>{event.place}</span>
                  </div>
                </div>
              </Link>
              <div className="i-foot">
                <span className="i-price">{event.price}</span>
                <span className="i-share">
                  <LinkIcon aria-hidden="true" size={14} strokeWidth={2.2} />
                  {event.slug}
                </span>
              </div>
            </article>
          ))}
        </div>
        <div className="d-more">
          <Link className="i-btn i-btn-ghost" to="/events">
            See all events
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ---------- Checkout ---------- */

export function CheckoutSection() {
  const [qty, setQty] = useState(2)

  return (
    <section aria-labelledby="c-title" className="i-sec" style={{ background: "#fffdf7" }}>
      <div className="i-wrap">
        <div className="i-two">
          <div className="c-visual">
            <img
              alt="People watching an open-air film on a rooftop at sunset"
              className="c-photo"
              decoding="async"
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 620px"
              src={PHOTOS.rooftop}
              srcSet={eventSrcSet(PHOTOS.rooftop)}
            />
            <div aria-label="Example checkout" className="c-card" role="group">
              <div className="c-card-event">
                <img alt="" src={smallPhoto("rooftop")} />
                <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
                  <b>Rooftop Cinema: Sunlit</b>
                  <span>Sat 29 Aug, 7:00 PM · Skyline House</span>
                </div>
              </div>
              <div className="i-field">
                <label htmlFor="c-name">Full name</label>
                <input id="c-name" readOnly type="text" value="Tolu Adeyemi" />
              </div>
              <div className="i-field">
                <label htmlFor="c-email">Email</label>
                <input id="c-email" readOnly type="email" value="tolu@example.com" />
              </div>
              <div className="c-qty">
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#3e4c46" }}>Tickets</span>
                  <span style={{ fontSize: 12, color: "#5e6f68" }}>Up to 10 per order</span>
                </div>
                <div className="c-stepper">
                  <button
                    aria-label="Remove a ticket"
                    className="i-step"
                    disabled={qty <= 1}
                    onClick={() => setQty((value) => Math.max(1, value - 1))}
                    type="button"
                  >
                    <Minus aria-hidden="true" size={16} strokeWidth={2.4} />
                  </button>
                  <output aria-live="polite">{qty}</output>
                  <button
                    aria-label="Add a ticket"
                    className="i-step"
                    disabled={qty >= 10}
                    onClick={() => setQty((value) => Math.min(10, value + 1))}
                    type="button"
                  >
                    <Plus aria-hidden="true" size={16} strokeWidth={2.4} />
                  </button>
                </div>
              </div>
              <div className="c-bot">
                <ShieldCheck aria-hidden="true" size={18} strokeWidth={2.2} />
                Bot check passed
              </div>
              <Link className="i-btn i-btn-orange" style={{ width: "100%" }} to="/events">
                {qty === 1 ? "Reserve 1 ticket" : `Reserve ${qty} tickets`}
              </Link>
            </div>
          </div>
          <div className="i-copy">
            <h2 className="i-h2" id="c-title">
              Two fields and you're in
            </h2>
            <p className="i-lede">No sign-up wall and no password to remember for a one-off night out.</p>
            <ul className="i-facts">
              <Fact icon={<User size={16} strokeWidth={2.4} />}>Reserve with your name and email. That's the whole form.</Fact>
              <Fact icon={<Users size={16} strokeWidth={2.4} />}>Book for the whole group. Up to 10 tickets in one order.</Fact>
              <Fact icon={<Shield size={16} strokeWidth={2.4} />}>
                A bot check at checkout keeps scalper scripts away from the spots.
              </Fact>
              <Fact icon={<RotateCw size={16} strokeWidth={2.4} />}>
                A dropped connection won't book you twice, and you never get a spot that's already gone.
              </Fact>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Fact({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li>
      <span aria-hidden="true" className="i-dot">
        {icon}
      </span>
      <span>{children}</span>
    </li>
  )
}

/* ---------- Ticket ---------- */

export function TicketSection() {
  return (
    <section aria-labelledby="t-title" className="i-sec">
      <div className="i-wrap">
        <div className="i-two flip">
          <div className="i-copy">
            <h2 className="i-h2" id="t-title">
              Your ticket shows up before you close the tab
            </h2>
            <p className="i-lede">The QR code appears on screen as soon as you reserve. No waiting to find out if you got in.</p>
            <ul className="i-facts">
              <Fact icon={<Mail size={16} strokeWidth={2.4} />}>
                One email holds every ticket in the order, with the QR inline and as a PNG.
              </Fact>
              <Fact icon={<Download size={16} strokeWidth={2.4} />}>
                Bad signal at the venue? Tap Download QR and keep it in your photos.
              </Fact>
              <Fact icon={<Check size={16} strokeWidth={2.4} />}>
                Each code is signed and works once. You can always see if it's ready, scanned or cancelled.
              </Fact>
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <span className="i-status i-ready">
                <Check aria-hidden="true" size={14} strokeWidth={2.6} />
                Ready
              </span>
              <span className="i-status i-scanned">Scanned at 7:42 PM</span>
              <span className="i-status i-cancelled">Cancelled by host</span>
            </div>
          </div>
          <div aria-hidden="true" className="p-panel">
            <div className="p-phone">
              <div className="p-screen">
                <span className="p-island" />
                <p className="p-title">Your ticket</p>
                <div className="p-ticket">
                  <div className="p-event">
                    <span className="p-reserved">
                      <Check size={11} strokeWidth={3} />
                      Reserved
                    </span>
                    <p className="p-name">Night Market After Dark</p>
                    <p className="p-meta">
                      Fri 28 Aug · 6:30 PM
                      <br />
                      Harbor Square, Lagos
                    </p>
                  </div>
                  <div className="p-tear" />
                  <div className="p-qr-block">
                    <div className="p-qr">
                      <QrCode size={144} />
                      <span className="p-scan" />
                    </div>
                    <p className="p-code">A1F4 · ADMIT 1</p>
                  </div>
                </div>
                <p className="p-door">
                  <ScanLine size={14} strokeWidth={2} />
                  Show this at the door
                </p>
              </div>
            </div>
            <div className="p-admit">
              <div className="p-admit-card">
                <span className="p-admit-icon">
                  <Ticket size={20} strokeWidth={2} />
                </span>
                <span className="p-admit-text">
                  <b>Night Market</b>
                  <span>Spot reserved</span>
                </span>
                <span className="p-admit-count">Admit 1</span>
                <span className="p-admit-dot" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Find tickets + account ---------- */

type Recover = { state: "idle" | "sending" | "sent" } & { error?: string }

export function FindTicketsSection() {
  const { user } = useSession()
  const [email, setEmail] = useState("")
  const [recover, setRecover] = useState<Recover>({ state: "idle" })
  const [past, setPast] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!email.trim()) {
      setRecover({ state: "idle", error: "Type the email you booked with." })
      return
    }
    setRecover({ state: "sending" })
    try {
      await api.recoverTickets(email.trim())
      setRecover({ state: "sent" })
    } catch (caught) {
      setRecover({ state: "idle", error: errorMessage(caught) })
    }
  }

  const rows = past
    ? [
        { title: "Night Market After Dark", when: "Fri 28 Aug", photo: "night" as const, chip: "Scanned", tone: "i-scanned" },
        { title: "Clay After Hours", when: "Sun 30 Aug", photo: "clay" as const, chip: "Scanned", tone: "i-scanned" },
      ]
    : [
        { title: "Street Sessions", when: "Sat 5 Sep, 4:00 PM", photo: "street" as const, chip: "2 tickets", tone: "i-ready" },
        { title: "Draw the City", when: "Sun 6 Sep, 9:00 AM", photo: "sketch" as const, chip: "1 ticket", tone: "i-ready" },
        { title: "Rooftop Cinema: Sunlit", when: "Sat 29 Aug, 7:00 PM", photo: "rooftop" as const, chip: "Guest", tone: "i-guest" },
      ]

  return (
    <section aria-label="Recovering tickets and accounts" className="i-sec" id="find-tickets" style={{ paddingTop: 0 }}>
      <div className="i-wrap">
        <div className="r-stack">
          <div className="b-card i-blue">
            <div className="r-blue">
              <div className="r-col">
                <h2 className="i-h3" style={{ maxWidth: 420 }}>
                  Lost the email? Get it back.
                </h2>
                <p style={{ color: "#fffdf7", maxWidth: 440 }}>
                  Type the email you booked with and we send every reservation link to that inbox. Nothing shows on screen,
                  so nobody else can pull up your tickets.
                </p>
                <form className="r-form" noValidate onSubmit={submit}>
                  <div className="i-field" style={{ flex: "1 1 240px" }}>
                    <label htmlFor="f-email">Email you booked with</label>
                    <input
                      autoComplete="email"
                      id="f-email"
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      type="email"
                      value={email}
                    />
                  </div>
                  <button className="i-btn i-btn-orange" disabled={recover.state === "sending"} type="submit">
                    {recover.state === "sending" ? "Sending…" : recover.state === "sent" ? "Send again" : "Send my tickets"}
                  </button>
                </form>
                {recover.state === "sent" ? (
                  <p className="r-note is-ok" role="status">
                    If that email has tickets, the links are on their way. Check your inbox and your spam folder.
                  </p>
                ) : null}
                {recover.error ? (
                  <p className="r-note is-err" role="alert">
                    {recover.error}
                  </p>
                ) : null}
              </div>
              <div aria-hidden="true" className="t-stack">
                <div className="t-mail">
                  <div className="t-mail-head">
                    <b>
                      <Route size={18} strokeWidth={2.4} />
                      Ventra
                    </b>
                    <span>just now</span>
                  </div>
                  <span className="t-mail-subject">Your 2 tickets for Night Market After Dark</span>
                  <span className="t-mail-body">Show the QR at the door. Each code lets one person in.</span>
                  <div className="t-files">
                    {["ticket-1-A1F4.png", "ticket-2-B7C2.png"].map((file) => (
                      <span className="t-file" key={file}>
                        <Paperclip size={16} strokeWidth={2.2} />
                        {file}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="t-ticket">
                  <div className="t-photo">
                    <img alt="" decoding="async" loading="lazy" src={smallPhoto("night")} />
                    <span className="i-glass">Fri 28 Aug</span>
                  </div>
                  <div className="t-info">
                    <b>Night Market After Dark</b>
                    <span>6:30 PM · Harbor Square, Lagos</span>
                  </div>
                  <div className="t-perf" />
                  <div className="t-qr">
                    <div className="t-qr-box">
                      <QrCode size={176} />
                    </div>
                    <div className="t-qr-row">
                      <span>ADMIT 1 · A1F4</span>
                      <span className="i-status i-ready sm">Ready</span>
                    </div>
                    <span className="t-download">
                      <Download size={16} strokeWidth={2.4} />
                      Download QR
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="b-card is-light">
            <div className="r-acct">
              <div className="r-col">
                <h2 className="i-h3">An account when you want one</h2>
                <p style={{ color: "#3e4c46" }}>
                  Booked as a guest? Sign in later with email or Google and save those tickets to My tickets in one tap.
                  Upcoming and past plans, on any device.
                </p>
                <div className="r-found">
                  <span>2 guest tickets found for tolu@example.com</span>
                  <NavTo className="i-btn i-btn-dark" to={user ? "/tickets" : "/login?next=%2Ftickets"}>
                    Save to My tickets
                  </NavTo>
                </div>
              </div>
              <div className="r-list">
                <div aria-label="Ticket list" className="i-segs" role="group">
                  <button aria-pressed={!past} className={past ? "i-seg" : "i-seg is-on"} onClick={() => setPast(false)} type="button">
                    Upcoming
                  </button>
                  <button aria-pressed={past} className={past ? "i-seg is-on" : "i-seg"} onClick={() => setPast(true)} type="button">
                    Past
                  </button>
                </div>
                {rows.map((row) => (
                  <div className="m-row" key={row.title}>
                    <img alt="" decoding="async" loading="lazy" src={smallPhoto(row.photo)} />
                    <div className="m-row-text">
                      <b>{row.title}</b>
                      <span>{row.when}</span>
                    </div>
                    <span className={`i-status sm ${row.tone}`}>{row.chip}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
