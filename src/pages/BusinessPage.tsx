import "@/components/landing/landing.css"
import { FaqSection } from "@/components/home/FaqSection"
import { CreateAndShareSections, DashboardSection, DoorSection, RulesSection } from "@/components/landing/BusinessSections"
import { CalendarHero } from "@/components/landing/Heroes"
import { EndBand, LandingFooter } from "@/components/landing/LandingChrome"
import { WaitlistSection } from "@/components/landing/WaitlistSection"

/** Ventra for hosts: make the page, share one link, watch it fill, scan people in. */
export function BusinessPage() {
  return (
    <div className="lp lp-biz" id="top">
      <main>
        <CalendarHero />
        <CreateAndShareSections />
        <DashboardSection />
        <DoorSection />
        <RulesSection />
        <FaqSection />
        <WaitlistSection audience="business" />
        <EndBand
          body="Make the page, share the link, and scan people in. Free events cost nothing to run."
          photos={["clay", "rooftop", "sketch"]}
          primary={{ to: "/hosting/new", label: "Create event" }}
          secondary={{ to: "#dashboard", label: "See the dashboard" }}
          title={
            <>
              Your plan could be
              <br />
              live tonight
            </>
          }
        />
      </main>
      <LandingFooter
        links={[
          { to: "/hosting/new", label: "Create an event" },
          { to: "/hosting", label: "Dashboard" },
          { to: "/check-in", label: "Door check-in" },
          { to: "/terms", label: "Terms" },
          { to: "/privacy", label: "Privacy" },
        ]}
      />
    </div>
  )
}
