import Button from "@/components/Button";

export default function CaseStudyPage() {
  return (
    <div className="space-y-section-vertical pb-section-vertical">
      {/* Case Study Header */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
        <div className="space-y-12">
          <div className="space-y-4">
             <div className="flex items-center space-x-3">
               <span className="text-label-sm font-bold text-primary">01 / MOBILE APP</span>
               <span className="w-1.5 h-1.5 bg-on-surface/10 rounded-full" />
               <span className="text-label-sm font-bold text-on-surface/40 uppercase">E-COMMERCE</span>
             </div>
             <h1 className="text-display-2xl">Luxe Commerce</h1>
          </div>

          <div className="space-y-12">
             <div className="space-y-4">
                <span className="text-label-sm font-bold text-primary uppercase">The Challenge</span>
                <p className="text-body-lg text-on-surface/60">
                   The luxury market requires a unique balance of high-end aesthetics
                   and seamless performance. Our client needed a mobile commerce
                   platform that felt as premium as their physical boutiques.
                </p>
             </div>
             <div className="space-y-4">
                <span className="text-label-sm font-bold text-primary uppercase">The Solution</span>
                <p className="text-body-lg text-on-surface/60">
                   We implemented a minimal, editorial-inspired design system focused
                   on high-resolution imagery and sophisticated micro-interactions.
                   The result was a 45% increase in mobile conversion rates.
                </p>
             </div>
          </div>

          <div className="pt-8 flex items-center space-x-12 border-t border-divider">
             <div>
                <span className="block text-label-sm font-bold text-on-surface/40 uppercase mb-1">Role</span>
                <span className="text-label-md font-semibold">Lead Design & Dev</span>
             </div>
             <div>
                <span className="block text-label-sm font-bold text-on-surface/40 uppercase mb-1">Timeline</span>
                <span className="text-label-md font-semibold">4 Months</span>
             </div>
             <div>
                <span className="block text-label-sm font-bold text-on-surface/40 uppercase mb-1">Deliverables</span>
                <span className="text-label-md font-semibold">iOS, Android, Web</span>
             </div>
          </div>
        </div>

        {/* Header Hero Image */}
        <div className="w-full aspect-[4/5] bg-surface rounded-bento border border-divider overflow-hidden flex items-center justify-center p-12">
           <div className="w-full h-full bg-white rounded-3xl shadow-2xl border border-divider flex flex-col">
              <div className="w-full h-12 bg-surface border-b border-divider" />
              <div className="flex-grow bg-gradient-to-br from-primary/5 to-transparent" />
           </div>
        </div>
      </section>

      {/* Full Width Imagery Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="w-full aspect-video bg-surface rounded-bento border border-divider overflow-hidden relative group">
           <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
           <div className="w-full h-full flex items-center justify-center p-24">
              <div className="w-full h-full bg-white rounded-xl shadow-xl border border-divider p-8 space-y-6">
                 <div className="h-8 w-1/3 bg-surface rounded" />
                 <div className="grid grid-cols-4 gap-4 h-1/2">
                    {[1,2,3,4].map(i => <div key={i} className="bg-surface rounded" />)}
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Next Project CTA */}
      <section className="max-w-7xl mx-auto px-6 pt-24 border-t border-divider">
         <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4">
               <span className="text-label-sm font-bold text-on-surface/40 uppercase">Next Project</span>
               <h2 className="text-display-lg">Neo-Finance</h2>
            </div>
            <Button href="/work/neo-finance" variant="secondary">View Project</Button>
         </div>
      </section>
    </div>
  );
}
