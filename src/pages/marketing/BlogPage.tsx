import { Link } from "@tanstack/react-router"
import { ArrowRight, Calendar } from "lucide-react"
import { CtaBanner } from "@/components/marketing/CtaBanner"

const blogPosts = [
  {
    category: "Engineering",
    title: "Architecting Sub-600ms AI Voice Pipelines for Technical Screening",
    description: "How we circumvented standard STT-LLM-TTS latency bottlenecks to deliver conversational fluidity in automated headhunting calls.",
    date: "Oct 24, 2026",
    slug: "sub-600ms-ai-voice-pipelines",
  },
  {
    category: "Product",
    title: "Why Traditional CRM Databases Fail Modern Headhunters",
    description: "Static candidate data is dead. Discover how continuous scraping and real-time LLM query layers are replacing boolean searches.",
    date: "Oct 12, 2026",
    slug: "traditional-crms-fail",
  },
  {
    category: "Compliance",
    title: "Navigating AI Headhunting Laws: A SOC2 Perspective",
    description: "A deep dive into GDPR and CCPA considerations when deploying autonomous voice models to contact European candidates.",
    date: "Sep 28, 2026",
    slug: "ai-headhunting-compliance",
  }
]

export function BlogPage() {
  return (
    <div className="w-full flex-col flex overflow-hidden">
      <div className="w-full text-center py-24 px-6 bg-slate-900 border-b border-slate-800 text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-900 to-slate-900" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            The Sovereign Intel
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
            Essays on autonomous systems, AI engineering, and the inevitable future of algorithmic recruitment.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <Link 
            key={post.slug} 
            to={`/blog/$slug`} 
            params={{ slug: post.slug }}
            className="flex flex-col group"
          >
            <div className="w-full aspect-[16/10] bg-slate-100 rounded-3xl mb-6 overflow-hidden border border-slate-200/60 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50 to-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            
            <div className="flex items-center gap-3 text-sm text-slate-500 mb-3 font-medium">
              <span className="text-indigo-600 font-semibold tracking-wide uppercase text-xs">{post.category}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
            </div>
            
            <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
              {post.title}
            </h3>
            
            <p className="text-slate-600 mb-6 line-clamp-3">
              {post.description}
            </p>
            
            <div className="mt-auto flex items-center font-semibold text-indigo-600 text-sm gap-1 group-hover:gap-2 transition-all">
              Read Article <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        ))}
      </div>

      <CtaBanner />
    </div>
  )
}
