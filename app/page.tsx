import Image from "next/image";

const gallery = [
  { src: "/1.webp", alt: "Woven rope chair design" },
  { src: "/2.webp", alt: "Macramé furniture piece" },
  { src: "/3.webp", alt: "Rope detail on custom furniture" },
  { src: "/4.jpg", alt: "Handcrafted cord stool" },
  { src: "/5.jpg", alt: "Paracord wrapped accent piece" },
  { src: "/6.jpg", alt: "Designer rope shelf" },
  { src: "/7.jpg", alt: "Cord-woven seating" },
  { src: "/8.jpg", alt: "Rope and wood combination" },
  { src: "/furniture&design.jpg", alt: "Furniture and design showcase" },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-[#0a0a0a] font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/70 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 lg:px-10 h-16">
          <a href="/" className="text-lg font-bold tracking-tight text-white">
            Paracord<span className="text-amber-400">.eu</span>
          </a>
          <div className="hidden sm:flex items-center gap-10 text-[13px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            <a href="#work" className="hover:text-white transition-colors duration-300">Work</a>
            <a href="#about" className="hover:text-white transition-colors duration-300">About</a>
            <a href="#contact" className="hover:text-white transition-colors duration-300">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/furniture&design.jpg" alt="Furniture design with rope" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-32 w-full">
          <div className="max-w-2xl">
            <div className="animate-fade-up">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-16 bg-amber-400 animate-reveal-line" />
                <p className="text-amber-400 text-xs font-semibold uppercase tracking-[0.3em]">For Furniture Designers</p>
              </div>
            </div>
            <h1 className="animate-fade-up delay-200 text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.05] tracking-tight text-white">
              Where rope<br />meets <span className="text-amber-400">design</span>
            </h1>
            <p className="animate-fade-up delay-400 mt-8 text-lg md:text-xl leading-relaxed text-neutral-400 max-w-lg">
              Premium paracord trusted by furniture designers and creative studios across Europe. See what our clients create.
            </p>
            <div className="animate-fade-up delay-600 mt-12 flex flex-col sm:flex-row gap-4">
              <a href="#work" className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition-all duration-300 hover:bg-amber-400 hover:text-black">
                View Work
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                </svg>
              </a>
              <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-white/50 hover:bg-white/5">
                Get in Touch
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in delay-800">
          <div className="w-5 h-8 rounded-full border-2 border-white/20 flex justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-white/40 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-8 border-y border-white/[0.06] overflow-hidden">
        <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite]">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-[13px] uppercase tracking-[0.3em] text-neutral-600 font-medium mx-8">
              Rope Design&nbsp;&middot;&nbsp;Furniture&nbsp;&middot;&nbsp;Interior&nbsp;&middot;&nbsp;Handcraft&nbsp;&middot;&nbsp;Paracord&nbsp;&middot;&nbsp;Sustainable&nbsp;&middot;&nbsp;European Made&nbsp;&middot;&nbsp;Custom Orders&nbsp;&middot;&nbsp;
            </span>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* Gallery */}
      <section id="work" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-end justify-between mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-10 bg-amber-400" />
                <p className="text-amber-400 text-xs font-semibold uppercase tracking-[0.3em]">Portfolio</p>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Made with our rope</h2>
            </div>
            <p className="hidden md:block text-neutral-500 max-w-xs text-sm leading-relaxed text-right">
              A selection of furniture and design pieces created by our clients using Paracord.eu materials.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 stagger">
            {gallery.map((item, i) => (
              <div
                key={item.src}
                className={`animate-scale-in break-inside-avoid mb-5 group relative rounded-2xl overflow-hidden cursor-pointer ${
                  i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"
                }`}
              >
                <Image src={item.src} alt={item.alt} fill className="object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-110" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-white text-sm font-medium">{item.alt}</p>
                  <p className="text-amber-400/80 text-xs mt-1 uppercase tracking-widest">Client Work</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5]">
              <Image src="/3.webp" alt="Rope detail close-up" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-10 bg-amber-400" />
                <p className="text-amber-400 text-xs font-semibold uppercase tracking-[0.3em]">Why Paracord.eu</p>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                Material that matches<br />your ambition
              </h2>
              <p className="mt-6 text-neutral-400 leading-relaxed text-lg">
                We supply designers who refuse to compromise. Our paracord is crafted for strength, texture, and visual impact — every strand designed to elevate your work.
              </p>
              <div className="mt-12 grid grid-cols-2 gap-8">
                {[
                  { num: "200+", label: "Color options" },
                  { num: "50+", label: "Designer clients" },
                  { num: "100%", label: "European quality" },
                  { num: "24h", label: "Sample delivery" },
                ].map((stat) => (
                  <div key={stat.label} className="border-l-2 border-amber-400/30 pl-5">
                    <p className="text-2xl font-bold text-white">{stat.num}</p>
                    <p className="text-sm text-neutral-500 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-6 lg:mx-10 my-8 rounded-3xl overflow-hidden relative">
        <div className="absolute inset-0">
          <Image src="/1.webp" alt="Design process" fill className="object-cover brightness-[0.3]" sizes="100vw" />
        </div>
        <div className="relative px-10 py-20 md:py-28 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight max-w-2xl mx-auto leading-tight">
            Ready to bring your next design to life?
          </h2>
          <p className="mt-5 text-neutral-300 text-lg max-w-md mx-auto">
            Order samples, explore our range, or tell us about your project.
          </p>
          <a href="#contact" className="mt-10 inline-flex items-center justify-center rounded-full bg-amber-400 px-10 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-amber-300 hover:scale-105">
            Start a Project
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto w-full max-w-7xl px-6 lg:px-10 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-amber-400" />
              <p className="text-amber-400 text-xs font-semibold uppercase tracking-[0.3em]">Let&apos;s Talk</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Contact Us</h2>
            <p className="mt-5 text-neutral-400 leading-relaxed">
              Tell us about your project and material needs. We&apos;ll get back to you within one business day with samples or a quote.
            </p>
            <div className="mt-10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Email</p>
                  <p className="text-sm text-neutral-500">info@paracord.eu</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
                  <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Location</p>
                  <p className="text-sm text-neutral-500">Europe</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm p-8 md:p-10 space-y-6" action="#" method="POST">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-neutral-300 mb-2">Name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" className="w-full rounded-xl border border-white/[0.1] bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10 transition-all duration-200" placeholder="Your full name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-neutral-300 mb-2">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" className="w-full rounded-xl border border-white/[0.1] bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10 transition-all duration-200" placeholder="you@studio.com" />
                </div>
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-semibold text-neutral-300 mb-2">Studio / Company</label>
                <input id="company" name="company" type="text" autoComplete="organization" className="w-full rounded-xl border border-white/[0.1] bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10 transition-all duration-200" placeholder="Design studio name" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-neutral-300 mb-2">Message</label>
                <textarea id="message" name="message" rows={5} required className="w-full rounded-xl border border-white/[0.1] bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/10 transition-all duration-200 resize-none" placeholder="Tell us about your project..." />
              </div>
              <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-amber-400 px-10 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:bg-amber-300 hover:scale-[1.02]">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm">
          <span className="font-bold text-white tracking-tight">Paracord<span className="text-amber-400">.eu</span></span>
          <span className="text-neutral-600">info@paracord.eu</span>
          <span className="text-neutral-700">&copy; {new Date().getFullYear()} Paracord.eu</span>
        </div>
      </footer>
    </div>
  );
}
