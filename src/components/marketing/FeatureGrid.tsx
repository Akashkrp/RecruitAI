import { motion } from "framer-motion"
import { SearchIcon, Laptop, Mic, Fingerprint } from "lucide-react"

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
}

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export function FeatureGrid() {
  return (
    <section id="product" className="py-24 bg-slate-900 px-6 text-white relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-50"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">The Sovereign Infrastructure</h2>
          <p className="text-slate-400 text-lg">Four mission-critical modular systems combining seamlessly into one autonomous ecosystem.</p>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Pillar 1 */}
          <motion.div variants={fadeIn} className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-indigo-500/50 transition-colors group">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 text-indigo-400 group-hover:scale-110 transition-transform">
              <SearchIcon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Autonomous Scraper</h3>
            <p className="text-slate-400 leading-relaxed text-sm">Proprietary head-hunting engine that crawls LinkedIn, GitHub, and niche forums to scrape dynamic profiles directly into the CRM without manual data entry.</p>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div variants={fadeIn} className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-blue-500/50 transition-colors group">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
              <Laptop className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Neural CRM</h3>
            <p className="text-slate-400 leading-relaxed text-sm">Beyond a simple database. A command center with an LLM-powered query layer for full pipeline management, scoring propensity to switch in real-time.</p>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div variants={fadeIn} className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-purple-500/50 transition-colors group">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">AI Voice Agent</h3>
            <p className="text-slate-400 leading-relaxed text-sm">Ultra-low latency AI recruiters that conduct initial screenings. Equipped with 3 calling modes: Technical, Cultural, and Aggressive Headhunting.</p>
          </motion.div>

          {/* Pillar 4 */}
          <motion.div variants={fadeIn} className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-emerald-500/50 transition-colors group">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
              <Fingerprint className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Voice Cloning Engine</h3>
            <p className="text-slate-400 leading-relaxed text-sm">Scale your founders. Clone your CXO's voice to personally invite high-value candidates to interview—at a massive, personalized scale.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
