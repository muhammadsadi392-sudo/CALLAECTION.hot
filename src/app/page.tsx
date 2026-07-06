import BentoCard from "@/components/BentoCard";
import Button from "@/components/Button";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-section-vertical pb-section-vertical">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7 space-y-8">
          <h1 className="text-display-2xl">
            Crafting Digital <br /> Excellence
          </h1>
          <p className="text-body-lg text-on-surface/60 max-w-lg">
            We partner with forward-thinking brands to build high-performance
            digital products that resonate with sophisticated audiences.
          </p>
          <div className="flex items-center space-x-6 pt-4">
             <Button href="/process">Explore Process</Button>
             <button className="flex items-center space-x-2 text-label-md font-bold group">
                <span>SCROLL DOWN</span>
                <span className="material-symbols-outlined group-hover:translate-y-1 transition-transform">expand_more</span>
             </button>
          </div>
        </div>
        <div className="md:col-span-5 aspect-square bg-surface rounded-bento overflow-hidden bento-border">
          <div className="w-full h-full bg-gradient-to-br from-primary/10 to-transparent flex items-center justify-center p-12">
            <div className="w-full h-full bg-white rounded-xl shadow-2xl overflow-hidden border border-divider">
               <div className="w-full h-8 bg-surface border-b border-divider flex items-center px-4 space-x-1.5">
                  <div className="w-2 h-2 rounded-full bg-on-surface/10" />
                  <div className="w-2 h-2 rounded-full bg-on-surface/10" />
                  <div className="w-2 h-2 rounded-full bg-on-surface/10" />
               </div>
               <div className="p-8 space-y-4">
                  <div className="h-4 bg-surface rounded w-3/4" />
                  <div className="h-4 bg-surface rounded w-1/2" />
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="h-24 bg-surface rounded" />
                    <div className="h-24 bg-surface rounded" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex items-center justify-between">
          <h2 className="text-headline-lg uppercase tracking-tight">Selected Work</h2>
          <span className="bg-on-surface/5 px-4 py-1.5 rounded-full text-label-sm font-bold">04 PROJECTS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-bento-gap">
          {/* Project 1 - 8 cols */}
          <Link href="/work/luxe-commerce" className="md:col-span-8 flex">
            <BentoCard className="w-full min-h-[500px] group cursor-pointer">
              <div className="space-y-4 mb-8">
                <span className="text-label-sm text-primary font-bold">01 / MOBILE APP</span>
                <h3 className="text-display-lg">Luxe Commerce</h3>
              </div>
              <div className="flex-grow bg-white/50 rounded-xl border border-divider p-8 overflow-hidden">
                <div className="w-full h-full bg-surface rounded-lg translate-y-12 group-hover:translate-y-8 transition-transform duration-500" />
              </div>
            </BentoCard>
          </Link>

          {/* Project 2 - 4 cols */}
          <Link href="/work/neo-finance" className="md:col-span-4 flex">
            <BentoCard className="w-full min-h-[500px] group cursor-pointer">
               <div className="space-y-4 mb-8">
                <span className="text-label-sm text-primary font-bold">02 / BRANDING</span>
                <h3 className="text-headline-lg">Neo-Finance</h3>
              </div>
              <div className="flex-grow flex items-center justify-center">
                 <div className="w-32 h-32 bg-primary rounded-full group-hover:scale-110 transition-transform duration-500" />
              </div>
            </BentoCard>
          </Link>

          {/* Project 3 - 6 cols */}
          <Link href="/work/cloud-architect" className="md:col-span-6 flex">
            <BentoCard className="w-full min-h-[400px] group cursor-pointer">
              <div className="space-y-4 mb-8">
                <span className="text-label-sm text-primary font-bold">03 / WEB PLATFORM</span>
                <h3 className="text-headline-lg">Cloud Architect</h3>
              </div>
              <div className="flex-grow bg-on-inverse-surface border border-divider rounded-xl" />
            </BentoCard>
          </Link>

          {/* Project 4 - 6 cols */}
          <Link href="/work/quantum-metrics" className="md:col-span-6 flex">
            <BentoCard className="w-full min-h-[400px] group cursor-pointer">
              <div className="space-y-4 mb-8">
                <span className="text-label-sm text-primary font-bold">04 / DASHBOARD</span>
                <h3 className="text-headline-lg">Quantum Metrics</h3>
              </div>
              <div className="flex-grow grid grid-cols-3 gap-2">
                 {[1,2,3,4,5,6,7,8,9].map(i => (
                   <div key={i} className="bg-surface rounded group-hover:scale-95 transition-transform duration-300" />
                 ))}
              </div>
            </BentoCard>
          </Link>
        </div>
      </section>

      {/* Core Capabilities Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { num: "01", title: "Product Strategy", desc: "Defining the roadmap for digital success through deep market analysis and user research." },
            { num: "02", title: "UX/UI Design", desc: "Creating intuitive, aesthetically pleasing interfaces that drive engagement and conversion." },
            { num: "03", title: "Development", desc: "Building scalable, high-performance web and mobile applications using modern tech stacks." }
          ].map((item) => (
            <div key={item.num} className="space-y-6 pb-12 border-b border-divider">
               <span className="text-label-md font-bold text-primary">{item.num}</span>
               <h3 className="text-headline-lg">{item.title}</h3>
               <p className="text-body-md text-on-surface/60">{item.desc}</p>
               <Link href="/process" className="inline-flex items-center space-x-2 text-label-md font-bold group">
                  <span>Explore Discipline</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
               </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA Band */}
      <section className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center space-y-12">
        <h2 className="text-display-2xl max-w-4xl">
          Start a Conversation
        </h2>
        <Button href="/contact">Get in Touch</Button>
      </section>
    </div>
  );
}
