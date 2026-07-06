import BentoCard from "@/components/BentoCard";
import Button from "@/components/Button";

export default function ProcessPage() {
  return (
    <div className="space-y-section-vertical pb-section-vertical">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <h1 className="text-display-2xl">Deep Capabilities.</h1>
        <p className="text-body-lg text-on-surface/60 max-w-2xl">
          We combine strategic thinking with technical excellence to deliver
          digital solutions that drive real business value for our partners.
        </p>
      </section>

      {/* Capabilities Bento */}
      <section className="max-w-7xl mx-auto px-6 space-y-bento-gap">
        {/* Capability 1 */}
        <BentoCard className="md:flex-row items-center gap-12 min-h-[500px]">
          <div className="flex-1 space-y-8">
             <div className="space-y-4">
                <h3 className="text-display-lg">Product Design</h3>
                <p className="text-body-md text-on-surface/60">
                   From initial research to high-fidelity prototyping, we create digital
                   experiences that are as functional as they are beautiful.
                </p>
             </div>
             <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "User Research", "Interface Design",
                  "Prototyping", "Design Systems",
                  "Usability Testing", "Motion Design"
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-3 text-label-md font-semibold">
                    <span className="material-symbols-outlined text-primary font-bold">check_circle</span>
                    <span>{item}</span>
                  </li>
                ))}
             </ul>
          </div>
          <div className="flex-1 w-full h-full min-h-[300px] bg-white rounded-xl border border-divider relative overflow-hidden flex items-center justify-center">
             <span className="absolute text-[24rem] font-black text-primary/5 select-none -right-16 -bottom-24">01</span>
             <div className="w-1/2 aspect-square bg-surface bento-border rounded-xl rotate-12" />
          </div>
        </BentoCard>

        {/* Capability 2 */}
        <BentoCard className="md:flex-row-reverse items-center gap-12 min-h-[500px]">
          <div className="flex-1 space-y-8">
             <div className="space-y-4">
                <h3 className="text-display-lg">Engineering</h3>
                <p className="text-body-md text-on-surface/60">
                   We build robust, scalable, and secure applications using the latest
                   technologies to ensure your product stands the test of time.
                </p>
             </div>
             <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Web Development", "Mobile Apps",
                  "Cloud Infrastructure", "API Design",
                  "Performance Tuning", "Security Audits"
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-3 text-label-md font-semibold">
                    <span className="material-symbols-outlined text-primary font-bold">check_circle</span>
                    <span>{item}</span>
                  </li>
                ))}
             </ul>
          </div>
          <div className="flex-1 w-full h-full min-h-[300px] bg-white rounded-xl border border-divider relative overflow-hidden flex items-center justify-center">
             <span className="absolute text-[24rem] font-black text-primary/5 select-none -left-16 -bottom-24">02</span>
             <div className="w-2/3 h-1/2 bg-surface bento-border rounded-xl -rotate-6" />
          </div>
        </BentoCard>
      </section>

      {/* The Process */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <h2 className="text-headline-lg uppercase tracking-tight">The Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 bg-on-surface/5 gap-px border border-on-surface/5 overflow-hidden rounded-xl">
           {[
             { phase: "PHASE 01", title: "Discovery", desc: "Immersion into your business, goals, and user needs." },
             { phase: "PHASE 02", title: "Strategy", desc: "Defining the product roadmap and technical architecture." },
             { phase: "PHASE 03", title: "Execution", desc: "Design and development with iterative feedback loops." },
             { phase: "PHASE 04", title: "Launch", desc: "Rigorous testing and deployment to your audience." }
           ].map((item) => (
             <div key={item.phase} className="bg-canvas p-10 space-y-6">
                <span className="text-label-sm font-bold text-primary">{item.phase}</span>
                <h4 className="text-headline-lg">{item.title}</h4>
                <p className="text-body-md text-on-surface/60">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Giant CTA */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto bg-inverse-surface text-on-inverse-surface rounded-bento p-12 md:p-24 text-center space-y-12 relative overflow-hidden">
           {/* CSS-based dot grid pattern */}
           <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                  backgroundSize: '32px 32px'
                }}
           />

           <h2 className="text-display-2xl max-w-4xl mx-auto relative z-10">
              Ready to build <br /> something amazing?
           </h2>
           <p className="text-body-lg text-white/60 max-w-xl mx-auto relative z-10">
              Let&apos;s join forces to create a digital product that defines your brand
              and delivers exceptional value to your users.
           </p>
           <div className="relative z-10">
              <Button href="/contact">Start a Project</Button>
           </div>
        </div>
      </section>
    </div>
  );
}
