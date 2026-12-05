import React from "react";
import { Link } from "react-router-dom";
import { Scissors, Sparkles, ArrowUpRight } from "lucide-react";

const SalonCategories = () => {
  const categories = [
    {
      title: "Men's Services",
      tag: "For Him",
      description: "Precision Haircut • Beard Sculpting • Hair Spa & Grooming",
      path: "/men",
      image:
        "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400",
      icon: Scissors,
    },
    {
      title: "Women's Services",
      tag: "For Her",
      description: "Signature Hair Styling • Luxury Facial • Bridal Makeup & Care",
      path: "/women",
      image:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400",
      icon: Sparkles,
    },
  ];

  return (
    <section
      aria-label="Salon Categories"
      className="relative z-20 mx-auto -mt-10 max-w-screen-2xl px-5 md:px-10"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:gap-7">
        {categories.map((category) => {
          const IconComponent = category.icon;

          return (
            <Link
              key={category.path}
              to={category.path}
              className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#C9A96E]/30 bg-[#14120F]/95 p-4 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-all duration-500 hover:-translate-y-1 hover:border-[#E8CC99]/70 hover:bg-[#1B1813] hover:shadow-[0_24px_60px_rgba(201,169,110,0.16)] sm:gap-6 sm:p-5"
            >
              {/* Subtle Top Gold Hairline Glow */}
              <span
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-[#E8CC99]/50 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />

              {/* Thumbnail Image */}
              <div className="relative h-22 w-22 shrink-0 overflow-hidden rounded-xl border border-[#C9A96E]/30 sm:h-26 sm:w-26">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />
              </div>

              {/* Text Content */}
              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C9A96E]">
                    <IconComponent size={12} className="text-[#E8CC99]" />
                    {category.tag}
                  </span>
                </div>

                <h2 className="font-serif text-xl font-semibold tracking-wide text-white transition-colors duration-300 group-hover:text-[#F3DCAB] sm:text-2xl">
                  {category.title}
                </h2>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/65 sm:text-sm">
                  {category.description}
                </p>
              </div>

              {/* Circular Action Arrow */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A96E]/35 bg-[#1C1812] text-[#E8CC99] transition-all duration-300 group-hover:border-[#E8CC99] group-hover:bg-linear-to-r group-hover:from-[#C5A265] group-hover:to-[#E8CC99] group-hover:text-[#0E0D0B] sm:h-11 sm:w-11">
                <ArrowUpRight
                  size={18}
                  strokeWidth={2.2}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default SalonCategories;