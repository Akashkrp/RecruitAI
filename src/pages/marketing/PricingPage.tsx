import { PricingCards } from "@/components/marketing/PricingCards"
import { FaqSection } from "@/components/marketing/FaqSection"
import { CtaBanner } from "@/components/marketing/CtaBanner"

export function PricingPage() {
  return (
    <div className="w-full flex-col flex overflow-hidden pt-12">
      <div className="max-w-4xl mx-auto text-center px-6 mb-8">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
          Invest in Autonomous Growth
        </h1>
        <p className="text-lg md:text-xl text-slate-600">
          Scale your hiring capability infinitely. Only pay for the tools and seats you actually need.
        </p>
      </div>

      <PricingCards />
      <FaqSection />
      <CtaBanner />
    </div>
  )
}
