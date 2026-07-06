import BentoCard from "@/components/BentoCard";
import Button from "@/components/Button";

export default function ContactPage() {
  return (
    <div className="space-y-section-vertical pb-section-vertical">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <h1 className="text-display-2xl">Let&apos;s Build <br /> Together.</h1>
        <p className="text-body-lg text-on-surface/60 max-w-2xl">
          Have a project in mind? We&apos;d love to hear about it. Fill out the form
          below or reach out via email.
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-bento-gap">
        {/* Contact Form */}
        <BentoCard className="md:col-span-8 p-12">
           <form className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 <div className="space-y-2">
                    <label htmlFor="full-name" className="text-label-sm font-bold text-on-surface/40 uppercase">Full Name</label>
                    <input
                      id="full-name"
                      type="text"
                      placeholder="Jane Doe"
                      className="w-full bg-transparent border-b border-divider py-4 text-body-md focus:outline-none focus:border-primary focus:border-b-2 transition-all placeholder:text-on-surface/20"
                    />
                 </div>
                 <div className="space-y-2">
                    <label htmlFor="email" className="text-label-sm font-bold text-on-surface/40 uppercase">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="jane@example.com"
                      className="w-full bg-transparent border-b border-divider py-4 text-body-md focus:outline-none focus:border-primary focus:border-b-2 transition-all placeholder:text-on-surface/20"
                    />
                 </div>
              </div>

              <div className="space-y-2">
                 <label htmlFor="subject" className="text-label-sm font-bold text-on-surface/40 uppercase">Subject</label>
                 <input
                    id="subject"
                    type="text"
                    placeholder="Project Inquiry"
                    className="w-full bg-transparent border-b border-divider py-4 text-body-md focus:outline-none focus:border-primary focus:border-b-2 transition-all placeholder:text-on-surface/20"
                 />
              </div>

              <div className="space-y-2">
                 <label htmlFor="message" className="text-label-sm font-bold text-on-surface/40 uppercase">Message</label>
                 <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full bg-transparent border-b border-divider py-4 text-body-md focus:outline-none focus:border-primary focus:border-b-2 transition-all placeholder:text-on-surface/20 resize-none"
                 />
              </div>

              <div className="pt-4">
                 <Button>Send Message</Button>
              </div>
           </form>
        </BentoCard>

        {/* Contact Info */}
        <div className="md:col-span-4 space-y-bento-gap">
           <BentoCard className="space-y-4">
              <span className="text-label-sm font-bold text-primary uppercase">Reach Out</span>
              <div className="space-y-1">
                 <a href="mailto:hello@studioneo.com" className="text-headline-lg font-bold hover:text-primary transition-colors">hello@studioneo.com</a>
                 <p className="text-body-md text-on-surface/60">+1 (555) 000-0000</p>
              </div>
           </BentoCard>

           <BentoCard className="space-y-4">
              <span className="text-label-sm font-bold text-primary uppercase">Office</span>
              <p className="text-headline-lg font-bold">New York, NY <br /> Hudson Yards</p>
           </BentoCard>

           <BentoCard className="space-y-4">
              <span className="text-label-sm font-bold text-primary uppercase">Follow</span>
              <div className="flex flex-col space-y-2">
                 <a href="#" className="text-label-md font-bold hover:text-primary transition-colors">TWITTER</a>
                 <a href="#" className="text-label-md font-bold hover:text-primary transition-colors">DRIBBBLE</a>
                 <a href="#" className="text-label-md font-bold hover:text-primary transition-colors">LINKEDIN</a>
              </div>
           </BentoCard>
        </div>
      </section>
    </div>
  );
}
