import { Link } from "@tanstack/react-router"
import { Calendar, ChevronLeft } from "lucide-react"

export function BlogPostPage() {
  return (
    <article className="w-full flex-col flex overflow-hidden pt-24 pb-32">
      <div className="max-w-3xl mx-auto px-6 w-full">
        {/* Back Link */}
        <Link 
          to="/blog" 
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 mb-10 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Blog
        </Link>
        
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 text-sm text-slate-500 mb-6 font-medium">
            <span className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide uppercase">Engineering</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Oct 24, 2026</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-6">
            Architecting Sub-600ms AI Voice Pipelines for Technical Screening
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed mb-8">
            How we circumvented standard STT-LLM-TTS latency bottlenecks to deliver conversational fluidity in automated headhunting calls.
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 border border-slate-300"></div>
            <div>
              <p className="font-semibold text-slate-900 text-sm">Alexander Vance</p>
              <p className="text-xs text-slate-500">Lead AI Telephony Engineer</p>
            </div>
          </div>
        </div>

        {/* Content Body Placeholder */}
        <div className="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-indigo-600 prose-img:rounded-2xl">
          <div className="w-full aspect-video bg-slate-100 border border-slate-200 rounded-3xl mb-12 flex items-center justify-center">
            <span className="text-slate-400 font-mono text-sm">[System Architecture Diagram]</span>
          </div>
          <p>
            When we set out to build the AI Voice Interviewer for RecruitAI, we knew the single biggest metric for success wasn't the LLM's reasoning capability—it was **latency**. Human conversation flows at a specific cadence. Any response delay exceeding 800 milliseconds immediately breaks the illusion of continuity and forces candidates to drop the call or pause uncomfortably.
          </p>
          <h3>The Challenge with Standard STT-LLM-TTS</h3>
          <p>
            The naive approach to building voice bots involves a rigid waterfall mechanism: Speech-to-Text (STT) transcribe, send full query to an LLM, wait for a complete sentence generation, and pipe that into Text-to-Speech (TTS). On a good day, this pipeline clocks in at 2.5 seconds. Unacceptable for a recruiter conducting a high-stakes cultural interview.
          </p>
          <h3>Streaming Tokens directly into Neural Voco-ders</h3>
          <p>
            Our breakthrough came when we realized we didn't need to wait for semantic closure. By mapping predictive token streams directly...
          </p>
          <div className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 my-8">
            <p className="m-0 font-semibold text-indigo-900 text-base">To read the full technical breakdown, check out our engineering newsletter.</p>
          </div>
        </div>
      </div>
    </article>
  )
}
