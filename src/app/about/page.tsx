import BentoCard from "@/components/BentoCard";
import Button from "@/components/Button";

export default function AboutPage() {
  return (
    <div className="space-y-section-vertical pb-section-vertical">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <h1 className="text-display-2xl">The Future is <br /> Precise.</h1>
        <p className="text-body-lg text-on-surface/60 max-w-2xl">
          STUDIO_NEO is a boutique digital agency dedicated to the pursuit of
          perfection in design and engineering. We believe that clarity is the
          ultimate form of sophistication.
        </p>
      </section>

      {/* About Bento Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-bento-gap">
          {/* Mission */}
          <BentoCard className="md:col-span-7 space-y-6">
             <span className="text-label-sm font-bold text-primary">OUR MISSION</span>
             <h2 className="text-display-lg">Redefining Digital <br /> Luxury</h2>
             <p className="text-body-md text-on-surface/60">
                In a world of noise, we focus on what matters. We build tools and
                experiences that respect the user&apos;s attention and empower their
                intent. Every pixel, every line of code, is intentional.
             </p>
          </BentoCard>

          {/* Core Values */}
          <BentoCard className="md:col-span-5 bg-on-inverse-surface text-on-inverse-surface">
             <div className="space-y-8">
                {[
                  { title: "Precision", desc: "Excellence is in the details." },
                  { title: "Clarity", desc: "Complexity made simple." },
                  { title: "Performance", desc: "Speed as a core feature." }
                ].map((val) => (
                  <div key={val.title} className="space-y-2 pb-6 border-b border-white/10 last:border-0 last:pb-0">
                    <h3 className="text-headline-lg">{val.title}</h3>
                    <p className="text-white/60 text-body-md">{val.desc}</p>
                  </div>
                ))}
             </div>
          </BentoCard>

          {/* Team / Culture */}
          <BentoCard className="md:col-span-4 min-h-[300px] flex items-center justify-center">
             <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto flex items-center justify-center">
                   <span className="material-symbols-outlined text-primary text-4xl font-bold">groups</span>
                </div>
                <h3 className="text-headline-lg">Small & Mighty</h3>
                <p className="text-label-sm font-bold text-on-surface/40">REMOTE FIRST</p>
             </div>
          </BentoCard>

          {/* Statistics */}
          <BentoCard className="md:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8 py-12">
             {[
               { val: "50+", label: "PROJECTS" },
               { val: "12", label: "AWARDS" },
               { val: "98%", label: "RETENTION" }
             ].map(stat => (
               <div key={stat.label} className="text-center md:text-left space-y-2">
                  <span className="text-display-lg block font-extrabold">{stat.val}</span>
                  <span className="text-label-sm font-bold text-primary">{stat.label}</span>
               </div>
             ))}
          </BentoCard>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center text-center space-y-12">
        <h2 className="text-headline-lg uppercase tracking-tight">Ready to collaborate?</h2>
        <Button href="/contact">Start a Project</Button>
      </section>
    </div>
  );
}
