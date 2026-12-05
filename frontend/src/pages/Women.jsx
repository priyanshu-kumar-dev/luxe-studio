import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80";

const CATEGORIES = [
  "All",
  "Hair",
  "Skin",
  "Nails & Brows",
  "Bridal & Spa",
];

const services = [
  {
    id: 1,
    name: "Luxury Hair Styling",
    group: "Hair",
    category: "Signature Couture",
    description:
      "Bespoke blowout, silk waves, or editorial updo tailored to your face frame.",
    price: 499,
    time: "45 min",
    image:
      "https://images.unsplash.com/photo-1560869713-da86a9ecb4e4?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Premium Hair Spa",
    group: "Hair",
    category: "Deep Ritual",
    description:
      "Botanical scalp infusion, keratin repair mask, and aromatic steam therapy.",
    price: 799,
    time: "60 min",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Luxury Facial",
    group: "Skin",
    category: "Radiance Therapy",
    description:
      "Deep hydration, lymphatic sculpting massage, and luminous botanical glow.",
    price: 599,
    time: "45 min",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Nail Art & Care",
    group: "Nails & Brows",
    category: "Atelier Finish",
    description:
      "Cuticle care, hand spa exfoliation, and precision gel or couture nail art.",
    price: 699,
    time: "60 min",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "24K Gold Glow Facial",
    group: "Skin",
    category: "Luminosity Ritual",
    description:
      "Gold-infused serum, facial lift massage, and soothing mask for instant bridal radiance.",
    price: 1499,
    time: "75 min",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Brow Sculpt & Lash Lift",
    group: "Nails & Brows",
    category: "Frame & Gaze",
    description:
      "Precision brow shaping and keratin lash lift for a defined, effortless look.",
    price: 549,
    time: "40 min",
    image:
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    name: "Aromatherapy Body Spa",
    group: "Bridal & Spa",
    category: "Serene Escape",
    description:
      "Calming essential oil massage and warm compress therapy to release deep tension.",
    price: 1799,
    time: "75 min",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    name: "Bridal & Party Glam Makeup",
    group: "Bridal & Spa",
    category: "Occasion Couture",
    description:
      "Long-wear luminous skin prep, sculpted eyes, custom lashes, and hair styling.",
    price: 4999,
    time: "120 min",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
  },
];

