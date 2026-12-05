
import React from "react";

const Logo = () => {
  return (
    <div className="flex items-center gap-3">

      {/* Logo Emblem */}
      <div className="flex size-14 shrink-0 items-center justify-center rounded-full border border-[#C9A96E]">
        <span className="font-serif text-3xl font-medium italic text-[#C9A96E]">
          L
        </span>
      </div>

      {/* Brand Name */}
      <div className="flex flex-col">
        <h1 className="font-serif text-3xl font-semibold leading-none tracking-[4px] text-[#C9A96E]">
          LUXE
        </h1>

        <div className="my-1 flex items-center gap-2">
          <span className="h-px w-5 bg-[#C9A96E]" />
          <p className="text-[10px] tracking-[5px] text-white">
            STUDIO
          </p>
          <span className="h-px w-5 bg-[#C9A96E]" />
        </div>

        <p className="text-[8px] tracking-[2px] text-[#C9A96E]">
          LUXURY SALON
        </p>
      </div>

    </div>
  );
};

export default Logo;
