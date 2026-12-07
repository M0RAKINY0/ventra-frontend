import { ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { useEffect, useRef, useState, type CSSProperties } from "react"
import { LandingNav, NavTo } from "@/components/landing/LandingChrome"
import { smallPhoto, type PhotoKey } from "@/components/landing/photos"

/** Page width without the scrollbar. Also updates when a scrollbar appears, which fires no resize event. */
function useWindowWidth(): number {
  const [width, setWidth] = useState(() => (typeof window === "undefined" ? 1440 : document.documentElement.clientWidth))
  useEffect(() => {
    const root = document.documentElement
    const update = () => setWidth(root.clientWidth)
    update()
    window.addEventListener("resize", update)
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update)
    observer?.observe(root)
    return () => {
      window.removeEventListener("resize", update)
      observer?.disconnect()
    }
  }, [])
  return width
}

const prefersStill = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false

/* ---------- Individual: photo cards riding a wave ---------- */

// Wave measured from the design: crest at x 261 (y 216), trough at x 1112 (y 541), in a 1440 wide hero.
function pose(t: number): string {
  const x = -360 + 2160 * t
  const k = (2 * Math.PI) / 1702
  const y = 378.5 - 162.5 * Math.cos(k * (x - 261))
  const angle = (Math.atan(162.5 * k * Math.sin(k * (x - 261))) * 180) / Math.PI
  return `translate3d(${(x - 125).toFixed(2)}px, ${(y - 125).toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg)`
}

const WAVE_FRAMES = Array.from({ length: 145 }, (_, step) => ({ transform: pose(step / 144), offset: step / 144 }))
const WAVE_CARDS: PhotoKey[] = ["night", "street", "rooftop", "clay", "sketch", "night", "street", "rooftop"]
const WAVE_MS = 26_000

export function WaveHero() {
  const width = useWindowWidth()
  const cardRefs = useRef<Array<HTMLDivElement | null>>([])
  const scale = width <= 760 ? 0.5 : width / 1440

  useEffect(() => {
    if (prefersStill()) return
    const count = WAVE_CARDS.length
    const animations = cardRefs.current.map((card, index) => {
      if (!card?.animate) return null
      const animation = card.animate(WAVE_FRAMES, { duration: WAVE_MS, iterations: Infinity, easing: "linear" })
      animation.currentTime = (index / count) * WAVE_MS
      return animation
    })
    return () => animations.forEach((animation) => animation?.cancel())
  }, [])

  return (
    <section aria-labelledby="v-hero-title" className="v-hero">
      <LandingNav audience="individual" />
      <div aria-hidden="true" className="v-band" style={{ transform: `scale(${scale.toFixed(4)})` }}>
        {WAVE_CARDS.map((key, index) => (
          <div
            className="v-card"
            key={index}
            ref={(element) => {
              cardRefs.current[index] = element
            }}
            style={{ transform: pose(index / WAVE_CARDS.length) }}
          >
            <img alt="" decoding="async" src={smallPhoto(key)} />
          </div>
        ))}
      </div>
      <h1 className="v-h1 lp-display" id="v-hero-title">
        Your next
        <br />
        night out
      </h1>
      <p className="v-p">
        Markets, rooftop films, workshops and street parties near you. Grab a ticket with a name and an email. No account
        needed.
      </p>
      <div className="v-cta">
        <a className="lp-hero-cta" href="#browse">
          Browse events
        </a>
      </div>
    </section>
  )
}

/* ---------- Business: a calendar with events pinned to it ---------- */

const DAY_LABELS = ["24", "25", "26", "27", "28", "29", "30", "31", "1 Sep", "2", "3", "4", "5", "6"]
const BUSY_DAYS = new Set([4, 5, 6, 12, 13])
const COL_WIDTH = 804 / 7

function pinAt(dayIndex: number, rotate: number, dy: number, delay: number): CSSProperties {
  const col = dayIndex % 7
  const row = Math.floor(dayIndex / 7)
  return {
    "--r": `${rotate}deg`,
    left: `${(col * COL_WIDTH + COL_WIDTH / 2 - 75).toFixed(1)}px`,
    top: `${row * 248 + 40 + dy}px`,
    animationDelay: `${delay}ms`,
  } as CSSProperties
}

const PINNED: Array<{ title: string; meta: string; photo: PhotoKey; style: CSSProperties }> = [
  { title: "Night Market After Dark", meta: "Fri 28 Aug, 6:30 PM", photo: "night", style: pinAt(4, -7, 6, 120) },
  { title: "Rooftop Cinema: Sunlit", meta: "Sat 29 Aug, 7:00 PM", photo: "rooftop", style: pinAt(5, 5, 22, 260) },
  { title: "Clay After Hours", meta: "Sun 30 Aug, 11:00 AM", photo: "clay", style: pinAt(6, -3, 0, 400) },
  { title: "Street Sessions", meta: "Sat 5 Sep, 4:00 PM", photo: "street", style: pinAt(12, -5, 10, 540) },
  { title: "Draw the City", meta: "Sun 6 Sep, 9:00 AM", photo: "sketch", style: pinAt(13, 6, 2, 680) },
]

export function CalendarHero() {
  const width = useWindowWidth()
  const available = width <= 760 ? width - 40 : width * 0.5
  const scale = Math.min(1.05, available / 860)

  return (
    <section aria-labelledby="c-hero-title" className="c-hero">
      <LandingNav audience="business" />
      <div className="c-wrap">
        <div className="c-text">
          <h1 className="c-h1 lp-display" id="c-hero-title">
            Get on
            <br />
            their
            <br />
            calendar
          </h1>
          <p className="c-p">
            Create an event, get one link and post it anywhere. Buyers grab a ticket with a name and an email. No account
            needed.
          </p>
          <div className="c-actions">
            <a className="lp-hero-cta" href="#create">
              Create event
            </a>
            <NavTo className="lp-hero-ghost" to="/events">
              Browse events
            </NavTo>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="c-cal-holder"
          style={{ width: `${Math.round(860 * scale)}px`, height: `${Math.round(650 * scale)}px` }}
        >
          <div className="c-cal" style={{ transform: `scale(${scale.toFixed(4)})` }}>
            <div className="c-sheet">
              <div className="c-sheet-head">
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span className="c-range">Aug 24 to Sep 6</span>
                  <span className="c-count">5 events</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span className="c-arrow">
                    <ChevronLeft size={16} strokeWidth={2.4} />
                  </span>
                  <span className="c-arrow">
                    <ChevronRight size={16} strokeWidth={2.4} />
                  </span>
                </div>
              </div>
              <div className="c-week">
                {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
              <div className="c-board">
                <div className="c-days">
                  {DAY_LABELS.map((label, index) => (
                    <div
                      className={`c-day${index % 7 >= 5 ? " is-weekend" : ""}${BUSY_DAYS.has(index) ? " is-busy" : ""}`}
                      key={label}
                    >
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
                <div className="c-slot">
                  <span className="c-slot-plus">
                    <Plus size={18} strokeWidth={2.6} />
                  </span>
                  <span>
                    Your
                    <br />
                    event
                  </span>
                </div>
                {PINNED.map((event) => (
                  <div className="c-polaroid" key={event.title} style={event.style}>
                    <span className="c-pin" />
                    <img alt="" decoding="async" src={smallPhoto(event.photo)} />
                    <div className="c-polaroid-text">
                      <b>{event.title}</b>
                      <span>{event.meta}</span>
                    </div>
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
