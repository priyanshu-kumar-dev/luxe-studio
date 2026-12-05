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
} from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80";

const STUDIO_LOUNGE_IMAGE =
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80";

const INQUIRY_TOPICS = [
  "General Inquiry",
  "Bridal & Event Package",
  "Group / VIP Suite Booking",
  "Feedback or Support",
];

const Contact = () => {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName("");
    setPhone("");
    setEmail("");
    setTopic(INQUIRY_TOPICS[0]);
    setMessage("");
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#0b0a09] font-sans text-[#f5f2eb] antialiased selection:bg-[#d4af6a] selection:text-black">
      {/* Top Announcement Bar */}
      <div className="border-b border-white/10 bg-[#12100d] px-4 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-[#d4af6a]">
        Concierge Desk Active Daily • 10:00 AM – 8:30 PM IST
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-20 md:py-24">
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
          className="pointer-events-none absolute -right-28 top-10 h-72 w-72 rounded-full bg-[#d4af6a]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4af6a]/35 bg-[#171410] px-5 py-2 text-[#e2c285]">
            <Crown size={15} className="text-[#d4af6a]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
              Concierge &amp; Inquiries
            </span>
          </div>

          <h1 className="font-serif text-4xl font-normal leading-tight text-white sm:text-6xl">
            Get in Touch With{" "}
            <span className="italic text-[#d4af6a]">Our Studio</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-7 text-stone-400 md:text-base">
            Have a question about bridal packages, group appointments, or
            custom hair and skin rituals? Send a note or book directly online.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#141210] p-6 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af6a]/40 bg-[#d4af6a]/15 text-[#d4af6a]">
                    <CheckCircle2 size={32} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d4af6a]">
                    Message Received
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-white">
                    Thank You{fullName ? `, ${fullName.split(" ")[0]}` : ""}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-stone-400 sm:text-sm">
                    Our studio concierge has received your{" "}
                    <strong className="text-stone-200">{topic}</strong> note and
                    will reach out on{" "}
                    <strong className="text-[#e0bf7e]">{phone}</strong> shortly.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-full border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-stone-300 transition hover:border-[#d4af6a] hover:text-white"
                    >
                      Send Another Note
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
                  <div className="mb-7 flex items-center gap-2.5">
                    <MessageSquare size={18} className="text-[#d4af6a]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4af6a]">
                      Send an Inquiry
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs text-stone-300"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-xs text-stone-300"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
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
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs text-stone-300"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="mb-1.5 block text-xs text-stone-300"
                        >
                          Topic
                        </label>
                        <select
                          id="contact-topic"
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
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs text-stone-300"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about the service, preferred date, or event details..."
                        className="w-full rounded-xl border border-white/15 bg-[#0e0c0a] px-4 py-3 text-sm text-white placeholder-stone-500 focus:border-[#d4af6a] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#e0bf7e] to-[#b89049] py-4 text-xs font-bold uppercase tracking-[0.2em] text-black shadow-xl shadow-[#d4af6a]/20 transition hover:brightness-110"
                    >
                      <Send size={15} />
                      <span>Send Message</span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Studio Details & Lounge Card */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#141210]">
              <div className="relative aspect-16/10 w-full bg-[#1e1b17]">
                <img
                  src={STUDIO_LOUNGE_IMAGE}
                  alt="Luxe salon relaxation and consultation lounge"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#141210] via-black/25 to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-full border border-white/15 bg-black/75 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#e0bf7e]">
                  Flagship Atelier
                </span>
              </div>

              <div className="space-y-5 p-6">
                <h2 className="font-serif text-2xl text-white">
                  Studio Information
                </h2>

                <div className="space-y-4 text-xs text-stone-300">
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-[#d4af6a]"
                    />
                    <div>
                      <p className="font-semibold text-white">Location</p>
                      <p className="mt-0.5 text-stone-400">
                        42 Heritage Boulevard, Civil Lines, Jaipur, Rajasthan
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      size={16}
                      className="mt-0.5 shrink-0 text-[#d4af6a]"
                    />
                    <div>
                      <p className="font-semibold text-white">Phone &amp; WhatsApp</p>
                      <p className="mt-0.5 text-[#e0bf7e]">+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      size={16}
                      className="mt-0.5 shrink-0 text-[#d4af6a]"
                    />
                    <div>
                      <p className="font-semibold text-white">Email</p>
                      <p className="mt-0.5 text-stone-400">
                        concierge@luxeatelier.in
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      size={16}
                      className="mt-0.5 shrink-0 text-[#d4af6a]"
                    />
                    <div>
                      <p className="font-semibold text-white">Opening Hours</p>
                      <p className="mt-0.5 text-stone-400">
                        Monday – Sunday: 10:00 AM – 8:30 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => navigate("/booking")}
                    className="flex-1 rounded-full bg-[#d4af6a] px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#e5c585]"
                  >
                    Book Now
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/services")}
                    className="flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-center text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#d4af6a] hover:text-[#ead09c]"
                  >
                    View Menu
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