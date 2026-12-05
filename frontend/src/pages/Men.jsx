import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Scissors, Sparkles } from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80";

const CATEGORIES = ["All", "Hair", "Beard", "Combos", "Skin & Spa"];

const services = [
  {
    id: 1,
    name: "Classic Haircut",
    group: "Hair",
    category: "Signature Cut",
    description:
      "Tailored scissor & clipper cut, relaxing wash, and blow-dry finish.",
    price: 199,
    time: "30 min",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Beard Styling",
    group: "Beard",
    category: "Precision Trim",
    description:
      "Hot towel prep, razor line-up, beard sculpting, and nourishing oil.",
    price: 149,
    time: "20 min",
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Hair & Beard Combo",
    group: "Combos",
    category: "Most Popular",
    description:
      "Complete executive haircut paired with precision beard detailing.",
    price: 299,
    time: "45 min",
    image:
      "https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Hair Spa",
    group: "Skin & Spa",
    category: "Deep Therapy",
    description:
      "Revitalizing scalp massage, deep conditioning mask, and steam therapy.",
    price: 399,
    time: "45 min",
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Royal Hot Towel Shave",
    group: "Beard",
    category: "Classic Ritual",
    description:
      "Eucalyptus steam towels, rich sandalwood lather, straight-razor shave, and cooling balm.",
    price: 249,
    time: "35 min",
    image:
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Charcoal De-Tan Facial",
    group: "Skin & Spa",
    category: "Skin Renewal",
    description:
      "Activated charcoal detox mask, gentle exfoliation, and hydrating massage to clear tan and dullness.",
    price: 699,
    time: "45 min",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    name: "Executive Buff & Manicure",
    group: "Skin & Spa",
    category: "Hand Care",
    description:
      "Clean nail shaping, cuticle grooming, soothing hand massage, and natural matte buff.",
    price: 349,
    time: "30 min",
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    name: "Groom & Event Ready Package",
    group: "Combos",
    category: "Special Occasion",
    description:
      "Signature haircut, beard sculpting, de-tan face cleanup, and camera-ready matte finish.",
    price: 1199,
    time: "90 min",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
  },
];

const Men = () => {
  const [selectedGroup, setSelectedGroup] = useState("All");

  const filteredServices = useMemo(() => {
    if (selectedGroup === "All") return services;
    return services.filter((item) => item.group === selectedGroup);
  }, [selectedGroup]);

  return (
    <div className="min-h-screen bg-[#090807] text-white selection:bg-[#C9A96E]/30 selection:text-[#F8E5BC]">
      {/* HERO SECTION */}
      <section className="relative flex min-h-160 w-full items-center overflow-hidden border-b border-[#C9A96E]/20">
        <img
          src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1800&q=80"
          alt="Men's premium grooming and haircut"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Layered Obsidian Vignette */}
        <div className="absolute inset-0 bg-linear-to-r from-[#090807] via-[#090807]/80 to-[#090807]/25" />
        <div className="absolute inset-0 bg-linear-to-t from-[#090807] via-transparent to-[#090807]/40" />

        <div className="relative z-10 mx-auto flex w-full max-w-screen-2xl flex-col justify-center px-5 py-24 md:px-10">
          {/* Eyebrow Badge */}
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#C9A96E]/35 bg-[#15120E]/85 px-4 py-1.5 backdrop-blur-md">
            <Scissors size={13} className="text-[#E8CC99]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E8CC99]">
              Premium Grooming Experience
            </span>
          </div>

          <h1 className="max-w-2xl font-serif text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
            Look Sharp.
            <br />
            <span className="bg-linear-to-r from-[#F3DCAB] via-[#E8CC99] to-[#C5A265] bg-clip-text italic text-transparent">
              Feel Confident.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
            Experience bespoke haircuts, precision beard sculpting, and
            restorative spa rituals crafted exclusively for the modern gentleman.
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
              <span>Book Direct</span>
            </Link>
          </div>
        </div>
      </section>

      {/* EDITORIAL INTRO */}
      <section className="relative px-5 py-20 text-center md:px-10">
        <div className="mx-auto max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C9A96E]">
            The Gentleman&apos;s Club
          </p>

          <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Grooming That Defines You
          </h2>

          <div className="mx-auto my-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-linear-to-r from-transparent to-[#C9A96E]" />
            <Sparkles size={14} className="text-[#E8CC99]" />
            <span className="h-px w-10 bg-linear-to-l from-transparent to-[#C9A96E]" />
          </div>

          <p className="text-base leading-relaxed text-white/65">
            From timeless scissor cuts to modern razor beard contours, discover
            precision grooming rituals tailored to your personal style.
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
              Our Expertise ({filteredServices.length})
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-white md:text-4xl">
              Men&apos;s Services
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
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#13100D] via-black/20 to-transparent" />

                {/* Top Category Tag */}
                <span className="absolute top-3.5 left-3.5 rounded-full border border-[#C9A96E]/35 bg-[#090807]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8CC99] backdrop-blur-md">
                  {service.category}
                </span>

                {/* Duration Badge */}
                <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090807]/85 px-3 py-1 text-xs text-white/85 backdrop-blur-md">
                  <Clock size={12} className="text-[#C9A96E]" />
                  <span>{service.time}</span>
                </span>
              </div>

              {/* Card Body */}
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
                    <p className="font-serif text-2xl font-semibold text-[#E8CC99]">
                      ₹{service.price}
                    </p>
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
            Your Style • Your Identity
          </p>

          <h2 className="mt-4 font-serif text-4xl font-bold text-white md:text-5xl">
            Ready For A Fresh Look?
          </h2>

          <p className="mt-4 text-base text-white/65">
            Reserve your chair with our master stylists and enjoy zero waiting
            time.
          </p>

          <Link
            to="/booking"
            className="group relative mt-8 inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#E8CC99]/60 bg-linear-to-r from-[#B89252] via-[#E8CC99] to-[#C6A264] px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#0E0D0B] shadow-[0_8px_28px_rgba(201,169,110,0.28)] ring-1 ring-inset ring-white/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(232,204,153,0.45)] active:translate-y-0 active:scale-98"
          >
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              aria-hidden="true"
            />
            <span className="relative z-10">Book Your Appointment</span>
            <ArrowUpRight
              size={16}
              strokeWidth={2.4}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Men;