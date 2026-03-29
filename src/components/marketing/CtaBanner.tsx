import { Link } from "@tanstack/react-router"
import { ArrowRight } from "lucide-react"

export function CtaBanner() {
  return (
    <section className="py-24 bg-indigo-950 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/50 to-purple-900/50 mix-blend-multiply opacity-50" />
      <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 blur-[100px] rounded-full" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Ready to put your hiring <br className="hidden md:block"/> on autopilot?
        </h2>
        <p className="text-lg text-indigo-200 mb-10 max-w-2xl leading-relaxed">
          Join 500+ forward-thinking teams scaling their technical recruitment 10x faster without expanding their hiring headcount.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            to="/auth/signup" 
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-indigo-950 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-xl"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link 
            to="/pricing" 
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-indigo-400/30 text-white rounded-xl font-semibold hover:bg-indigo-900/50 transition-all backdrop-blur-sm"
          >
            View Pricing
          </Link>
        </div>
      </div>
    </section>
  )
}
