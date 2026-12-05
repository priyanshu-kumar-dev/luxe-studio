import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Crown,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ArrowUpRight,
  MessageSquare,
  Copy,
  Check,
  Navigation,
} from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80";

const STUDIO_LOUNGE_IMAGE =
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80";

const INQUIRY_TOPICS = [
  "General Inquiry",
  "Haircut, Beard & Grooming",
  "Skin, Facial & Spa",
  "Event / Group / Fest Booking",
];

const SALON_INFO = {
  address: "LUXE Studio, Student Activity Block, Near Central Campus Gate",
  landmark: "Ground Floor, East Wing • Easy walk from Campus & Hostels",
  phone: "+91 98765 43210",
  whatsappDigits: "919876543210",
  email: "concierge@luxestudio.in",
  hours: "Monday – Sunday: 10:00 AM – 8:30 PM",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Civil+Lines+Jaipur+Rajasthan",
};

const Contact = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [inquiryId, setInquiryId] = useState("");
  const [copiedKey, setCopiedKey] = useState("");

  const handleCopy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const refCode = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;

    const record = {
      inquiryId: refCode,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const saved = JSON.parse(localStorage.getItem("luxe_inquiries") || "[]");
      localStorage.setItem("luxe_inquiries", JSON.stringify([record, ...saved]));
    } catch {
      // Ignore storage errors
    }

    setInquiryId(refCode);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setTopic(INQUIRY_TOPICS[0]);
    setMessage("");
    setInquiryId("");
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#0b0a09] font-sans text-[#f5f2eb] antialiased selection:bg-[#d4af6a] selection:text-black">
      {/* Top Bar */}
      <div className="border-b border-white/10 bg-[#12100d] px-4 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4af6a]">
        LUXE Studio • Open Daily 10:00 AM – 8:30 PM
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-16 md:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(212, 175, 106, 0.16), transparent 65%)",
          }}
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d4af6a]/35 bg-[#171410] px-5 py-2 text-[#e2c285]">
            <Crown size={15} className="text-[#d4af6a]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
              Contact &amp; Directions
            </span>
          </div>

          <h1 className="font-serif text-4xl font-normal leading-tight text-white sm:text-6xl">
            Contact <span className="italic text-[#d4af6a]">LUXE Studio</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-7 text-stone-400 md:text-base">
            Send an inquiry, check salon details and opening hours, or open
            Google Maps to reach us easily.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 md:py-18">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 1. CONTACT FORM */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#141210] p-6 sm:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af6a]/40 bg-[#d4af6a]/15 text-[#d4af6a]">
                    <CheckCircle2 size={32} />
                  </div>

                  <span className="inline-block rounded-full border border-[#d4af6a]/30 bg-[#1c1812] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e0bf7e]">
                    Inquiry ID: {inquiryId}
                  </span>

                  <h2 className="mt-4 font-serif text-3xl text-white">
                    Message Sent{name ? `, ${name.split(" ")[0]}` : ""}
                  </h2>

                  <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-stone-400 sm:text-sm">
                    Your <strong className="text-stone-200">{topic}</strong>{" "}
                    message has been recorded. We will contact you on{" "}
                    <strong className="text-[#e0bf7e]">{phone}</strong>.
                  </p>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-[#0e0c0a] p-4 text-left text-xs text-stone-300">
                    <div className="flex justify-between py-1">
                      <span className="text-stone-500">Name</span>
                      <span className="text-white">{name}</span>
                    </div>
                    <div className="flex justify-between border-t border-white/5 py-1">
                      <span className="text-stone-500">Phone</span>
                      <span className="text-white">{phone}</span>
                    </div>
                    {email && (
                      <div className="flex justify-between border-t border-white/5 py-1">
                        <span className="text-stone-500">Email</span>
                        <span className="text-white">{email}</span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-white/5 py-1">
                      <span className="text-stone-500">Topic</span>
                      <span className="text-[#e0bf7e]">{topic}</span>
                    </div>
                    <p className="mt-2 border-t border-white/5 pt-2 text-stone-400">
                      {message}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-stone-300 transition hover:border-[#d4af6a] hover:text-white"
                    >
                      New Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/booking")}
                      className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-[#e0bf7e] to-[#b89049] px-7 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:brightness-110"
                    >
                      <span>Book Appointment</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-6 flex items-center gap-2.5">
                    <MessageSquare size={18} className="text-[#d4af6a]" />
                    <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af6a]">
                      1. Contact Form
                    </h2>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="c-name"
                          className="mb-1.5 block text-xs text-stone-300"
                        >
                          Full Name *
                        </label>
                        <input
                          id="c-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="c-phone"
                          className="mb-1.5 block text-xs text-stone-300"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="c-email"
                          className="mb-1.5 block text-xs text-stone-300"
                        >
                          Email Address *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="c-topic"
                          className="mb-1.5 block text-xs text-stone-300"
                        >
                          Inquiry Topic *
                        </label>
                        <select
                          id="c-topic"
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white focus:border-[#d4af6a] focus:outline-none"
                        >
                          {INQUIRY_TOPICS.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="c-message"
                        className="mb-1.5 block text-xs text-stone-300"
                      >
                        Message *
                      </label>
                      <textarea
                        id="c-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your question or request..."
                        className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#e0bf7e] to-[#b89049] py-4 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-xl shadow-[#d4af6a]/20 transition hover:brightness-110"
                    >
                      <Send size={15} />
                      <span>Submit Inquiry</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* 2. SALON INFORMATION & 3. LOCATION */}
          <aside className="space-y-6 lg:col-span-5">
            {/* Salon Information Card */}
            <div className="rounded-3xl border border-white/10 bg-[#141210] p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af6a]">
                2. Salon Information
              </h2>
              <p className="mt-1 font-serif text-2xl text-white">
                LUXE Studio Details
              </p>

              <div className="mt-5 space-y-4 text-xs text-stone-300">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-[#d4af6a]"
                    />
                    <div>
                      <p className="font-semibold text-white">Address</p>
                      <p className="mt-0.5 text-stone-400">
                        {SALON_INFO.address}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("address", SALON_INFO.address)}
                    aria-label="Copy address"
                    className="shrink-0 rounded-lg border border-white/10 bg-white/5 p-2 text-stone-400 transition hover:border-[#d4af6a] hover:text-[#e0bf7e]"
                  >
                    {copiedKey === "address" ? (
                      <Check size={13} className="text-[#d4af6a]" />
                    ) : (
                      <Copy size={13} />
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Phone
                      size={16}
                      className="mt-0.5 shrink-0 text-[#d4af6a]"
                    />
                    <div>
                      <p className="font-semibold text-white">Phone</p>
                      <p className="mt-0.5 text-[#e0bf7e]">{SALON_INFO.phone}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("phone", SALON_INFO.phone)}
                    aria-label="Copy phone number"
                    className="shrink-0 rounded-lg border border-white/10 bg-white/5 p-2 text-stone-400 transition hover:border-[#d4af6a] hover:text-[#e0bf7e]"
                  >
                    {copiedKey === "phone" ? (
                      <Check size={13} className="text-[#d4af6a]" />
                    ) : (
                      <Copy size={13} />
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3">
                  <Mail size={16} className="mt-0.5 shrink-0 text-[#d4af6a]" />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <p className="mt-0.5 text-stone-400">{SALON_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock size={16} className="mt-0.5 shrink-0 text-[#d4af6a]" />
                  <div>
                    <p className="font-semibold text-white">Opening Hours</p>
                    <p className="mt-0.5 text-stone-400">{SALON_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Location + Google Maps Card */}
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#141210]">
              <div className="relative aspect-16/10 w-full bg-[#1e1b17]">
                <img
                  src={STUDIO_LOUNGE_IMAGE}
                  alt="LUXE Studio location and lounge"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#141210] via-black/25 to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-full border border-white/15 bg-black/75 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#e0bf7e]">
                  3. Location &amp; Map
                </span>
              </div>

              <div className="space-y-4 p-6">
                <div>
                  <h2 className="font-serif text-2xl text-white">
                    Find Us Easily
                  </h2>
                  <p className="mt-1 text-xs leading-6 text-stone-400">
                    {SALON_INFO.landmark}
                  </p>
                </div>

                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d4af6a] px-5 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#e5c585]"
                >
                  <Navigation size={14} />
                  <span>Open in Google Maps</span>
                  <ArrowUpRight size={14} />
                </a>

                <div className="flex gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => navigate("/booking")}
                    className="flex-1 rounded-full border border-[#d4af6a]/40 bg-[#d4af6a]/10 px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-[#e0bf7e] transition hover:bg-[#d4af6a] hover:text-black"
                  >
                    Book Slot
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/services")}
                    className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#d4af6a] hover:text-[#ead09c]"
                  >
                    Services
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Contact;