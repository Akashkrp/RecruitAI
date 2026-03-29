import * as React from "react"
import { motion } from "framer-motion"
import { CheckCircle2, Building, Users, Fingerprint } from "lucide-react"
import { Button } from "@/components/common/Button"

export function PricingCards() {
  const [isAnnual, setIsAnnual] = React.useState(true)

  return (
    <section id="pricing" className="py-24 bg-slate-50 px-6 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-slate-900">Transparent Pricing</h2>
          <p className="text-slate-600 text-lg mb-8">Predictable monthly per-user plans tailored for scaling teams.</p>
          
          {/* Annual/Monthly Toggle */}
          <div className="flex items-center gap-3 bg-slate-200/50 p-1.5 rounded-xl">
            <button 
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${!isAnnual ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${isAnnual ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Annually <span className="ml-1 text-xs text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-full">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-center mt-12">
          {/* Starter */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col h-full"
          >
            <h3 className="text-xl font-bold text-slate-900">Starter</h3>
            <div className="my-6">
              <span className="text-4xl font-black tracking-tight text-slate-900">${isAnnual ? '39' : '49'}</span>
              <span className="text-slate-500 font-medium">/user/mo</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex gap-3 text-slate-600 text-sm"><CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" /> 500 candidate imports</li>
              <li className="flex gap-3 text-slate-600 text-sm"><CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" /> 200 WhatsApp messages</li>
              <li className="flex gap-3 text-slate-600 text-sm"><CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0" /> 10 AI Voice Minutes</li>
            </ul>
            <Button variant="secondary" className="w-full">Start Trial</Button>
          </motion.div>

          {/* Pro */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="bg-indigo-950 rounded-3xl p-8 border border-indigo-900 relative shadow-xl shadow-indigo-900/10 scale-100 lg:scale-105 z-10 text-white flex flex-col h-full"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase whitespace-nowrap">Most Popular</div>
            <h3 className="text-xl font-bold">Pro</h3>
            <div className="my-6">
              <span className="text-4xl font-black tracking-tight">${isAnnual ? '79' : '99'}</span>
              <span className="text-indigo-300 font-medium">/user/mo</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex gap-3 text-slate-300 text-sm"><CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" /> 5,000 candidate imports</li>
              <li className="flex gap-3 text-slate-300 text-sm"><CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" /> 1,000 WhatsApp messages</li>
              <li className="flex gap-3 text-slate-300 text-sm"><CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" /> 50 AI Voice Minutes</li>
              <li className="flex gap-3 text-slate-300 text-sm"><CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0" /> Advanced Admin Dashboard</li>
            </ul>
            <Button variant="primary" className="w-full bg-indigo-600 hover:bg-indigo-500">Go Pro</Button>
          </motion.div>

          {/* Enterprise */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col h-full"
          >
            <h3 className="text-xl font-bold text-slate-900">Enterprise</h3>
            <div className="my-6">
              <span className="text-4xl font-black tracking-tight text-slate-900">Custom</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex gap-3 text-slate-600 text-sm"><Building className="w-5 h-5 text-slate-400 shrink-0" /> Unlimited platform usage</li>
              <li className="flex gap-3 text-slate-600 text-sm"><CheckCircle2 className="w-5 h-5 text-slate-400 shrink-0" /> Custom Voice Cloning model</li>
              <li className="flex gap-3 text-slate-600 text-sm"><Users className="w-5 h-5 text-slate-400 shrink-0" /> Dedicated Account Manager</li>
              <li className="flex gap-3 text-slate-600 text-sm"><Fingerprint className="w-5 h-5 text-slate-400 shrink-0" /> SAML / SSO Authentication</li>
            </ul>
            <Button variant="secondary" className="w-full">Contact Sales</Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
