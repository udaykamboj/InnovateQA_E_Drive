import { Navbar } from "@/components/layout/Header"
import { Footerdemo as Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/landing/Hero"
import { FeaturesGrid } from "@/components/landing/FeaturesGrid"
import { EventsSection } from "@/components/landing/EventsSection"
import { SpeakersGallery } from "@/components/landing/SpeakersGallery"
import { CTASection } from "@/components/landing/Cta"
import eventsData from "@/data/events.json"
import speakersData from "@/data/speakers-2025.json"
import homeContent from "@/data/home-content.json"
import type { Event } from "@/types"
import { genPageMetadata } from "@/lib/seo"
import siteMetadata from "@/data/siteMetadata"

export const metadata = genPageMetadata({
  title: "Home",
  description: (homeContent as any)?.hero?.subtitle || siteMetadata.description,
  image: siteMetadata.socialBanner,
  canonical: siteMetadata.siteUrl,
})

export default function HomePage() {
  const upcomingEvents = ((eventsData || []) as any as Event[]).filter((e) => e.status === "upcoming").slice(0, 2)
  const nextEvent = upcomingEvents[0]
  const featuredSpeakers = (speakersData || []).slice(0, 6)
  const hero = (homeContent as any).hero
  const cta = (homeContent as any).cta

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero
        title={["Innovate", "QA", "Events"]}
        subtitle={hero.subtitle}
        eventTitle={nextEvent ? `Get Ready for ${nextEvent.title}!` : undefined}
        eventDate={nextEvent?.date}
        primaryCTA={{
          text: hero.cta.primary.text,
          href: hero.cta.primary.href,
        }}
        secondaryCTA={{
          text: hero.cta.secondary.text,
          href: hero.cta.secondary.href,
        }}
        newsletterText="Sign up for newsletter and events updates!"
        showScrollIndicator={true}
      />
      <FeaturesGrid />
      <EventsSection events={upcomingEvents} />
      <SpeakersGallery speakers={featuredSpeakers} />
      <CTASection
        badge={{
          text: "Join Us Today",
        }}
        title={cta.title}
        description={cta.description}
        action={{
          text: cta.button.text,
          href: cta.button.href,
          variant: "default",
        }}
        withGlow={true}
      />
      <Footer />
    </div>
  )
}
