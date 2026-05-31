import { HomeHero } from "@/components/home/home-hero"
import { HomeServices } from "@/components/home/home-services"
import { HomeFeature } from "@/components/home/home-feature"
import { HomeInsights } from "@/components/home/home-insights"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { CtaBand } from "@/components/cta-band"

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServices />
      <HomeFeature />
      <CaseStudiesSection />
      <HomeInsights />
      <CtaBand />
    </>
  )
}
