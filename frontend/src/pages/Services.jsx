import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Clock,
  ArrowUpRight,
  Crown,
  Search,
  X,
  Star,
  ShieldCheck,
  Award,
  Leaf,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80";

const SERVICES_DATA = [
  // ================= HAIR (4) =================
  {
    id: 1,
    name: "Signature Precision Haircut",
    category: "Hair",
    gender: "Men",
    price: 499,
    duration: "45 min",
    badge: "Bestseller",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
    description:
      "Bespoke architectural cut tailored to your bone structure, finished with an invigorating scalp wash and matte styling.",
    highlights: ["Consultation", "Aromatic Wash", "Blowout & Style"],
  },
  {
    id: 2,
    name: "Couture Layers & Silk Blowout",
    category: "Hair",
    gender: "Women",
    price: 899,
    duration: "60 min",
    badge: "Signature",
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
    description:
      "Fluid, movement-rich layering paired with a velvety salon blowout for effortless red-carpet volume and shine.",
    highlights: ["Face-Framing Cut", "Keratin Mist", "Velvet Blowout"],
  },
  {
    id: 3,
    name: "Keratin Smooth & Gloss Therapy",
    category: "Hair",
    gender: "Unisex",
    price: 3499,
    duration: "150 min",
    badge: "Signature",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    description:
      "Formaldehyde-free botanical protein infusion that eliminates frizz and imparts liquid-glass luminosity for up to 4 months.",
    highlights: ["Frizz Elimination", "Mirror Shine", "Aftercare Serum"],
  },
  {
    id: 4,
    name: "Balayage & Dimensional Color",
    category: "Hair",
    gender: "Women",
    price: 4299,
    duration: "180 min",
    badge: "New",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
    description:
      "Hand-painted sun-kissed ribbons and seamless root melting crafted with bond-building plex protection.",
    highlights: ["Bond Care", "Custom Toning", "Silk Finish"],
  },

  // ================= GROOMING (4) =================
  {
    id: 5,
    name: "Executive Beard Sculpting",
    category: "Grooming",
    gender: "Men",
    price: 349,
    duration: "30 min",
    badge: "Bestseller",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80",
    description:
      "Precision straight-razor cheek alignment, symmetrical fading, and warm cedarwood beard oil conditioning.",
    highlights: ["Straight-Razor Edge", "Steam Compress", "Cedarwood Oil"],
  },
  {
    id: 6,
    name: "Royal Hot Towel Shave",
    category: "Grooming",
    gender: "Men",
    price: 449,
    duration: "40 min",
    badge: "Signature",
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80",
    description:
      "Old-world barbering ritual featuring eucalyptus-infused hot towels, sandalwood lather, and cooling alum stone therapy.",
    highlights: ["Triple Hot Towel", "Sandalwood Lather", "Post-Shave Balm"],
  },
  {
    id: 7,
    name: "Architectural Brow & Lash Sculpt",
    category: "Grooming",
    gender: "Women",
    price: 499,
    duration: "35 min",
    badge: null,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80",
    description:
      "Golden-ratio brow mapping, gentle precision shaping, and keratin lash lift for an effortlessly lifted gaze.",
    highlights: ["Golden-Ratio Map", "Organic Tint", "Soothing Aloe"],
  },
  {
    id: 8,
    name: "Complete Gentleman's Detox",
    category: "Grooming",
    gender: "Unisex",
    price: 1199,
    duration: "75 min",
    badge: "Popular",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80",
    description:
      "Full grooming renewal combining precision hair styling, brow detailing, ear/nose tidy, and energizing scalp tonic.",
    highlights: ["Full Detail", "Scalp Tonic", "Shoulder Press"],
  },

  // ================= SKIN (4) =================
  {
    id: 9,
    name: "24K Gold Radiance Facial",
    category: "Skin",
    gender: "Women",
    price: 2499,
    duration: "75 min",
    badge: "Signature",
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    description:
      "Pure 24-karat gold leaf serum and lymphatic sculpting massage to boost collagen, firm contours, and illuminate dull skin.",
    highlights: ["24K Gold Leaf", "Lymphatic Lift", "LED Phototherapy"],
  },
  {
    id: 10,
    name: "Hydra-Glow Glass Skin Ritual",
    category: "Skin",
    gender: "Unisex",
    price: 2199,
    duration: "60 min",
    badge: "Bestseller",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80",
    description:
      "Multi-stage vortex hydro-dermabrasion infused with hyaluronic acid and peptides for poreless, dewy luminosity.",
    highlights: ["Vortex Extraction", "Hyaluronic Infusion", "Cryo Globe Seal"],
  },
  {
    id: 11,
    name: "De-Tan & Activated Charcoal Detox",
    category: "Skin",
    gender: "Men",
    price: 1299,
    duration: "50 min",
    badge: null,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80",
    description:
      "Deep-cleansing Japanese binchotan charcoal and lactic acid peel engineered to reverse sun damage and urban pollution.",
    highlights: ["Charcoal Mask", "Ultrasonic Cleanse", "SPF Defense"],
  },
  {
    id: 12,
    name: "Caviar Collagen Anti-Aging Ritual",
    category: "Skin",
    gender: "Unisex",
    price: 2999,
    duration: "80 min",
    badge: "New",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
    description:
      "Cellular renewal treatment enriched with marine caviar extracts and micro-current toning for visibly firmer skin.",
    highlights: ["Micro-Current Lift", "Caviar Ampoule", "Neck & Décolleté"],
  },

  // ================= MAKEUP (4) =================
  {
    id: 13,
    name: "Airbrush Bridal Couture",
    category: "Makeup",
    gender: "Women",
    price: 12999,
    duration: "180 min",
    badge: "Signature",
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
    description:
      "HD waterproof silicone airbrush artistry with luxury international couture cosmetics, mink lashes, and hairstyling.",
    highlights: ["HD Airbrush", "Couture Hairdo", "Draping & Lashes"],
  },
  {
    id: 14,
    name: "Red Carpet Evening & Party Glam",
    category: "Makeup",
    gender: "Women",
    price: 3499,
    duration: "90 min",
    badge: "Bestseller",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80",
    description:
      "Luminous soft-glam or sultry editorial eye artistry designed to photograph flawlessly under any lighting.",
    highlights: ["Skin Prep Primer", "Custom Lashes", "16-Hr Lock Mist"],
  },
  {
    id: 15,
    name: "Editorial Groom & Camera Ready",
    category: "Makeup",
    gender: "Men",
    price: 2499,
    duration: "60 min",
    badge: null,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    description:
      "Invisible, natural skin-perfecting color correction, shine control, and hair detailing for weddings and shoots.",
    highlights: ["Invisible Finish", "Under-Eye Brighten", "Matte HD Veil"],
  },
  {
    id: 16,
    name: "Engagement & Cocktail Luminous Look",
    category: "Makeup",
    gender: "Unisex",
    price: 4999,
    duration: "110 min",
    badge: "New",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=800&q=80",
    description:
      "Dewy, glass-skin celebration styling tailored to your outfit palette, jewelry, and evening event ambiance.",
    highlights: ["Color Analysis", "Glass Skin Glow", "Touch-Up Kit"],
  },

  // ================= SPA (4) =================
  {
    id: 17,
    name: "Aromatherapy Deep Tissue Massage",
    category: "Spa",
    gender: "Unisex",
    price: 2299,
    duration: "75 min",
    badge: "Bestseller",
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    description:
      "Targeted myofascial release using warm French lavender and sweet almond essential oils to dissolve deep tension.",
    highlights: ["Custom Oil Blend", "Steam Suite Access", "Herbal Elixir"],
  },
  {
    id: 18,
    name: "Shirodhara Ayurvedic Head Spa",
    category: "Spa",
    gender: "Unisex",
    price: 1899,
    duration: "60 min",
    badge: "Signature",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    description:
      "Continuous rhythmic stream of warm herb-infused sesame oil over the third eye paired with marma-point scalp massage.",
    highlights: ["Warm Herb Stream", "Marma Pressure", "Deep Sleep Aid"],
  },
  {
    id: 19,
    name: "Himalayan Hot Stone Therapy",
    category: "Spa",
    gender: "Women",
    price: 2699,
    duration: "90 min",
    badge: null,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80",
    description:
      "Hand-carved basalt and pink Himalayan salt stones radiate soothing warmth to restore energetic balance and circulation.",
    highlights: ["Mineral Salt Stones", "Full Body Flow", "Rose Quartz Mist"],
  },
  {
    id: 20,
    name: "Sports Recovery & Thai Stretch",
    category: "Spa",
    gender: "Men",
    price: 2199,
    duration: "75 min",
    badge: "Popular",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80",
    description:
      "Dynamic assisted stretching combined with arnica-infused deep muscle therapy to accelerate athletic recovery.",
    highlights: ["Assisted Stretch", "Arnica Balm", "Joint Mobility"],
  },

  // ================= NAILS (4) =================
  {
    id: 21,
    name: "Luxury Gel Extensions & Nail Art",
    category: "Nails",
    gender: "Women",
    price: 1499,
    duration: "75 min",
    badge: "Bestseller",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    description:
      "Feather-light Japanese builder gel extensions finished with bespoke chrome, French ombré, or minimalist gold foil art.",
    highlights: ["Cuticle Care", "Japanese Gel", "Custom Foil Art"],
  },
  {
    id: 22,
    name: "Spa Pedicure & Reflexology",
    category: "Nails",
    gender: "Unisex",
    price: 1199,
    duration: "60 min",
    badge: "Signature",
    rating: 5.0,
    image:
      "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80",
    description:
      "Rose-petal mineral soak, volcanic pumice exfoliation, warm paraffin wax mask, and 20-minute pressure-point foot massage.",
    highlights: ["Paraffin Cocoon", "Reflexology", "Shea Butter Wrap"],
  },
  {
    id: 23,
    name: "Executive Buff & Cuticle Manicure",
    category: "Nails",
    gender: "Men",
    price: 599,
    duration: "40 min",
    badge: null,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80",
    description:
      "Clean, precision nail shaping, cuticle detailing, hydrating hand massage, and natural matte or high-shine buff.",
    highlights: ["Precision Trim", "Hand Massage", "Natural Buff"],
  },
  {
    id: 24,
    name: "BIAB Strengthening & French Tips",
    category: "Nails",
    gender: "Women",
    price: 1299,
    duration: "65 min",
    badge: "New",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=80",
    description:
      "Builder-In-A-Bottle nutrient overlay that fortifies natural nails while delivering a timeless micro-French manicure.",
    highlights: ["Nail Fortifier", "Micro-French", "Cuticle Elixir"],
  },
];

