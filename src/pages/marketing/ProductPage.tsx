import { SearchIcon, Laptop, Mic, Fingerprint } from "lucide-react"
import { ProductSection } from "@/components/marketing/ProductSection"
import { CtaBanner } from "@/components/marketing/CtaBanner"

const productData = [
  {
    title: "Autonomous Web Scraper",
    description: "RecruitAI unleashes headless browser swarms that systematically crawl LinkedIn, GitHub, StackOverflow, and niche forums, feeding raw talent directly into your funnel 24/7.",
    features: [
      "Bypass Captchas and authentication natively.",
      "Automatically map nested JSON profile structures into normalized candidate records.",
      "Enrich missing emails via integrated waterfall providers."
    ],
    icon: SearchIcon,
    imagePlaceholder: "Scraping Engine Data Feed",
    reversed: false,
  },
  {
    title: "Neural CRM & Pipeline",
    description: "Ditch the static spreadsheets. A fully interconnected command center tracking talent pools with real-time match scoring and automated pipeline transitioning.",
    features: [
      "Intelligent Match Scores assessing structural fit against the Job Description.",
      "Multi-dimensional sorting (by proximity, salary expectation, technical alignment).",
      "Automated rejection and progression notifications."
    ],
    icon: Laptop,
    imagePlaceholder: "CRM Kanban Interface",
    reversed: true,
  },
  {
    title: "AI Voice Interviewer",
    description: "Launch thousands of concurrent hyper-realistic technical phone screens. Our ultra-low latency models assess tone, technical competence, and behavioral alignment.",
    features: [
      "Sub-600ms latency for conversational fluidity.",
      "Aggressive, Standard, or Conversational modes depending on outbound strategy.",
      "Post-call AI Scorecards generated instantly with stamped reasoning."
    ],
    icon: Mic,
    imagePlaceholder: "Live Voice Agent Dashboard",
    reversed: false,
  },
  {
    title: "Voice Cloning Engine",
    description: "Stop relying on mundane automated emails. Synthesize your founders' actual voices to leave personalized voicemails for high-leverage passive targets.",
    features: [
      "Requires less than 3 minutes of training audio.",
      "Dynamic variable injection (Name, Target Company, Role) into audio streams.",
      "99% human-fidelity bypassing standard automated defenses."
    ],
    icon: Fingerprint,
    imagePlaceholder: "Voice Profile Configuration",
    reversed: true,
  }
]

export function ProductPage() {
  return (
    <div className="w-full flex-col flex overflow-hidden">
      <div className="w-full text-center py-20 px-6 bg-slate-50 border-b border-slate-200">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
          The Sovereign Product Hub
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
          Deep-dive into the four critical pillars composing our autonomous ecosystem.
        </p>
      </div>

      <div className="bg-white">
        {productData.map((section, idx) => (
          <ProductSection key={idx} {...section} />
        ))}
      </div>

      <CtaBanner />
    </div>
  )
}
