import { Check, Clock, Link as LinkIcon, Minus, Plus, X } from "lucide-react"
import { useState, type FormEvent } from "react"
import { TICKET_QR_PATH } from "@/components/home/ticket-qr"
import { Fact } from "@/components/landing/IndividualSections"
import { PHOTOS, smallPhoto, type PhotoKey } from "@/components/landing/photos"
import { Link, useRouter } from "@/lib/router"

/** Matches how a title becomes the event link: lowercase, dashes, 32 characters at most. */
function previewSlug(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 32) || "your-event"
  )
}

function Stepper({
  value,
  label,
  onDown,
  onUp,
  downOff,
  upOff,
  downLabel,
  upLabel,
  className,
}: {
  value: number
  label: string
  onDown: () => void
  onUp: () => void
  downOff?: boolean
  upOff?: boolean
  downLabel: string
  upLabel: string
  className: string
}) {
  return (
    <span aria-labelledby={label} className={className} role="group">
      <button aria-label={downLabel} className="i-step" disabled={downOff} onClick={onDown} type="button">
        <Minus aria-hidden="true" size={16} strokeWidth={2.4} />
      </button>
      <output aria-live="polite">{value}</output>
      <button aria-label={upLabel} className="i-step" disabled={upOff} onClick={onUp} type="button">
        <Plus aria-hidden="true" size={16} strokeWidth={2.4} />
      </button>
    </span>
  )
}

/* ---------- Create ---------- */

const COVERS: Array<[PhotoKey, string]> = [
  ["night", "Night market"],
  ["rooftop", "Rooftop film"],
  ["street", "Street party"],
  ["clay", "Pottery class"],
  ["sketch", "Sketch walk"],
]

