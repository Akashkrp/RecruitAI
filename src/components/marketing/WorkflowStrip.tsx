import { motion } from "framer-motion"

export function WorkflowStrip() {
  const steps = [
    'Sourcing', 
    'Matching', 
    'Outreach', 
    'Calling', 
    'AI Evaluation', 
    'Scheduling', 
    'Analytics'
  ]

  return (
    <section id="workflow" className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-slate-900">The Autonomous Timeline</h2>
          <p className="text-slate-600 text-lg">How we convert a web search into a hired candidate with zero input.</p>
        </div>

        <div className="relative">
          {/* Desktop Horizontal Line */}
          <div className="hidden md:block absolute top-[28px] left-0 w-full h-[2px] bg-slate-100 -z-10" />
          {/* Mobile Vertical Line */}
          <div className="md:hidden absolute top-0 left-[28px] w-[2px] h-full bg-slate-100 -z-10" />

          <div className="flex flex-col md:flex-row gap-8 md:gap-4 justify-between">
            {steps.map((step, idx) => (
              <motion.div 
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative flex md:flex-col items-center gap-6 md:gap-4 flex-1 group"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-slate-50 border-4 border-white shadow-md flex items-center justify-center font-bold text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors z-10 flex-shrink-0">
                  {idx + 1}
                </div>
                <div className="md:text-center pt-2 md:pt-0">
                  <h4 className="font-bold text-slate-900 text-sm md:text-base leading-tight">{step}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
