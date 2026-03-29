import { Link } from "@tanstack/react-router"
import { motion } from "framer-motion"
import { ArrowRight, PlayCircle } from "lucide-react"
import mockupImg from "@/assets/hero-mockup.png"

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export function Hero() {
  return (
    <section className="relative pt-24 pb-16 lg:pt-36 lg:pb-24 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-indigo-600/10 blur-[100px] rounded-full -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/50 text-indigo-700 text-sm font-semibold mb-8"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
        </span>
        RecruitAI Enterprise v2.0 Live
      </motion.div>
      
      <motion.h1 
        className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.05] mb-8"
        {...fadeIn}
      >
        End-to-End Autonomous <br className="hidden md:block"/> Recruitment Platform
      </motion.h1>
      
      <motion.p 
        className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Zero human involvement from sourcing to screening. Deploy AI voice agents to autonomously interview and rank the top 1% of talent while you sleep.
      </motion.p>
      
      <motion.div 
        className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mb-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Link to="/auth/login" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-950 text-white rounded-xl font-semibold hover:bg-black transition-all shadow-lg shadow-indigo-900/20 hover:shadow-indigo-900/40">
          Get Started
          <ArrowRight className="w-4 h-4" />
        </Link>
        <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-all shadow-sm group">
          <PlayCircle className="w-5 h-5 text-indigo-600 group-hover:scale-110 transition-transform" />
          Watch Demo
        </button>
      </motion.div>

      {/* Hero Mockup */}
      <motion.div 
        className="w-full max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-indigo-900/10 border border-slate-200/50 bg-white"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <img 
          src={mockupImg} 
          alt="RecruitAI CRM Dashboard Mockup" 
          className="w-full h-auto object-cover object-top"
        />
      </motion.div>
    </section>
  )
}
