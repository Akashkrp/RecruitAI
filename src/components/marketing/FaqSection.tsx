import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function FaqSection() {
  return (
    <section id="faq" className="py-24 bg-white px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12 md:text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-slate-900">Frequently Asked Questions</h2>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-base sm:text-lg">What is the latency on the AI Voice Screenings?</AccordionTrigger>
            <AccordionContent className="text-base text-slate-600">
              Our voice models are optimized for ultra-low latency, averaging around ~600ms network round-trip. This ensures the conversation feels as natural as speaking to a human recruiter without awkward pauses.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-base sm:text-lg">Will my WhatsApp number get banned for mass outreach?</AccordionTrigger>
            <AccordionContent className="text-base text-slate-600">
              No. We hook directly into the official Meta WhatsApp Cloud API and automatically throttle message pacing to comply with tier limitations. Our system warms up new numbers progressively to maintain your Quality Rating.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-base sm:text-lg">How secure is the candidate data we scrape?</AccordionTrigger>
            <AccordionContent className="text-base text-slate-600">
              Extremely secure. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Each tenant data is completely siloed and isolated. We are also pursuing SOC2 Type II compliance.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-4">
            <AccordionTrigger className="text-base sm:text-lg">Can I customize the scoring rubrics for technical interviews?</AccordionTrigger>
            <AccordionContent className="text-base text-slate-600">
              Absolutely. You can upload entire JDs or internal rubrics. The AI Voice Agent will digest the metrics and grade each candidate rigidly against your custom baseline.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
