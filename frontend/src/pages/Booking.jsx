import React, { useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Crown,
  Calendar,
  Clock,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  User,
  Phone,
  Mail,
  FileText,
  Star,
  ShieldCheck,
  Award,
  IndianRupee,
  ChevronDown,
} from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80";

const ALL_SERVICES = [
  // HAIR
  {
    id: 1,
    name: "Signature Precision Haircut",
    category: "Hair",
    gender: "Men",
    price: 499,
    duration: "45 min",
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
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
    description:
      "Hand-painted sun-kissed ribbons and seamless root melting crafted with bond-building plex protection.",
    highlights: ["Bond Care", "Custom Toning", "Silk Finish"],
  },
  // GROOMING
  {
    id: 5,
    name: "Executive Beard Sculpting",
    category: "Grooming",
    gender: "Men",
    price: 349,
    duration: "30 min",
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
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80",
    description:
      "Full grooming renewal combining precision hair styling, brow detailing, ear/nose tidy, and energizing scalp tonic.",
    highlights: ["Full Detail", "Scalp Tonic", "Shoulder Press"],
  },
  // SKIN
  {
    id: 9,
    name: "24K Gold Radiance Facial",
    category: "Skin",
    gender: "Women",
    price: 2499,
    duration: "75 min",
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
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
    description:
      "Cellular renewal treatment enriched with marine caviar extracts and micro-current toning for visibly firmer skin.",
    highlights: ["Micro-Current Lift", "Caviar Ampoule", "Neck & Décolleté"],
  },
  // MAKEUP
  {
    id: 13,
    name: "Airbrush Bridal Couture",
    category: "Makeup",
    gender: "Women",
    price: 12999,
    duration: "180 min",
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
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=800&q=80",
    description:
      "Dewy, glass-skin celebration styling tailored to your outfit palette, jewelry, and evening event ambiance.",
    highlights: ["Color Analysis", "Glass Skin Glow", "Touch-Up Kit"],
  },
  // SPA
  {
    id: 17,
    name: "Aromatherapy Deep Tissue Massage",
    category: "Spa",
    gender: "Unisex",
    price: 2299,
    duration: "75 min",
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
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80",
    description:
      "Dynamic assisted stretching combined with arnica-infused deep muscle therapy to accelerate athletic recovery.",
    highlights: ["Assisted Stretch", "Arnica Balm", "Joint Mobility"],
  },
  // NAILS
  {
    id: 21,
    name: "Luxury Gel Extensions & Nail Art",
    category: "Nails",
    gender: "Women",
    price: 1499,
    duration: "75 min",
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
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=800&q=80",
    description:
      "Builder-In-A-Bottle nutrient overlay that fortifies natural nails while delivering a timeless micro-French manicure.",
    highlights: ["Nail Fortifier", "Micro-French", "Cuticle Elixir"],
  },
];

const STYLIST_TIERS = [
  {
    id: "senior",
    name: "Senior Artist",
    extra: 0,
    desc: "5+ yrs luxury salon mastery",
  },
  {
    id: "director",
    name: "Creative Director",
    extra: 300,
    desc: "Editorial & celebrity specialist",
  },
];

const ADDONS = [
  { id: "scalp-elixir", name: "Aromatic Scalp Elixir", price: 299 },
  { id: "keratin-shot", name: "Express Keratin Shine Shot", price: 499 },
  { id: "eye-mask", name: "24K Under-Eye Collagen Mask", price: 349 },
];

