import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative flex min-h-170 items-center justify-center overflow-hidden bg-[#0D0C0A] text-white">
      {/* LEFT PANEL: MEN'S SALON */}
      <div className="group absolute inset-y-0 left-0 w-full md:w-1/2">
        <img
          src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1200"
          alt="Men's Grooming & Salon"
          className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0D0C0A]/45 via-[#0D0C0A]/75 to-[#0D0C0A]" />
        <div className="absolute inset-0 bg-black/30 md:bg-black/20" />

        {/* Subtle Bottom-Left Editorial Link (Desktop) */}
        <Link
          to="/men"
          className="absolute bottom-6 left-8 z-10 hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-[#E8CC99]/80 transition-colors hover:text-[#F8E5BC] md:inline-flex"
        >
          <span>Men&apos;s Grooming</span>
          <ArrowRight size={13} />
        </Link>
      </div>

      {/* RIGHT PANEL: WOMEN'S SALON */}
      <div className="group absolute inset-y-0 right-0 hidden w-1/2 md:block">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200"
          alt="Women's Styling & Salon"
          className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-l from-[#0D0C0A]/45 via-[#0D0C0A]/75 to-[#0D0C0A]" />
        <div className="absolute inset-0 bg-black/20" />

        {/* Subtle Bottom-Right Editorial Link (Desktop) */}
        <Link
          to="/women"
          className="absolute bottom-6 right-8 z-10 hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-[#E8CC99]/80 transition-colors hover:text-[#F8E5BC] md:inline-flex"
        >
          <span>Women&apos;s Styling</span>
          <ArrowRight size={13} />
        </Link>
      </div>

      {/* CENTER GOLD HAIRLINE DIVIDER (Desktop) */}
      <div
        className="pointer-events-none absolute inset-y-12 left-1/2 z-10 hidden w-px -translate-x-1/2 bg-linear-to-b from-transparent via-[#C9A96E]/35 to-transparent md:block"
        aria-hidden="true"
      />

      {/* CENTER VIGNETTE FOR CRISP TYPOGRAPHY CONTRAST */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-radial from-[#0D0C0A]/80 via-[#0D0C0A]/45 to-transparent"
        aria-hidden="true"
      />

      {/* HERO CONTENT */}
      <div className="relative z-20 mx-auto max-w-3xl px-5 py-24 text-center">
        {/* Eyebrow Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C9A96E]/35 bg-[#16130F]/85 px-4 py-1.5 backdrop-blur-md">
          <Sparkles size={13} className="text-[#E8CC99]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#E8CC99]">
            Premium Unisex Salon
          </span>
        </div>

        {/* Main Display Headline */}
        <h1 className="font-serif text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
          Your Style,
          <br />
          <span className="bg-linear-to-r from-[#F3DCAB] via-[#E8CC99] to-[#C5A265] bg-clip-text italic text-transparent">
            Our Passion
          </span>
        </h1>

        {/* Supporting Subtext */}
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
          Book your salon appointment online with effortless precision. No more
          waiting in long queues—just curated care on your schedule.
        </p>

        {/* Action Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/booking"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#E8CC99]/60 bg-linear-to-r from-[#B89252] via-[#E8CC99] to-[#C6A264] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0E0D0B] ring-1 ring-inset ring-white/30 shadow-[0_8px_28px_rgba(201,169,110,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(232,204,153,0.45)] active:translate-y-0 active:scale-98"
          >
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              aria-hidden="true"
            />
            <span className="relative z-10">Book Now</span>
            <span className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-[#0E0D0B]/10 transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight size={14} strokeWidth={2.5} />
            </span>
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-[#C9A96E]/40 bg-[#16130F]/80 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8CC99] backdrop-blur-md transition-all duration-300 hover:border-[#E8CC99] hover:bg-[#C9A96E]/15 hover:text-white"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;