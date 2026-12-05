import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Crown,
  Sparkles,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  Scissors,
} from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=80";

const SIGNATURE_PACKAGES = [
  {
    id: "sig-cut",
    title: "Signature Hair & Beard Ritual",
    category: "Men Grooming",
    price: "₹499",
    duration: "45 min",
    description:
      "Precision haircut, hot-towel beard sculpting, and invigorating scalp massage.",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80",
    targetRoute: "/men",
    selectedService: "Signature Hair & Beard Ritual",
  },
  {
    id: "sig-glow",
    title: "Radiant Skin & Hair Spa",
    category: "Women & Spa",
    price: "₹1,299",
    duration: "75 min",
    description:
      "Deep-hydration facial therapy paired with nourishing hair care for instant glow.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    targetRoute: "/women",
    selectedService: "Radiant Skin & Hair Spa",
  },
  {
    id: "sig-event",
    title: "Event & Fest Styling",
    category: "Campus & Occasions",
    price: "₹899",
    duration: "60 min",
    description:
      "Polished hair styling, skin prep, and express grooming for fests, farewells, and shoots.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
    targetRoute: "/booking",
    selectedService: "Event & Fest Styling",
  },
];

const HIGHLIGHTS = [
  {
    icon: Scissors,
    title: "Trained Stylists",
    text: "Clean fades, modern cuts, and gentle skin treatments tailored to your style.",
  },
  {
    icon: Clock,
    title: "Quick Campus Slots",
    text: "Easy scheduling between classes with transparent pricing and duration.",
  },
  {
    icon: ShieldCheck,
    title: "Hygienic Tools",
    text: "Sanitized stations, fresh linens, and quality grooming products every session.",
  },
];

const Home = () => {
  const navigate = useNavigate();

  const handleBookService = (serviceName) => {
    navigate("/booking", { state: { selectedService: serviceName } });
  };

  return (
    <div className="min-h-screen bg-[#0b0a09] font-sans text-[#f5f2eb] antialiased selection:bg-[#d4af6a] selection:text-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 px-4 py-12 sm:px-8 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at top right, rgba(212, 175, 106, 0.18), transparent 60%)",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="space-y-6 text-center lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af6a]/35 bg-[#16130f] px-4 py-1.5 text-[#e8cc99]">
              <Crown size={14} className="text-[#d4af6a]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                LUXE Studio • Campus Edition
              </span>
            </div>

            <h1 className="font-serif text-4xl font-normal leading-[1.1] tracking-tight text-white sm:text-6xl">
              Refined Grooming &amp;{" "}
              <span className="italic text-[#d4af6a]">Editorial Care</span>
            </h1>

            <p className="mx-auto max-w-xl text-sm font-light leading-7 text-stone-300 sm:text-base lg:mx-0">
              Modern cuts, skin care, and event styling crafted in a calm dark
              and gold studio space—built for fast, reliable slots on campus.
            </p>

            <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
              <button
                type="button"
                onClick={() => navigate("/booking")}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e8cc99] to-[#c59b52] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-black shadow-lg shadow-[#d4af6a]/20 transition hover:brightness-110"
              >
                <span>Book Appointment</span>
                <ArrowUpRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => navigate("/men")}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#15120f] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone-200 transition hover:border-[#d4af6a] hover:text-[#e8cc99]"
              >
                <Sparkles size={14} className="text-[#d4af6a]" />
                <span>Explore Services</span>
              </button>
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#d4af6a]/25 bg-[#141210] shadow-2xl">
              <div className="aspect-4/3 w-full">
                <img
                  src={HERO_IMAGE}
                  alt="LUXE Studio interior with warm gold lighting and styling chairs"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a09] via-black/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/70 px-4 py-3 backdrop-blur-sm">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#d4af6a]">
                    Open Daily
                  </p>
                  <p className="text-xs font-medium text-white sm:text-sm">
                    10:00 AM – 8:30 PM • Student &amp; Event Slots
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#d4af6a]/40 bg-[#d4af6a]/15 px-3 py-1 text-[11px] font-semibold text-[#e8cc99]">
                  Campus Hub
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Packages Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d4af6a]">
              Curated Picks
            </p>
            <h2 className="mt-2 font-serif text-3xl text-white sm:text-4xl">
              Signature <span className="italic text-[#d4af6a]">Services</span>
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate("/men")}
              className="min-h-10 rounded-full border border-white/15 bg-[#141210] px-4 py-2 text-xs font-medium text-stone-200 transition hover:border-[#d4af6a] hover:text-[#e8cc99]"
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => navigate("/women")}
              className="min-h-10 rounded-full border border-white/15 bg-[#141210] px-4 py-2 text-xs font-medium text-stone-200 transition hover:border-[#d4af6a] hover:text-[#e8cc99]"
            >
              Women
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_PACKAGES.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#141210] transition hover:border-[#d4af6a]/45"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-[#1b1814]">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#e8cc99]">
                  {item.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl text-white">
                      {item.title}
                    </h3>
                    <span className="shrink-0 text-base font-semibold text-[#e8cc99]">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-400">
                    Estimated duration: {item.duration}
                  </p>
                  <p className="mt-3 text-xs leading-6 text-stone-300 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-2.5 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => handleBookService(item.selectedService)}
                    className="min-h-11 flex-1 rounded-full bg-[#d4af6a] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#e8cc99]"
                  >
                    Select &amp; Book
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(item.targetRoute)}
                    className="min-h-11 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-stone-200 transition hover:border-[#d4af6a] hover:text-[#e8cc99]"
                  >
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Studio Highlights */}
      <section className="border-t border-white/10 bg-[#110f0d] px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-[#161310] p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4af6a]/30 bg-[#d4af6a]/10 text-[#d4af6a]">
                  <Icon size={18} />
                </div>
                <h3 className="font-serif text-xl text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-stone-400 sm:text-sm">
                  {feature.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
