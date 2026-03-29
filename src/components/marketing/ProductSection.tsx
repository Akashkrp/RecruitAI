import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"

export interface ProductSectionProps {
  title: string
  description: string
  features: string[]
  icon: LucideIcon
  imagePlaceholder: string
  reversed?: boolean
}

export function ProductSection({ title, description, features, icon: Icon, imagePlaceholder, reversed = false }: ProductSectionProps) {
  return (
    <section className="py-24 px-6 border-b border-slate-100 last:border-0 overflow-hidden">
      <div className={`max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 ${reversed ? 'md:flex-row-reverse' : ''}`}>
        
        {/* Content Side */}
        <motion.div 
          initial={{ opacity: 0, x: reversed ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex-1 space-y-8"
        >
          <div className="w-16 h-16 bg-indigo-50 border border-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 shadow-sm">
            <Icon className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {title}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
            {description}
          </p>
          <ul className="space-y-4 max-w-lg">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-4">
                <div className="mt-1 w-6 h-6 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0 shadow-sm">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <span className="text-slate-700 font-medium leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Mockup Side */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 w-full"
        >
          <div className="aspect-[4/3] rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 shadow-xl overflow-hidden flex flex-col items-center justify-center p-8 text-center text-slate-400 font-semibold font-mono text-sm leading-relaxed relative group transition-all hover:border-indigo-400 hover:bg-indigo-50/30">
            <span className="text-indigo-400 mb-2 opacity-50 group-hover:opacity-100 transition-opacity">
              <Icon className="w-12 h-12" />
            </span>
            {imagePlaceholder} UI <br/> Awaiting Phase 7 Screenshots
          </div>
        </motion.div>
        
      </div>
    </section>
  )
}
