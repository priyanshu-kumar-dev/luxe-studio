import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowUp } from "lucide-react";

const Footer = () => {
  const navItems = [
    { name: "Men", path: "/men" },
    { name: "Women", path: "/women" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#C9A96E]/25 bg-[#080706] text-white">
      {/* Top Gold Hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#E8CC99]/65 to-transparent"
        aria-hidden="true"
      />

      {/* Ambient Champagne Glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-160 -translate-x-1/2 rounded-full bg-radial from-[#C9A96E]/12 via-[#C9A96E]/4 to-transparent blur-2xl"
        aria-hidden="true"
      />

      {/* Architectural Watermark */}
      <div
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none font-serif text-[7rem] font-bold tracking-[0.28em] text-white/2.5 md:text-[11.5rem]"
        aria-hidden="true"
      >
        LUXE
      </div>

      <div className="relative z-10 mx-auto max-w-screen-2xl px-5 pt-16 pb-8 md:px-10">
        {/* Upper Editorial Band */}
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
          {/* Brand, Quote & Hours */}
          <div className="max-w-md">
            <Link
              to="/"
              className="group inline-flex items-center gap-3.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8CC99]"
            >
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A96E]/70 bg-linear-to-b from-[#1E1912] to-[#100F0D] font-serif text-xl italic text-[#E8CC99] shadow-[inset_0_0_12px_rgba(201,169,110,0.16)] transition-all duration-300 group-hover:border-[#E8CC99] group-hover:shadow-[0_0_18px_rgba(201,169,110,0.25)]">
                L
              </span>

              <div className="flex flex-col">
                <span className="bg-linear-to-r from-[#F3DCAB] via-[#D8B779] to-[#B59253] bg-clip-text font-serif text-2xl font-semibold leading-none tracking-[0.22em] text-transparent">
                  LUXE
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-[0.35em] text-white/80">
                  STUDIO
                </span>
              </div>
            </Link>

            <p className="mt-5 font-serif text-lg italic leading-snug text-white/80">
              &ldquo;Your style, refined without the wait.&rdquo;
            </p>

            <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#C9A96E]/75">
              Tue – Sun • 10:00 AM – 9:00 PM
            </p>
          </div>

          {/* Navigation Links & Primary CTA */}
          <div className="flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:gap-10">
            <ul className="flex flex-wrap gap-x-7 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="group relative py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/70 transition-colors duration-300 hover:text-[#F3DCAB]"
                  >
                    <span>{item.name}</span>
                    <span className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-linear-to-r from-transparent via-[#E8CC99] to-transparent transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/booking"
              className="group relative inline-flex shrink-0 items-center gap-2.5 overflow-hidden rounded-full border border-[#E8CC99]/60 bg-linear-to-r from-[#B89252] via-[#E8CC99] to-[#C6A264] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0E0D0B] shadow-[0_6px_22px_rgba(201,169,110,0.25)] ring-1 ring-inset ring-white/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(232,204,153,0.42)] active:translate-y-0 active:scale-98"
            >
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                aria-hidden="true"
              />
              <span className="relative z-10">Book Now</span>
              <ArrowUpRight
                size={15}
                strokeWidth={2.4}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Lower Legal & Scroll-to-Top Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} LUXE STUDIO. All Rights Reserved.</p>

          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="transition-colors hover:text-[#E8CC99]"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="transition-colors hover:text-[#E8CC99]"
            >
              Terms
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A96E]/30 bg-[#14110D] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#E8CC99] transition-all duration-300 hover:border-[#E8CC99] hover:bg-[#C9A96E]/15 hover:text-[#F8E5BC]"
            >
              <span>Top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;