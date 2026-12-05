import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Crown,
  Sparkles,
  Leaf,
  Award,
  ShieldCheck,
  ArrowUpRight,
  Star,
  Clock,
  MapPin,
} from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80";

const STUDIO_IMAGES = {
  atelier:
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
  barberSuite:
    "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=80",
  spaSanctuary:
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
};

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: "Botanical & Plex Formulas",
    description:
      "Ammonia-free color, bond-building treatments, and cold-pressed botanical oils selected for scalp and skin health.",
  },
  {
    icon: Award,
    title: "Master Artisans",
    description:
      "Senior hair architects, bridal makeup artists, and Ayurvedic therapists trained in contemporary editorial technique.",
  },
  {
    icon: ShieldCheck,
    title: "Hospital-Grade Hygiene",
    description:
      "Autoclave-sterilized tools, sealed single-use kits, and private VIP suites for unhurried, calm appointments.",
  },
  {
    icon: Sparkles,
    title: "Tailored Consultations",
    description:
      "Every session begins with face-shape, hair-texture, and skin-barrier diagnostics before any service starts.",
  },
];

const ARTISTS = [
  {
    id: 1,
    name: "Rohan Mehta",
    role: "Creative Director — Hair & Grooming",
    experience: "11 yrs exp",
    specialty: "Precision Cuts, Fades & Straight-Razor Sculpting",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Ananya Kapoor",
    role: "Lead Bridal & Editorial Makeup Artist",
    experience: "9 yrs exp",
    specialty: "HD Airbrush Bridal, Soft Glam & Balayage Toning",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Meera Nair",
    role: "Senior Skin & Ayurvedic Spa Specialist",
    experience: "8 yrs exp",
    specialty: "24K Radiance Facials, Hydra Rituals & Shirodhara",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80",
  },
];

const STATS = [
  { value: "24+", label: "Bespoke Rituals" },
  { value: "15K+", label: "Happy Guests" },
  { value: "4.9 ★", label: "Average Rating" },
  { value: "100%", label: "Sanitized Tools" },
];

const About = () => {
  const navigate = useNavigate();

  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <div className="min-h-screen bg-[#0b0a09] font-sans text-[#f5f2eb] antialiased selection:bg-[#d4af6a] selection:text-black">
      {/* Top Bar */}
      <div className="border-b border-white/10 bg-[#12100d] px-4 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4af6a]">
        Crafted For Unhurried Luxury • Open Daily 10:00 AM – 8:30 PM
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-20 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(212, 175, 106, 0.16), transparent 65%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#d4af6a]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#d4af6a]/35 bg-[#171410]/90 px-5 py-2 text-[#e2c285]">
            <Crown size={15} className="text-[#d4af6a]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
              Our Story &amp; Philosophy
            </span>
          </div>

          <h1 className="font-serif text-4xl font-normal leading-tight text-white sm:text-6xl md:text-7xl">
            Where Calm Precision Meets{" "}
            <span className="italic text-[#d4af6a]">Modern Artistry</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm font-light leading-7 text-stone-400 md:text-base">
            We created our studio to replace rushed salon queues with a quiet,
            refined sanctuary—combining technical hair and skin artistry with
            warm, attentive hospitality.
          </p>
        </div>
      </section>

      {/* Story + Visual Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 md:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d4af6a]">
              The Luxe Standard
            </p>
            <h2 className="font-serif text-3xl text-white md:text-5xl">
              Thoughtful Grooming &amp; Beauty For Every Guest
            </h2>
            <p className="text-sm leading-7 text-stone-400">
              Whether you visit for a sharp everyday cut, dimensional hair
              color, a bridal look, or a restorative facial and head spa, every
              service follows clear pricing in ₹ with transparent time estimates.
            </p>
            <p className="text-sm leading-7 text-stone-400">
              Our artists listen first, recommend only what suits your hair or
              skin type, and finish every appointment with practical home-care
              guidance.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate("/services")}
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#e0bf7e] to-[#b89049] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-black transition hover:brightness-110"
              >
                <span>Explore Services</span>
                <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => navigate("/booking")}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[#d4af6a] hover:text-[#ead09c]"
              >
                <span>Book Appointment</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="col-span-2 overflow-hidden rounded-2xl border border-white/10 bg-[#141210]">
              <img
                src={STUDIO_IMAGES.atelier}
                alt="Luxe salon styling stations"
                onError={handleImgError}
                className="aspect-16/10 w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141210]">
              <img
                src={STUDIO_IMAGES.barberSuite}
                alt="Grooming and hot towel shaving suite"
                onError={handleImgError}
                className="aspect-4/3 w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141210]">
              <img
                src={STUDIO_IMAGES.spaSanctuary}
                alt="Spa and relaxation sanctuary"
                onError={handleImgError}
                className="aspect-4/3 w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-16 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-[#141210] p-6 sm:grid-cols-4 md:p-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-3xl text-[#e0bf7e] md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Guests Choose Us */}
      <section className="border-y border-white/10 bg-[#12100d] px-4 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d4af6a]">
              Our Standards
            </p>
            <h2 className="font-serif text-3xl text-white md:text-5xl">
              Crafted Around Comfort &amp; Care
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#141210] p-6 transition hover:border-[#d4af6a]/50"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#d4af6a]/30 bg-[#d4af6a]/10 text-[#d4af6a]">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-serif text-xl text-white">{item.title}</h3>
                  <p className="mt-2.5 text-xs leading-6 text-stone-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lead Artists */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d4af6a]">
              Leadership Team
            </p>
            <h2 className="font-serif text-3xl text-white md:text-5xl">
              Meet Our Lead Artists
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-stone-400">
            <Star size={14} className="fill-[#d4af6a] text-[#d4af6a]" />
            <span>Senior &amp; Creative Director slots available</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {ARTISTS.map((artist) => (
            <article
              key={artist.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#141210] transition hover:border-[#d4af6a]/50"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-[#1e1b17]">
                <img
                  src={artist.image}
                  alt={artist.name}
                  onError={handleImgError}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#141210] via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-full border border-white/15 bg-black/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#e0bf7e]">
                  {artist.experience}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl text-white">
                  {artist.name}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#d4af6a]">
                  {artist.role}
                </p>
                <p className="mt-3 text-xs leading-6 text-stone-400">
                  {artist.specialty}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Studio Hours & CTA */}
      <section className="border-t border-white/10 bg-[#12100d] px-4 py-16 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 rounded-3xl border border-[#d4af6a]/30 bg-[#141210] p-8 text-center md:flex-row md:p-12 md:text-left">
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d4af6a]">
              Visit The Studio
            </p>
            <h2 className="font-serif text-3xl text-white md:text-4xl">
              Ready For Your Next <span className="italic text-[#d4af6a]">Session?</span>
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-5 pt-1 text-xs text-stone-400 md:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-[#d4af6a]" />
                <span>Mon–Sun: 10:00 AM – 8:30 PM</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-[#d4af6a]" />
                <span>By Appointment &amp; Walk-In</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/booking")}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-linear-to-r from-[#e0bf7e] to-[#b89049] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:brightness-110"
          >
            <span>Book Your Appointment</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;