const Women = () => {
  const [selectedGroup, setSelectedGroup] = useState("All");

  const filteredServices = useMemo(() => {
    if (selectedGroup === "All") return services;
    return services.filter((item) => item.group === selectedGroup);
  }, [selectedGroup]);

  return (
    <main className="min-h-screen bg-[#090807] text-white selection:bg-[#C9A96E]/30 selection:text-[#F8E5BC]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-165 w-full items-center overflow-hidden border-b border-[#C9A96E]/20 bg-[#0E0C0A]">
        <img
          src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury women's beauty and styling experience"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />

        {/* Layered Obsidian Vignette */}
        <div className="absolute inset-0 bg-linear-to-r from-[#090807] via-[#090807]/80 to-[#090807]/20" />
        <div className="absolute inset-0 bg-linear-to-t from-[#090807] via-transparent to-[#090807]/45" />

        <div className="relative z-10 mx-auto flex w-full max-w-screen-2xl items-center px-5 py-24 md:px-10">
          <div className="max-w-2xl">
            {/* Eyebrow Pill */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C9A96E]/35 bg-[#15120E]/85 px-4 py-1.5 backdrop-blur-md">
              <Sparkles size={13} className="text-[#E8CC99]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E8CC99]">
                The Art of Beauty
              </span>
            </div>

            <h1 className="font-serif text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
              Elegance
              <br />
              Is Your
              <br />
              <span className="bg-linear-to-r from-[#F3DCAB] via-[#E8CC99] to-[#C5A265] bg-clip-text italic text-transparent">
                Signature.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
              Discover bespoke beauty treatments, couture hair styling, and
              restorative self-care rituals crafted to make every moment
              effortless.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#E8CC99]/60 bg-linear-to-r from-[#B89252] via-[#E8CC99] to-[#C6A264] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#0E0D0B] shadow-[0_8px_28px_rgba(201,169,110,0.28)] ring-1 ring-inset ring-white/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(232,204,153,0.45)] active:translate-y-0 active:scale-98"
              >
                <span
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  aria-hidden="true"
                />
                <span className="relative z-10">Explore Services</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={2.4}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <Link
                to="/booking"
                className="inline-flex items-center gap-2 rounded-full border border-[#C9A96E]/40 bg-[#15120E]/80 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8CC99] backdrop-blur-md transition-all duration-300 hover:border-[#E8CC99] hover:bg-[#C9A96E]/15 hover:text-white"
              >
                <span>Reserve Session</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Corner Editorial Stamp */}
        <div className="absolute right-10 bottom-7 hidden text-[11px] font-medium uppercase tracking-[0.32em] text-[#E8CC99]/75 md:block">
          Beauty • Care • Confidence
        </div>
      </section>

      {/* EDITORIAL INTRO */}
      <section className="relative px-5 py-20 text-center md:px-10">
        <div className="mx-auto max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A96E]">
            Welcome to Luxury
          </p>

          <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Beauty Beyond Expectations
          </h2>

          <div className="mx-auto my-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-linear-to-r from-transparent to-[#C9A96E]" />
            <Sparkles size={14} className="text-[#E8CC99]" />
            <span className="h-px w-10 bg-linear-to-l from-transparent to-[#C9A96E]" />
          </div>

          <p className="text-base leading-relaxed text-white/65">
            Every detail matters. Indulge in master hair artistry and radiant
            skin rituals inside a serene sanctuary built around your schedule.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section
        id="services"
        className="mx-auto max-w-screen-2xl px-5 pb-24 md:px-10"
      >
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C9A96E]">
              Exclusive Treatments ({filteredServices.length})
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-white md:text-4xl">
              Women&apos;s Services
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((tab) => {
              const active = selectedGroup === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedGroup(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                    active
                      ? "bg-linear-to-r from-[#B89252] via-[#E8CC99] to-[#C6A264] text-[#0E0D0B]"
                      : "border border-[#C9A96E]/25 bg-[#13100D] text-white/70 hover:border-[#E8CC99]/60 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#C9A96E]/20 bg-[#13100D] shadow-[0_16px_40px_rgba(0,0,0,0.6)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#E8CC99]/60 hover:bg-[#181410] hover:shadow-[0_24px_50px_rgba(201,169,110,0.14)]"
            >
              {/* Image Container */}
              <div className="relative h-68 overflow-hidden bg-[#1D1814]">
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#13100D] via-black/20 to-transparent" />

                {/* Top Category Badge */}
                <span className="absolute top-3.5 left-3.5 rounded-full border border-[#C9A96E]/35 bg-[#090807]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8CC99] backdrop-blur-md">
                  {service.category}
                </span>

                {/* Duration Badge */}
                <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090807]/85 px-3 py-1 text-xs text-white/85 backdrop-blur-md">
                  <Clock size={12} className="text-[#C9A96E]" />
                  <span>{service.time}</span>
                </span>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-serif text-xl font-semibold tracking-wide text-white transition-colors duration-300 group-hover:text-[#F3DCAB]">
                    {service.name}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-white/45">
                      Starting At
                    </span>
                    <span className="font-serif text-2xl font-semibold text-[#E8CC99]">
                      ₹{service.price}
                    </span>
                  </div>

                  <Link
                    to="/booking"
                    state={{ selectedService: service.name }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A96E]/50 bg-[#1A1611] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#E8CC99] transition-all duration-300 hover:border-[#E8CC99] hover:bg-linear-to-r hover:from-[#B89252] hover:to-[#E8CC99] hover:text-[#0E0D0B]"
                  >
                    <span>Book Now</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BOTTOM CONCIERGE BANNER */}
      <section className="relative overflow-hidden border-t border-[#C9A96E]/25 bg-[#0D0B09] px-5 py-20 text-center md:px-10">
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-56 w-full max-w-xl -translate-x-1/2 rounded-full bg-radial from-[#C9A96E]/15 via-[#C9A96E]/5 to-transparent blur-2xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A96E]">
            Your Moment of Self-Care
          </p>

          <h2 className="mt-4 font-serif text-4xl font-bold text-white md:text-5xl">
            Because You Deserve Luxury.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/65">
            Step away from the rush and experience beauty rituals tailored
            exclusively around you.
          </p>

          <Link
            to="/booking"
            className="group relative mt-8 inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#E8CC99]/60 bg-linear-to-r from-[#B89252] via-[#E8CC99] to-[#C6A264] px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#0E0D0B] shadow-[0_8px_28px_rgba(201,169,110,0.28)] ring-1 ring-inset ring-white/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(232,204,153,0.45)] active:translate-y-0 active:scale-98"
          >
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              aria-hidden="true"
            />
            <span className="relative z-10">Book Your Session</span>
            <ArrowUpRight
              size={16}
              strokeWidth={2.4}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Women;