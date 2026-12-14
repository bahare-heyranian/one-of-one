
import header from "../../assets/image/header.jpeg";
import logo from "../../assets/image/logo.png";

export const Header = () => {
  return (
    <header className="w-full overflow-hidden">

      {/* Brand Header */}
      <div className="relative flex h-[70px] items-center justify-between overflow-hidden px-3 sm:px-5 ">

        {/* Wooden Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#171713]/20 via-transparent to-[#171713]/30" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,164,119,0.18),transparent_65%)]" />

        {/* Left - Slogan */}
        <div
          dir="rtl"
          className="relative z-10 flex flex-1 flex-col items-start min-w-0"
        >
          <span className="mb-1 text-[6px] tracking-[2px] text-[#C4A477] opacity-90">
            A TASTY MEMORY
          </span>

          <p className="whitespace-nowrap text-[10px] font-bold text-[#F1E7D5] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            یه توقف کوتاه،
          </p>

          <p className="whitespace-nowrap text-[10px] font-bold text-[#D4B78A] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            یه خاطره خوشمزه
          </p>

          <div className="mt-1 h-[1px] w-10 bg-gradient-to-l from-[#C4A477] to-transparent" />
        </div>

        {/* Center - Logo */}
        <div className="relative z-10 flex shrink-0 items-center justify-center px-2">

          {/* Logo Glow */}
          <div className="absolute h-12 w-20 rounded-full bg-[#C4A477]/10 blur-xl" />

          <div className="relative h-14 w-[90px] transition-transform duration-500 hover:scale-105">
            <img
              src={logo}
              alt="LOOK Food Truck"
              className="h-full w-full object-contain drop-shadow-[0_0_7px_rgba(196,164,119,0.35)]"
            />
          </div>

        </div>

        {/* Right - Welcome */}
        <div className="relative z-10 flex flex-1 flex-col items-end min-w-0">

          <span className="text-[12px] font-black tracking-[2px] text-[#FFF5E5] drop-shadow-[0_0_7px_rgba(196,164,119,0.35)]">
            WELCOME
          </span>

          <span className="mt-1 whitespace-nowrap text-[7px] tracking-[1.5px] text-[#D4B78A]">
            TO LOOK TRUCK
          </span>

          <span className="mt-1 text-[7px] tracking-widest text-[#B5A184]">
            ✦ GOOD FOOD ✦
          </span>

          <div className="mt-1 h-[1px] w-10 bg-gradient-to-l from-transparent to-[#C4A477]" />
        </div>

        {/* Bottom Light */}
        <div className="absolute bottom-0 left-[8%] h-[1px] w-[84%] bg-gradient-to-r from-transparent via-[#D4B78A]/80 to-transparent shadow-[0_0_6px_rgba(196,164,119,0.6)]" />

      </div>

      {/* Hero Image */}
      <div className="relative h-56 w-full overflow-hidden">

        <img
          src={header}
          alt="LOOK Food Truck"
          className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[#171713]/10 via-transparent to-[#141713]/50" />

        {/* Image Bottom Glow */}
        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#C4A477]/50 to-transparent" />

      </div>

    </header>
  );
};