export function CreateAndShareSections() {
  const { navigate } = useRouter()
  const [title, setTitle] = useState("Night Market After Dark")
  const [spots, setSpots] = useState(200)
  const [paid, setPaid] = useState(false)
  const [cover, setCover] = useState<PhotoKey>("night")

  const titleShown = title.trim() || "Your event name"
  const host = typeof window === "undefined" ? "ventra" : window.location.host
  const link = `${host}/e/${previewSlug(title)}`
  const priceShown = paid ? "NGN 5,000" : "Free entry"

  function publish(event: FormEvent) {
    event.preventDefault()
    navigate("/hosting/new")
  }

  return (
    <>
      <section aria-labelledby="k-title" className="i-sec" id="create">
        <div className="i-wrap">
          <div className="k-head">
            <h2 className="i-h2" id="k-title">
              Make the event page
              <br />
              in one sitting
            </h2>
            <p className="i-lede">
              Name, date, place, spots and price. The page and its link go live the moment you publish. Type a name below
              and watch the preview change.
            </p>
          </div>
          <div className="k-build">
            <form aria-label="Try the event form" className="k-form" onSubmit={publish}>
              <div className="i-field">
                <label htmlFor="k-name">Event name</label>
                <input id="k-name" maxLength={60} onChange={(event) => setTitle(event.target.value)} type="text" value={title} />
              </div>
              <div className="k-row k-keep">
                <div className="i-field">
                  <label htmlFor="k-date">Date</label>
                  <input id="k-date" readOnly type="text" value="Fri 28 Aug" />
                </div>
                <div className="i-field">
                  <label htmlFor="k-time">Starts</label>
                  <input id="k-time" readOnly type="text" value="6:30 PM" />
                </div>
              </div>
              <div className="i-field">
                <label htmlFor="k-venue">Venue</label>
                <input id="k-venue" readOnly type="text" value="Harbor Square, Lagos" />
              </div>
              <div className="k-row">
                <div className="k-group">
                  <span className="i-label" id="k-spots-label">
                    Spots
                  </span>
                  <Stepper
                    className="k-stepper"
                    downLabel="Ten fewer spots"
                    downOff={spots <= 10}
                    label="k-spots-label"
                    onDown={() => setSpots((value) => Math.max(10, value - 10))}
                    onUp={() => setSpots((value) => value + 10)}
                    upLabel="Ten more spots"
                    value={spots}
                  />
                </div>
                <div className="k-group">
                  <span className="i-label" id="k-price-label">
                    Price
                  </span>
                  <div aria-labelledby="k-price-label" className="i-segs" role="group">
                    <button aria-pressed={!paid} className={paid ? "i-seg" : "i-seg is-on"} onClick={() => setPaid(false)} type="button">
                      Free
                    </button>
                    <button aria-pressed={paid} className={paid ? "i-seg is-on" : "i-seg"} onClick={() => setPaid(true)} type="button">
                      Paid
                    </button>
                  </div>
                </div>
              </div>
              {paid ? (
                <div className="i-field">
                  <label htmlFor="k-price">Ticket price</label>
                  <input id="k-price" readOnly type="text" value="NGN 5,000" />
                </div>
              ) : null}
              <div className="k-group" style={{ gap: 8 }}>
                <span className="i-label" id="k-cover-label">
                  Cover photo
                </span>
                <div aria-labelledby="k-cover-label" className="k-picks" role="group">
                  {COVERS.map(([key, label]) => (
                    <button
                      aria-label={`Use the ${label.toLowerCase()} photo`}
                      aria-pressed={cover === key}
                      className={cover === key ? "k-pick is-on" : "k-pick"}
                      key={key}
                      onClick={() => setCover(key)}
                      type="button"
                    >
                      <img alt="" src={smallPhoto(key)} />
                    </button>
                  ))}
                </div>
              </div>
              <button className="i-btn i-btn-orange" style={{ width: "100%" }} type="submit">
                Publish event
              </button>
            </form>

            <div className="k-preview">
              <span className="i-label">What buyers see</span>
              <div className="k-card">
                <div className="k-media">
                  <img alt="" src={PHOTOS[cover]} />
                  <div className="k-scrim" />
                  <span className="i-glass">Fri 28 Aug, 6:30 PM</span>
                  <div className="k-media-text">
                    <p className="k-title">{titleShown}</p>
                    <span>Harbor Square, Lagos</span>
                  </div>
                </div>
                <div className="k-card-foot">
                  <span>{priceShown}</span>
                  <span className="i-status i-ready">{spots} spots</span>
                </div>
              </div>
              <div className="k-link">
                <LinkIcon aria-hidden="true" size={16} strokeWidth={2.2} />
                <span className="i-mono">{link}</span>
                <Link className="i-btn i-btn-orange" to="/hosting/new">
                  Get the link
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="s-title" className="s-sec i-dark">
        <div className="i-wrap">
          <div className="s-inner">
            <div className="i-copy">
              <h2 className="i-h2" id="s-title">
                One link.
                <br />
                Post it where your
                <br />
                people already are.
              </h2>
              <p className="s-lede">
                The link opens a page that works on any phone. Buyers book with a name and an email, so nobody drops off at
                a sign-up screen.
              </p>
              <ul aria-label="Places hosts share the link" className="s-places">
                {["Group chats", "Instagram bio", "Email list", "Printed posters"].map((place) => (
                  <li className="s-place" key={place}>
                    {place}
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden="true" className="s-stage">
              <div className="s-chat">
                <div className="s-chat-top">
                  <span className="s-avatar">SC</span>
                  <span className="s-chat-name">
                    <b>Saturday crew</b>
                    <span>6 people</span>
                  </span>
                </div>
                <div className="s-msgs">
                  <div className="s-in">who's free friday night?</div>
                  <div className="s-out">
                    {paid ? "this one, tickets are cheap" : "this one, it's free"}
                    <span className="s-unfurl">
                      <img alt="" src={smallPhoto(cover)} />
                      <span className="s-unfurl-text">
                        <b>{titleShown}</b>
                        <span className="i-mono">{link}</span>
                      </span>
                    </span>
                  </div>
                  <div className="s-in">booked 2, see you there</div>
                </div>
              </div>
              <div className="s-poster">
                <span className="s-poster-when">Fri 28 Aug · 6:30 PM</span>
                <span className="s-poster-title">{titleShown}</span>
                <span className="s-poster-foot">
                  <span>
                    Scan to
                    <br />
                    book a spot
                  </span>
                  <span className="s-poster-qr">
                    <svg height="76" shapeRendering="crispEdges" viewBox="-1 -1 31 31" width="76">
                      <path d={TICKET_QR_PATH} fill="#17231f" />
                    </svg>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

/* ---------- Dashboard ---------- */

type GuestStatus = "ready" | "scanned" | "cancelled"

const DASHBOARD = {
  night: {
    tab: "Night Market",
    capacity: 200,
    reserved: 148,
    orders: 71,
    money: "Free",
    moneyNote: "Free event, no fees",
    days: [9, 14, 12, 21, 26, 31, 35],
    recent: [
      ["Tolu Adeyemi", 2, "2 min ago"],
      ["Ada Okafor", 4, "9 min ago"],
      ["Kemi Bello", 1, "15 min ago"],
      ["Ifeanyi Obi", 2, "31 min ago"],
      ["Sade Lawal", 3, "48 min ago"],
    ],
    guests: [
      ["Tolu Adeyemi", "tolu@exa…", 2, "A1F4", "ready"],
      ["Ada Okafor", "ada.o@ex…", 4, "B7C2", "ready"],
      ["Kemi Bello", "kemi@exa…", 1, "C3D9", "scanned"],
      ["Ifeanyi Obi", "ife@exam…", 2, "D8E1", "ready"],
      ["Sade Lawal", "sade@exa…", 3, "E2F6", "cancelled"],
      ["Musa Ibrahim", "musa@exa…", 1, "F5A0", "ready"],
    ],
  },
  rooftop: {
    tab: "Rooftop Cinema",
    capacity: 60,
    reserved: 48,
    orders: 22,
    money: "NGN 384k",
    moneyNote: "48 tickets at NGN 8,000",
    days: [3, 5, 4, 7, 9, 11, 9],
    recent: [
      ["Chidi Nwosu", 2, "5 min ago"],
      ["Funmi Ade", 2, "22 min ago"],
      ["Bisi Martins", 1, "1 hr ago"],
      ["Zainab Yusuf", 4, "2 hr ago"],
      ["Emeka Eze", 2, "3 hr ago"],
    ],
    guests: [
      ["Chidi Nwosu", "chidi@ex…", 2, "G1H2", "ready"],
      ["Funmi Ade", "funmi@ex…", 2, "H3J4", "ready"],
      ["Zainab Yusuf", "zee@exam…", 4, "J5K6", "ready"],
      ["Emeka Eze", "emeka@ex…", 2, "K7L8", "ready"],
    ],
  },
} as const satisfies Record<
  string,
  {
    tab: string
    capacity: number
    reserved: number
    orders: number
    money: string
    moneyNote: string
    days: readonly number[]
    recent: readonly (readonly [string, number, string])[]
    guests: readonly (readonly [string, string, number, string, GuestStatus])[]
  }
>

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const GUEST_LABEL: Record<GuestStatus, string> = { ready: "Ready", scanned: "Scanned 7:42 PM", cancelled: "Cancelled" }
const plural = (count: number) => (count === 1 ? "1 ticket" : `${count} tickets`)

export function DashboardSection() {
  const [which, setWhich] = useState<keyof typeof DASHBOARD>("night")
  const [view, setView] = useState<"over" | "guests">("over")
  const data = DASHBOARD[which]
  const left = data.capacity - data.reserved
  const peak = Math.max(...data.days)

  return (
    <section aria-labelledby="h-title" className="i-sec" id="dashboard">
      <div className="i-wrap">
        <div className="k-head" style={{ marginBottom: 0 }}>
          <h2 className="i-h2" id="h-title">
            Watch the room fill
            <br />
            while you post
          </h2>
          <p className="i-lede">
            Reservations, spots left and who's coming, updated as people book. Switch events or open the guest list.
          </p>
        </div>
        <div className="h-frame">
          <div className="h-bar">
            <div aria-label="Event" className="i-segs" role="group">
              {(Object.keys(DASHBOARD) as Array<keyof typeof DASHBOARD>).map((key) => (
                <button
                  aria-pressed={which === key}
                  className={which === key ? "i-seg is-on" : "i-seg"}
                  key={key}
                  onClick={() => setWhich(key)}
                  type="button"
                >
                  {DASHBOARD[key].tab}
                </button>
              ))}
            </div>
            <div aria-label="View" className="i-segs" role="group">
              <button aria-pressed={view === "over"} className={view === "over" ? "i-seg is-on" : "i-seg"} onClick={() => setView("over")} type="button">
                Overview
              </button>
              <button
                aria-pressed={view === "guests"}
                className={view === "guests" ? "i-seg is-on" : "i-seg"}
                onClick={() => setView("guests")}
                type="button"
              >
                Guest list
              </button>
            </div>
          </div>

          {view === "over" ? (
            <>
              <div className="h-tiles">
                <div className="h-tile">
                  <span className="h-tile-label">Reserved</span>
                  <span className="h-num">{data.reserved}</span>
                  <span className="h-tile-note">of {data.capacity} spots</span>
                  <span aria-hidden="true" className="h-meter">
                    <span style={{ width: `${Math.round((data.reserved / data.capacity) * 100)}%` }} />
                  </span>
                </div>
                <div className="h-tile">
                  <span className="h-tile-label">Spots left</span>
                  <span className="h-num">{left}</span>
                  <span className="h-tile-note">{left <= 12 ? `Shows "${left} left" to buyers` : "Badge shows at 12 or fewer"}</span>
                </div>
                <div className="h-tile">
                  <span className="h-tile-label">Orders</span>
                  <span className="h-num">{data.orders}</span>
                  <span className="h-tile-note">{(data.reserved / data.orders).toFixed(1)} tickets per order on average</span>
                </div>
                <div className="h-tile">
                  <span className="h-tile-label">Ticket sales</span>
                  <span className="h-num">{data.money}</span>
                  <span className="h-tile-note">{data.moneyNote}</span>
                </div>
              </div>
              <div className="h-split">
                <div className="h-chart">
                  <div className="h-chart-head">
                    <b>Tickets reserved, last 7 days</b>
                    <span>Today in orange</span>
                  </div>
                  <div
                    aria-label={`Tickets reserved per day: ${data.days.map((value, index) => `${WEEK[index]} ${value}`).join(", ")}`}
                    className="h-bars"
                    role="img"
                  >
                    {data.days.map((value, index) => (
                      <div className="h-col" key={WEEK[index]}>
                        <b>{value}</b>
                        <i
                          className={index === data.days.length - 1 ? "is-today" : undefined}
                          style={{ height: `${Math.max(6, Math.round((value / peak) * 150))}px` }}
                        />
                        <span>{WEEK[index]}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="h-orders">
                  <b>Latest orders</b>
                  {data.recent.map(([name, qty, ago]) => (
                    <div className="h-order" key={name}>
                      <span className="h-avatar">
                        {name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                      <span className="h-order-text">
                        <b>{name}</b>
                        <span>{ago}</span>
                      </span>
                      <span className="i-status i-neutral">{plural(qty)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="h-table-box">
              <table className="h-table">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Tickets</th>
                    <th scope="col">Code</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.guests.map(([name, email, qty, code, status]) => (
                    <tr key={code}>
                      <td style={{ fontWeight: 700 }}>{name}</td>
                      <td style={{ color: "#5e6f68" }}>{email}</td>
                      <td>{qty}</td>
                      <td className="i-mono" style={{ fontSize: 12 }}>
                        {code}
                      </td>
                      <td>
                        <span className={`i-status i-${status}`}>{GUEST_LABEL[status]}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------- Door ---------- */

const SCANS = {
  ok: {
    label: "Valid ticket",
    status: "Admit 2",
    head: "Tolu Adeyemi",
    line: "Both tickets on this code are in. Wave them through.",
    code: "A1F4 · NIGHT MARKET",
    count: 98,
    bg: "#e4efc9",
    chip: { background: "#234528", color: "#fffdf7" },
  },
  used: {
    label: "Used twice",
    status: "Already scanned",
    head: "Scanned at 7:42 PM",
    line: "This code got in once already. Ask to see the booking email.",
    code: "C3D9 · NIGHT MARKET",
    count: 96,
    bg: "#fbe6c8",
    chip: { background: "#6b3d0a", color: "#fffdf7" },
  },
  gone: {
    label: "Cancelled",
    status: "Not valid",
    head: "Cancelled",
    line: "This booking was cancelled. The guest got an email about it.",
    code: "E2F6 · NIGHT MARKET",
    count: 96,
    bg: "#f8dcd6",
    chip: { background: "#7a2418", color: "#fffdf7" },
  },
}

export function DoorSection() {
  const [key, setKey] = useState<keyof typeof SCANS>("ok")
  const scan = SCANS[key]

  return (
    <section aria-labelledby="door-title" className="i-sec" id="door" style={{ background: "#fffdf7" }}>
      <div className="i-wrap">
        <div className="i-two flip">
          <div className="i-copy">
            <h2 className="i-h2" id="door-title">
              Check people in
              <br />
              at the door
            </h2>
            <p className="i-lede">Open the door view on your phone and point it at a ticket. Every code is signed and works once.</p>
            <ul className="i-facts">
              <Fact icon={<Check size={16} strokeWidth={2.4} />}>
                Green means let them in. The count at the top goes up by the tickets on that code.
              </Fact>
              <Fact icon={<Clock size={16} strokeWidth={2.4} />}>A screenshot passed to a friend shows when the code was first scanned.</Fact>
              <Fact icon={<X size={16} strokeWidth={2.4} />}>Cancelled tickets come up red, so nobody argues at the door.</Fact>
            </ul>
            <div className="d-try-group">
              <span className="i-label" id="d-try-label">
                Try a scan
              </span>
              <div aria-labelledby="d-try-label" className="d-tries" role="group">
                {(Object.keys(SCANS) as Array<keyof typeof SCANS>).map((option) => (
                  <button
                    aria-pressed={key === option}
                    className={key === option ? "d-try is-on" : "d-try"}
                    key={option}
                    onClick={() => setKey(option)}
                    type="button"
                  >
                    {SCANS[option].label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="d-panel">
            <div aria-label={`Door scanner showing: ${scan.status}, ${scan.head}`} className="d-phone" role="img">
              <div className="d-screen">
                <span className="d-island" />
                <div className="d-top">
                  <span className="d-top-name">
                    <b>Door</b>
                    <span>Night Market After Dark</span>
                  </span>
                  <span className="d-count">{scan.count} / 148 in</span>
                </div>
                <div className="d-view">
                  <span className="d-corner d-tl" />
                  <span className="d-corner d-tr" />
                  <span className="d-corner d-bl" />
                  <span className="d-corner d-br" />
                  <svg aria-hidden="true" shapeRendering="crispEdges" viewBox="-1 -1 31 31">
                    <path d={TICKET_QR_PATH} fill="#fffdf7" />
                  </svg>
                </div>
                <div className="d-result" style={{ background: scan.bg }}>
                  <span className="i-status" style={scan.chip}>
                    {scan.status}
                  </span>
                  <b>{scan.head}</b>
                  <span>{scan.line}</span>
                  <span className="i-mono">{scan.code}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Rules ---------- */

function Switch({ on, labelId, onToggle }: { on: boolean; labelId: string; onToggle: () => void }) {
  return (
    <button aria-checked={on} aria-labelledby={labelId} className="s-switch" onClick={onToggle} role="switch" type="button">
      <span className="s-track" />
    </button>
  )
}

export function RulesSection() {
  const [bot, setBot] = useState(true)
  const [showLeft, setShowLeft] = useState(true)
  const [max, setMax] = useState(10)

  return (
    <section aria-labelledby="r-title" className="i-sec" id="rules">
      <div className="i-wrap">
        <div className="i-two flip" style={{ alignItems: "start" }}>
          <div className="i-copy">
            <h2 className="i-h2" id="r-title">
              Rules you set once
            </h2>
            <p className="i-lede">Pick how booking works for this event. Change your mind later and the page updates for everyone.</p>
          </div>
          <div aria-label="Example event settings" className="r-card" role="group">
            <div className="r-row">
              <span className="r-text">
                <b id="r-bot">Bot check at checkout</b>
                <span>Stops scalper scripts from grabbing every spot.</span>
              </span>
              <Switch labelId="r-bot" on={bot} onToggle={() => setBot((value) => !value)} />
            </div>
            <div className="r-row">
              <span className="r-text">
                <b id="r-left">Show spots left</b>
                <span>Buyers see a "12 left" badge once you're nearly full.</span>
              </span>
              <Switch labelId="r-left" on={showLeft} onToggle={() => setShowLeft((value) => !value)} />
            </div>
            <div className="r-row">
              <span className="r-text">
                <b id="r-max">Most tickets in one order</b>
                <span>Lets one person book for the whole group.</span>
              </span>
              <Stepper
                className="r-stepper"
                downLabel="Lower the limit"
                downOff={max <= 1}
                label="r-max"
                onDown={() => setMax((value) => Math.max(1, value - 1))}
                onUp={() => setMax((value) => Math.min(20, value + 1))}
                upLabel="Raise the limit"
                upOff={max >= 20}
                value={max}
              />
            </div>
            <div className="r-row">
              <span className="r-text">
                <b>Cancel the event</b>
                <span>Every ticket switches to "Cancelled by host" and each guest gets an email.</span>
              </span>
              <span className="r-danger">Cancel event</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
