import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight, User, Sparkles } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Men", path: "/men" },
    { name: "Women", path: "/women" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  // Detect scroll for glassmorphism & compact height
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change & lock body scroll when open
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#C9A96E]/25 bg-[#0C0B09]/85 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            : "border-b border-[#C9A96E]/15 bg-[#100F0D] py-4"
        }`}
      >
        {/* Subtle top gold accent hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#C9A96E]/60 to-transparent" />

        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-5 md:px-10">
          {/* PREMIUM MONOGRAM LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-3.5"
          >
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A96E]/70 bg-linear-to-b from-[#1E1912] to-[#100F0D] shadow-[inset_0_0_12px_rgba(201,169,110,0.15)] transition-all duration-500 group-hover:border-[#E8CC99] group-hover:shadow-[0_0_20px_rgba(201,169,110,0.25)] md:h-14 md:w-14">
              <span className="absolute inset-1 rounded-full border border-[#C9A96E]/25 transition-transform duration-500 group-hover:scale-95" />
              <span className="font-serif text-2xl italic text-[#E8CC99] transition-transform duration-500 group-hover:scale-105 md:text-3xl">
                L
              </span>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <h1 className="bg-linear-to-r from-[#F3DCAB] via-[#D8B779] to-[#B59253] bg-clip-text font-serif text-2xl font-semibold leading-none tracking-[0.22em] text-transparent md:text-3xl">
                  LUXE
                </h1>
              </div>

              <div className="my-1 flex items-center gap-2">
                <span className="h-px w-4 bg-linear-to-r from-transparent to-[#C9A96E]" />
                <span className="text-[10px] font-medium tracking-[0.35em] text-white/90 md:text-xs">
                  STUDIO
                </span>
                <span className="h-px w-4 bg-linear-to-l from-transparent to-[#C9A96E]" />
              </div>

              <p className="text-[8px] uppercase tracking-[0.28em] text-[#C9A96E]/70 md:text-[9px]">
                The Art of Beauty
              </p>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-8 xl:flex"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `group relative py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive
                      ? "text-[#E8CC99]"
                      : "text-white/70 hover:text-[#E8CC99]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.name}</span>
                    <span
                      className={`absolute bottom-0 left-1/2 h-[1.5px] -translate-x-1/2 bg-linear-to-r from-transparent via-[#D8B779] to-transparent transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-3/4"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* DESKTOP AUTH & BOOKING LINKS */}
          <div className="hidden items-center gap-4 xl:flex">
            {/* Refined Editorial Auth Bar */}
            <div className="flex items-center rounded-full border border-[#C9A96E]/25 bg-[#16130F]/80 px-1.5 py-1 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              {/* Login Link */}
              <Link
                to="/login"
                className="rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/75 transition-all duration-300 hover:bg-white/5 hover:text-[#F3DCAB]"
              >
                Login
              </Link>

              {/* Subtle Gold Dot Separator */}
              <span
                className="h-1 w-1 rounded-full bg-[#C9A96E]/45"
                aria-hidden="true"
              />

              {/* Sign Up Link */}
              <Link
                to="/signup"
                className="rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8B779] transition-all duration-300 hover:bg-[#C9A96E]/15 hover:text-[#F8E5BC]"
              >
                Sign Up
              </Link>
            </div>

            {/* Couture Metallic Gold Book Now CTA */}
            <Link
              to="/booking"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#E8CC99]/60 bg-linear-to-r from-[#B89252] via-[#E8CC99] to-[#C6A264] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0E0D0B] ring-1 ring-inset ring-white/30 shadow-[0_6px_24px_rgba(201,169,110,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F8E5BC] hover:shadow-[0_10px_30px_rgba(232,204,153,0.42)] active:translate-y-0 active:scale-98"
            >
              {/* Silk Light Sweep */}
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                aria-hidden="true"
              />

              <span className="relative z-10">Book Now</span>
              <span className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-[#0E0D0B]/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#0E0D0B]/15">
                <ArrowUpRight size={13} strokeWidth={2.5} />
              </span>
            </Link>
          </div>

          {/* MOBILE / TABLET ACTIONS */}
          <div className="flex items-center gap-2.5 xl:hidden">
            <Link
              to="/login"
              className="rounded-sm border border-white/15 px-3 py-2 text-[11px] font-medium uppercase tracking-wider text-white/80 transition hover:border-[#C9A96E]/50 hover:text-[#E8CC99]"
            >
              Login
            </Link>

            <Link
              to="/booking"
              className="inline-flex items-center gap-1 rounded-sm bg-linear-to-r from-[#C9A96E] via-[#E5C990] to-[#C9A96E] px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-[#100F0D] shadow-sm transition hover:brightness-105 sm:px-4"
            >
              <span>Book Now</span>
              <ArrowUpRight size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C9A96E]/30 bg-[#18140F] text-[#D8B779] transition hover:border-[#C9A96E]"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER OVERLAY */}
      <div
        className={`fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-300 xl:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* MOBILE SLIDE-OVER DRAWER */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-dvh w-full max-w-sm flex-col justify-between border-l border-[#C9A96E]/25 bg-[#0E0D0B] p-6 shadow-2xl transition-transform duration-500 ease-out xl:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#C9A96E]/20 pb-5">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D8B779]">
              <Sparkles size={14} />
              <span>Menu</span>
            </div>
            <button
              type="button"
              onClick={closeMenu}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A96E]/30 text-[#D8B779] transition hover:bg-[#C9A96E]/10"
              aria-label="Close drawer"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="mt-6 flex flex-col">
            {navLinks.map((link, idx) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `group flex items-center justify-between border-b border-white/5 py-4 transition-all ${
                    isActive
                      ? "text-[#E8CC99]"
                      : "text-white/75 hover:pl-2 hover:text-[#D8B779]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif text-xs italic text-[#C9A96E]/50">
                        0{idx + 1}
                      </span>
                      <span className="font-serif text-xl tracking-wide">
                        {link.name}
                      </span>
                    </div>
                    <span
                      className={`h-1.5 w-1.5 rounded-full bg-[#D8B779] transition-opacity ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Drawer Bottom Actions */}
        <div className="space-y-3.5 border-t border-[#C9A96E]/15 pt-6">
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/login"
              onClick={closeMenu}
              className="flex items-center justify-center gap-1.5 rounded-sm border border-white/15 bg-white/3 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white/85 transition hover:border-[#C9A96E]/50 hover:text-[#E8CC99]"
            >
              <User size={14} className="text-[#C9A96E]" />
              <span>Login</span>
            </Link>

            <Link
              to="/signup"
              onClick={closeMenu}
              className="flex items-center justify-center rounded-sm border border-[#C9A96E]/50 bg-[#18140F] py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#E8CC99] transition hover:border-[#E8CC99] hover:bg-[#C9A96E]/15"
            >
              Sign Up
            </Link>
          </div>

          <Link
            to="/booking"
            onClick={closeMenu}
            className="flex w-full items-center justify-center gap-2 rounded-sm border border-[#F3DCAB]/40 bg-linear-to-r from-[#C9A96E] via-[#E5C990] to-[#C9A96E] bg-size-[200%_auto] py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#100F0D] shadow-[0_6px_24px_rgba(201,169,110,0.3)] transition-all duration-500 hover:bg-right"
          >
            <span>Book Now</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