const CATEGORIES = [
  "All",
  "Hair",
  "Grooming",
  "Skin",
  "Makeup",
  "Spa",
  "Nails",
];

const GENDERS = ["All", "Men", "Women", "Unisex"];

const Service = () => {
  const navigate = useNavigate();

  const [gender, setGender] = useState("All");
  const [category, setCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const handleBookService = (service) => {
    navigate("/booking", { state: { service } });
  };

  const categoryCounts = useMemo(() => {
    const counts = { All: 0 };
    CATEGORIES.forEach((cat) => {
      if (cat !== "All") counts[cat] = 0;
    });

    SERVICES_DATA.forEach((service) => {
      const matchesGender = gender === "All" || service.gender === gender;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);

      if (matchesGender && matchesSearch) {
        counts.All += 1;
        counts[service.category] = (counts[service.category] || 0) + 1;
      }
    });

    return counts;
  }, [gender, searchQuery]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SERVICES_DATA.filter((service) => {
      const genderMatch = gender === "All" || service.gender === gender;
      const categoryMatch = category === "All" || service.category === category;
      const searchMatch =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);

      return genderMatch && categoryMatch && searchMatch;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [gender, category, searchQuery, sortBy]);

  const resetAllFilters = () => {
    setGender("All");
    setCategory("All");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <div className="min-h-screen bg-[#0b0a09] font-sans text-[#f5f2eb] antialiased selection:bg-[#d4af6a] selection:text-black">
      {/* Top Announcement Strip */}
      <div className="border-b border-white/10 bg-[#12100d] px-4 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4af6a]">
        Complimentary Herbal Elixir &amp; Personalized Consultation With Every
        Ritual
      </div>

      {/* ================= HERO SECTION ================= */}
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#d4af6a]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#d4af6a]/35 bg-[#171410]/90 px-5 py-2 text-[#e2c285] backdrop-blur-md">
            <Crown size={15} className="text-[#d4af6a]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
              Luxe Atelier &amp; Sanctuary
            </span>
          </div>

          <h1 className="font-serif text-4xl font-normal leading-tight tracking-tight text-white sm:text-6xl md:text-7xl">
            Curated Artistry in{" "}
            <span className="block italic text-[#d4af6a] sm:inline">
              Beauty &amp; Grooming
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm font-light leading-7 text-stone-400 md:text-base">
            Immerse yourself in bespoke hair couture, precision barbering,
            clinical radiance facials, and holistic Ayurvedic spa rituals
            crafted by master artisans.
          </p>

          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4 border-y border-white/10 py-5 text-xs text-stone-300">
            <div className="flex flex-col items-center justify-center gap-1.5 sm:flex-row sm:gap-2">
              <Leaf size={15} className="text-[#d4af6a]" />
              <span className="tracking-wide">Botanical Formulas</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1.5 border-x border-white/10 px-2 sm:flex-row sm:gap-2">
              <Award size={15} className="text-[#d4af6a]" />
              <span className="tracking-wide">Master Stylists</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1.5 sm:flex-row sm:gap-2">
              <ShieldCheck size={15} className="text-[#d4af6a]" />
              <span className="tracking-wide">Private VIP Suites</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STICKY FILTER & SEARCH BAR ================= */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-[#0b0a09]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {GENDERS.map((item) => {
                const active = gender === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setGender(item)}
                    className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                      active
                        ? "bg-linear-to-r from-[#e0bf7e] to-[#b89049] text-black shadow-lg shadow-[#d4af6a]/20"
                        : "border border-white/15 bg-white/5 text-stone-400 hover:border-[#d4af6a]/50 hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search rituals, facials, hair..."
                  className="w-full rounded-full border border-white/15 bg-[#151310] py-2 pl-10 pr-9 text-xs text-white placeholder-stone-500 transition focus:border-[#d4af6a] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="relative flex items-center">
                <SlidersHorizontal
                  size={14}
                  className="pointer-events-none absolute left-3.5 text-[#d4af6a]"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort services"
                  className="w-full appearance-none rounded-full border border-white/15 bg-[#151310] py-2 pl-9 pr-8 text-xs text-stone-300 transition focus:border-[#d4af6a] focus:outline-none sm:w-auto"
                >
                  <option value="featured">Sort: Curated</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((item) => {
              const active = category === item;
              const count = categoryCounts[item] ?? 0;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`group flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all duration-300 ${
                    active
                      ? "border-[#d4af6a] bg-[#d4af6a]/15 text-[#ead09c]"
                      : "border-white/5 bg-white/5 text-stone-400 hover:border-white/15 hover:text-white"
                  }`}
                >
                  <span>{item}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active
                        ? "bg-[#d4af6a] text-black"
                        : "bg-white/10 text-stone-400 group-hover:text-white"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= MAIN SERVICE CATALOG ================= */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 md:py-20">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.25em] text-[#d4af6a]">
              {gender === "All" ? "Complete Menu" : `${gender}'s Collection`} •{" "}
              {category === "All" ? "All Categories" : category}
            </p>
            <h2 className="font-serif text-3xl font-normal text-white md:text-5xl">
              {category === "All"
                ? "Bespoke Salon & Spa Menu"
                : `${category} Rituals & Treatments`}
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs text-stone-400">
            <span>
              Showing{" "}
              <strong className="font-semibold text-white">
                {filteredServices.length}
              </strong>{" "}
              {filteredServices.length === 1 ? "ritual" : "rituals"}
            </span>
            {(gender !== "All" || category !== "All" || searchQuery) && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-[#d4af6a] underline underline-offset-4 hover:text-[#edd39e]"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                onClick={() => handleBookService(service)}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141210] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#d4af6a]/60 hover:shadow-2xl hover:shadow-[#d4af6a]/10"
              >
                <div className="relative aspect-4/3 w-full overflow-hidden bg-[#1e1b17]">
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

                  <div className="absolute inset-0 bg-linear-to-t from-[#141210] via-black/20 to-black/30 opacity-90" />

                  <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#ead09c] backdrop-blur-md">
                      {service.gender}
                    </span>

                    {service.badge && (
                      <span className="rounded-full bg-[#d4af6a] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-black shadow-md">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e0bf7e]">
                      {service.category}
                    </span>

                    <div className="flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] text-amber-300 backdrop-blur-sm">
                      <Star
                        size={11}
                        className="fill-amber-300 text-amber-300"
                      />
                      <span>{service.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center gap-1.5 text-xs text-stone-400">
                    <Clock size={13} className="text-[#d4af6a]" />
                    <span>{service.duration}</span>
                  </div>

                  <h3 className="mb-2 font-serif text-xl font-medium leading-snug text-white transition-colors group-hover:text-[#e6c88a]">
                    {service.name}
                  </h3>

                  <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-stone-400">
                    {service.description}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-stone-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-stone-500">
                        Starting from
                      </span>
                      <span className="text-xl font-semibold tracking-tight text-[#e0bf7e]">
                        ₹{service.price.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBookService(service);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af6a]/50 bg-[#d4af6a]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#ead09c] transition-all duration-300 group-hover:border-[#d4af6a] group-hover:bg-[#d4af6a] group-hover:text-black"
                      aria-label={`Book Now for ${service.name}`}
                    >
                      <span>Book Now</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#141210] px-6 py-16 text-center">
            <p className="font-serif text-2xl text-white">
              No matching rituals found
            </p>
            <p className="mt-2 text-xs text-stone-400">
              Try clearing your search or switching gender and category filters.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 rounded-full bg-[#d4af6a] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-black hover:bg-[#e5c585]"
            >
              Show All Services
            </button>
          </div>
        )}
      </section>

      {/* Bottom CTA Banner */}
      <section className="border-t border-white/10 bg-[#12100d] px-6 py-16 text-center">
        <Sparkles className="mx-auto mb-4 text-[#d4af6a]" size={28} />
        <h2 className="font-serif text-3xl text-white md:text-4xl">
          Ready for a <span className="italic text-[#d4af6a]">Bespoke</span>{" "}
          Transformation?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-stone-400 sm:text-sm">
          Reserve your preferred time slot and stylist tier in seconds.
        </p>
        <button
          type="button"
          onClick={() => navigate("/booking")}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#d4af6a] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:bg-[#e5c585]"
        >
          <span>Book Your Appointment</span>
          <ArrowUpRight size={16} />
        </button>
      </section>
    </div>
  );
};

export default Service;