const TIME_SLOTS = [
  "10:30 AM",
  "12:00 PM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
  "06:00 PM",
  "07:30 PM",
];

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Receive service passed from Services page, or allow switching from dropdown
  const initialService = location.state?.service || ALL_SERVICES[0];
  const [selectedServiceId, setSelectedServiceId] = useState(initialService.id);

  const activeService = useMemo(
    () =>
      ALL_SERVICES.find((s) => s.id === Number(selectedServiceId)) ||
      initialService,
    [selectedServiceId, initialService]
  );

  // Tomorrow as default date
  const minDate = useMemo(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  }, []);

  const [bookingDate, setBookingDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  });
  const [bookingTime, setBookingTime] = useState("12:00 PM");
  const [stylistTier, setStylistTier] = useState("senior");
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const activeTier =
    STYLIST_TIERS.find((t) => t.id === stylistTier) || STYLIST_TIERS[0];

  const addonsTotal = useMemo(
    () =>
      ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
        (sum, a) => sum + a.price,
        0
      ),
    [selectedAddons]
  );

  const subtotal = activeService.price + activeTier.extra + addonsTotal;
  const totalAmount = subtotal;

  const formattedDate = useMemo(() => {
    if (!bookingDate) return "";
    const parsed = new Date(`${bookingDate}T00:00:00`);
    return parsed.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, [bookingDate]);

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    const randomCode = `LX-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(randomCode);
    setIsConfirmed(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0b0a09] font-sans text-[#f5f2eb] antialiased selection:bg-[#d4af6a] selection:text-black">
      {/* Top Bar */}
      <div className="border-b border-white/10 bg-[#12100d] px-4 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4af6a]">
        Priority Suite Reservation • Zero Cancellation Fee Up To 4 Hours Prior
      </div>

      {/* Header Navigation */}
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-wider text-stone-300 transition hover:border-[#d4af6a] hover:text-[#ead09c]"
        >
          <ArrowLeft size={14} />
          <span>Back to Services</span>
        </button>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8 md:py-14">
        {isConfirmed ? (
          /* ================= CONFIRMATION VIEW ================= */
          <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#d4af6a]/40 bg-[#141210] p-8 text-center shadow-2xl shadow-[#d4af6a]/10 sm:p-12">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af6a]/40 bg-[#d4af6a]/15 text-[#d4af6a]">
              <CheckCircle2 size={34} />
            </div>

            <span className="inline-block rounded-full border border-[#d4af6a]/30 bg-[#1c1812] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#e0bf7e]">
              Booking ID: {bookingRef}
            </span>

            <h1 className="mt-4 font-serif text-3xl text-white sm:text-5xl">
              Your Sanctuary Awaits
              {guestName ? `, ${guestName.split(" ")[0]}` : ""}
            </h1>

            <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-stone-400 sm:text-sm">
              We have reserved your private session and sent confirmation
              details to <strong className="text-stone-200">{guestPhone}</strong>.
            </p>

            {/* Summary Receipt Box */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0e0c0a] p-6 text-left">
              <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                <img
                  src={activeService.image}
                  alt={activeService.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-16 w-16 rounded-xl object-cover"
                />
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d4af6a]">
                    {activeService.category} • {activeService.gender}
                  </span>
                  <h2 className="font-serif text-xl text-white">
                    {activeService.name}
                  </h2>
                  <p className="text-xs text-stone-400">
                    {activeTier.name} • {activeService.duration}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between text-stone-400">
                  <span>Date &amp; Time</span>
                  <span className="font-medium text-white">
                    {formattedDate} at {bookingTime}
                  </span>
                </div>
                {selectedAddons.length > 0 && (
                  <div className="flex justify-between text-stone-400">
                    <span>Enhancements</span>
                    <span className="text-right font-medium text-stone-200">
                      {ADDONS.filter((a) => selectedAddons.includes(a.id))
                        .map((a) => a.name)
                        .join(", ")}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-white/10 pt-3 text-base font-semibold">
                  <span className="text-stone-200">Total Payable at Studio</span>
                  <span className="text-[#e0bf7e]">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setIsConfirmed(false)}
                className="rounded-full border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-stone-300 transition hover:border-[#d4af6a] hover:text-white"
              >
                Edit Appointment
              </button>
              <button
                type="button"
                onClick={() => navigate("/services")}
                className="rounded-full bg-linear-to-r from-[#e0bf7e] to-[#b89049] px-8 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:brightness-110"
              >
                Back to Services
              </button>
            </div>
          </div>
        ) : (
          /* ================= BOOKING FORM & SUMMARY ================= */
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* LEFT COLUMN: Booking Form */}
            <div className="lg:col-span-7">
              <div className="mb-8">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#d4af6a]/30 bg-[#171410] px-4 py-1.5 text-[#e2c285]">
                  <Crown size={14} className="text-[#d4af6a]" />
                  <span className="text-[10px] font-medium uppercase tracking-[0.25em]">
                    Bespoke Appointment
                  </span>
                </div>
                <h1 className="font-serif text-3xl text-white sm:text-5xl">
                  Reserve Your <span className="italic text-[#d4af6a]">Ritual</span>
                </h1>
                <p className="mt-2 text-xs text-stone-400 sm:text-sm">
                  Customize your stylist tier, preferred time slot, and luxury
                  enhancements.
                </p>
              </div>

              <form onSubmit={handleConfirmBooking} className="space-y-7">
                {/* Step 1: Service Selector */}
                <div className="rounded-2xl border border-white/10 bg-[#141210] p-6">
                  <label
                    htmlFor="service-select"
                    className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af6a]"
                  >
                    1. Selected Treatment
                  </label>
                  <div className="relative">
                    <select
                      id="service-select"
                      value={activeService.id}
                      onChange={(e) => setSelectedServiceId(Number(e.target.value))}
                      className="w-full appearance-none rounded-xl border border-white/15 bg-[#0e0c0a] py-3.5 pl-4 pr-10 text-sm font-medium text-white transition focus:border-[#d4af6a] focus:outline-none"
                    >
                      {ALL_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.name} ({srv.category} • {srv.gender}) — ₹
                          {srv.price.toLocaleString("en-IN")}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#d4af6a]"
                    />
                  </div>
                </div>

                {/* Step 2: Stylist Tier */}
                <div className="rounded-2xl border border-white/10 bg-[#141210] p-6">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af6a]">
                    2. Choose Stylist Tier
                  </span>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {STYLIST_TIERS.map((tier) => {
                      const active = stylistTier === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setStylistTier(tier.id)}
                          className={`rounded-xl border p-4 text-left transition-all ${
                            active
                              ? "border-[#d4af6a] bg-[#d4af6a]/15 shadow-lg shadow-[#d4af6a]/10"
                              : "border-white/10 bg-[#0e0c0a] hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-white">
                              {tier.name}
                            </span>
                            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#e0bf7e]">
                              {tier.extra === 0 ? "Included" : `+₹${tier.extra}`}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-stone-400">
                            {tier.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Date & Time */}
                <div className="rounded-2xl border border-white/10 bg-[#141210] p-6">
                  <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af6a]">
                    3. Date &amp; Time Slot
                  </span>

                  <div className="mb-5">
                    <label
                      htmlFor="date-picker"
                      className="mb-2 flex items-center gap-1.5 text-xs text-stone-300"
                    >
                      <Calendar size={14} className="text-[#d4af6a]" />
                      <span>Select Date</span>
                    </label>
                    <input
                      id="date-picker"
                      type="date"
                      required
                      min={minDate}
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white focus:border-[#d4af6a] focus:outline-none sm:w-64"
                    />
                  </div>

                  <div>
                    <span className="mb-2.5 flex items-center gap-1.5 text-xs text-stone-300">
                      <Clock size={14} className="text-[#d4af6a]" />
                      <span>Available Slots</span>
                    </span>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {TIME_SLOTS.map((slot) => {
                        const active = bookingTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setBookingTime(slot)}
                            className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
                              active
                                ? "border-[#d4af6a] bg-[#d4af6a] text-black"
                                : "border-white/10 bg-[#0e0c0a] text-stone-300 hover:border-[#d4af6a]/50 hover:text-white"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Step 4: Optional Enhancements */}
                <div className="rounded-2xl border border-white/10 bg-[#141210] p-6">
                  <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af6a]">
                    4. Ritual Enhancements (Optional)
                  </span>
                  <div className="space-y-2.5">
                    {ADDONS.map((addon) => {
                      const checked = selectedAddons.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.id)}
                          className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                            checked
                              ? "border-[#d4af6a] bg-[#d4af6a]/15"
                              : "border-white/10 bg-[#0e0c0a] hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded border text-[10px] ${
                                checked
                                  ? "border-[#d4af6a] bg-[#d4af6a] text-black"
                                  : "border-stone-500"
                              }`}
                            >
                              {checked && "✓"}
                            </span>
                            <span className="text-xs font-medium text-white sm:text-sm">
                              {addon.name}
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-[#e0bf7e]">
                            +₹{addon.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 5: Guest Details */}
                <div className="rounded-2xl border border-white/10 bg-[#141210] p-6">
                  <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af6a]">
                    5. Guest Information
                  </span>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guest-name"
                        className="mb-1.5 flex items-center gap-1.5 text-xs text-stone-300"
                      >
                        <User size={13} className="text-[#d4af6a]" />
                        <span>Full Name *</span>
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guest-phone"
                        className="mb-1.5 flex items-center gap-1.5 text-xs text-stone-300"
                      >
                        <Phone size={13} className="text-[#d4af6a]" />
                        <span>Mobile Number *</span>
                      </label>
                      <input
                        id="guest-phone"
                        type="tel"
                        required
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="guest-email"
                      className="mb-1.5 flex items-center gap-1.5 text-xs text-stone-300"
                    >
                      <Mail size={13} className="text-[#d4af6a]" />
                      <span>Email Address (Optional)</span>
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                    />
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="special-notes"
                      className="mb-1.5 flex items-center gap-1.5 text-xs text-stone-300"
                    >
                      <FileText size={13} className="text-[#d4af6a]" />
                      <span>Preferences or Allergies (Optional)</span>
                    </label>
                    <textarea
                      id="special-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any hair, skin, or fragrance preferences..."
                      className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#e0bf7e] to-[#b89049] py-4 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-xl shadow-[#d4af6a]/20 transition hover:brightness-110"
                >
                  <Sparkles size={16} />
                  <span>
                    Confirm Appointment • ₹{totalAmount.toLocaleString("en-IN")}
                  </span>
                </button>
              </form>
            </div>

            {/* RIGHT COLUMN: Sticky Booking Summary Card */}
            <aside className="lg:col-span-5">
              <div className="sticky top-6 overflow-hidden rounded-3xl border border-white/10 bg-[#141210]">
                <div className="relative aspect-4/3 w-full bg-[#1e1b17]">
                  <img
                    src={activeService.image}
                    alt={activeService.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#141210] via-black/25 to-transparent" />

                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#ead09c] backdrop-blur-md">
                      {activeService.gender}
                    </span>
                    <div className="flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-xs text-amber-300 backdrop-blur-sm">
                      <Star
                        size={12}
                        className="fill-amber-300 text-amber-300"
                      />
                      <span>{activeService.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d4af6a]">
                    {activeService.category}
                  </span>
                  <h2 className="mt-1 font-serif text-2xl text-white">
                    {activeService.name}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-stone-400">
                    {activeService.description}
                  </p>

                  {activeService.highlights && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeService.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-stone-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Price Breakdown */}
                  <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs">
                    <div className="flex justify-between text-stone-400">
                      <span>Duration</span>
                      <span className="font-medium text-white">
                        {activeService.duration}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>Appointment</span>
                      <span className="font-medium text-white">
                        {formattedDate} • {bookingTime}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>Base Ritual Fee</span>
                      <span className="font-medium text-white">
                        ₹{activeService.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>{activeTier.name}</span>
                      <span className="font-medium text-white">
                        {activeTier.extra === 0
                          ? "₹0"
                          : `+₹${activeTier.extra.toLocaleString("en-IN")}`}
                      </span>
                    </div>
                    {addonsTotal > 0 && (
                      <div className="flex justify-between text-stone-400">
                        <span>Selected Enhancements</span>
                        <span className="font-medium text-white">
                          +₹{addonsTotal.toLocaleString("en-IN")}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <div>
                        <span className="block text-sm font-semibold text-white">
                          Total Estimate
                        </span>
                        <span className="text-[10px] text-stone-500">
                          Payable after your session
                        </span>
                      </div>
                      <span className="flex items-center text-2xl font-bold text-[#e0bf7e]">
                        <IndianRupee size={19} />
                        {totalAmount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {/* Trust Badges */}
                  <div className="mt-6 grid grid-cols-2 gap-2 border-t border-white/10 pt-4 text-[11px] text-stone-400">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck size={14} className="text-[#d4af6a]" />
                      <span>Pay at Salon</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Award size={14} className="text-[#d4af6a]" />
                      <span>100% Hygiene Assured</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
};

export default Booking;