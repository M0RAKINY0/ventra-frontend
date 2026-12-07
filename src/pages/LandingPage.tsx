import "@/components/landing/landing.css"
import { GlobeSection } from "@/components/home/GlobeSection"
import { WaveHero } from "@/components/landing/Heroes"
import { CheckoutSection, BrowseSection, FindTicketsSection, TicketSection } from "@/components/landing/IndividualSections"
import { EndBand, LandingFooter } from "@/components/landing/LandingChrome"
import { WaitlistSection } from "@/components/landing/WaitlistSection"
import { demoEvents } from "@/data/events"

/** Ventra for people going out. The Business page lives at /business. */
export function LandingPage() {
  return (
    <div className="lp" id="top">
      <main>
        <WaveHero />
        <BrowseSection />
        <GlobeSection events={demoEvents} />
        <CheckoutSection />
        <TicketSection />
        <FindTicketsSection />
        <WaitlistSection audience="individual" />
        <EndBand
          body="Pick one, book it with a name and an email, and you're done before the group chat agrees on a time."
          photos={["sketch", "night", "street"]}
          primary={{ to: "/events", label: "Browse events" }}
          secondary={{ to: "#find-tickets", label: "Find my tickets" }}
          title={
            <>
              This weekend's plans
              <br />
              are already up
            </>
          }
        />
      </main>
      <LandingFooter
        links={[
          { to: "/events", label: "Browse events" },
          { to: "/find-tickets", label: "Find my tickets" },
          { to: "/business", label: "Host an event" },
          { to: "/terms", label: "Terms" },
          { to: "/privacy", label: "Privacy" },
        ]}
      />
    </div>
  )
}
