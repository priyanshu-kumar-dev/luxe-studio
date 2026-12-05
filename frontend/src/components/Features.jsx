import React from "react";
import { CalendarDays, ShieldCheck, Star, Headset } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: CalendarDays,
      title: "Easy Booking",
      description: "In Just a Few Clicks",
    },
    {
      icon: ShieldCheck,
      title: "Trusted & Safe",
      description: "Your Data, Our Priority",
    },
    {
      icon: Star,
      title: "Expert Stylists",
      description: "Top Professionals",
    },
    {
      icon: Headset,
      title: "24/7 Support",
      description: "We're Here to Help",
    },
  ];

  return (
    <section
      aria-label="Key Features"
      className="border-t border-[#C9A96E]/20 bg-[#0C0A07] px-5 py-12 md:px-10 md:py-14"
    >
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="group flex items-center gap-4 rounded-2xl border border-[#C9A96E]/15 bg-[#12100D]/80 p-4 transition-all duration-300 hover:border-[#C9A96E]/45 hover:bg-[#171410]"
            >
              {/* Gold Framed Icon Box */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C9A96E]/30 bg-[#191510] text-[#E8CC99] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#E8CC99]/70 group-hover:shadow-[0_0_18px_rgba(201,169,110,0.2)]">
                <Icon size={22} strokeWidth={1.85} />
              </div>

              {/* Feature Text */}
              <div className="min-w-0">
                <h3 className="font-serif text-base font-semibold tracking-wide text-white transition-colors duration-300 group-hover:text-[#F3DCAB]">
                  {feature.title}
                </h3>

                <p className="mt-0.5 text-xs tracking-wide text-white/60 transition-colors duration-300 group-hover:text-white/75">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;