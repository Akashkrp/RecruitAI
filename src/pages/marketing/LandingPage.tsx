import { Hero } from "@/components/marketing/Hero"
import { FeatureGrid } from "@/components/marketing/FeatureGrid"
import { WorkflowStrip } from "@/components/marketing/WorkflowStrip"
import { PricingCards } from "@/components/marketing/PricingCards"
import { FaqSection } from "@/components/marketing/FaqSection"
import { CtaBanner } from "@/components/marketing/CtaBanner"

export function LandingPage() {
  return (
    <div className="w-full flex-col flex overflow-hidden">
      <Hero />
      <FeatureGrid />
      <WorkflowStrip />
      <PricingCards />
      <FaqSection />
      <CtaBanner />
    </div>
  )
}
