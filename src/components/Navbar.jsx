import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import beastLogo from "../assets/beastlogo.svg";

/* Map display label → section id */
const navLinks = [
  { label: "ABOUT US",   id: "about"    },
  { label: "FACILITIES", id: "facility" },
  { label: "BMI",        id: "bmi"      },
  { label: "SCHEDULE",   id: "schedule" },
  { label: "REVIEWS",    id: "review"   },
  { label: "COACHES",    id: "coaches"  },
  { label: "BLOG",       id: "blog"     },
  { label: "GALLERY",    id: "gallery"  },
];

const Navbar = () => {
  const [isOpen,      setIsOpen]      = useState(false);
  const [active,      setActive]      = useState("");
  const [scrolled,    setScrolled]    = useState(false); // true once past hero

  /* ── Detect scroll past hero ── */
  useEffect(() => {
    const onScroll = () => {
      // Hero is 100vh; switch bg after 80 % of that
      setScrolled(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Smooth scroll helper ── */
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleClick = (item) => {
    setActive(item.label);
    setIsOpen(false);
    scrollTo(item.id);
  };

  /* ── Nav background logic ──
     • Over hero  → fully transparent
     • Past hero  → solid black  */
  const navBg = scrolled
    ? "bg-black"
    : "bg-transparent";

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${navBg}`}>

        {/* ═══════════════════════════
            DESKTOP NAV
        ═══════════════════════════ */}
        <div className="hidden lg:flex h-16 w-full max-w-7xl mx-auto px-4 lg:px-0 items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTo("home"); setActive(""); }}
            className="w-[180px] flex items-center"
          >
            <img src={beastLogo} alt="Beast Logo" className="h-10 w-auto object-contain" />
          </a>

          {/* Links */}
          <div className="flex items-center">
            {navLinks.map((item) => (
              <button
                key={item.label}
                onClick={() => handleClick(item)}
                className={`
                  px-4 uppercase font-['Oswald'] text-[15px] font-normal
                  leading-none transition-colors duration-300 cursor-pointer
                  ${active === item.label ? "text-[#ff2a1f]" : "text-white hover:text-[#ff2a1f]"}
                `}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* JOIN NOW */}
          <button
            onClick={() => { scrollTo("join"); setActive(""); }}
            className="
              h-11 w-[145px] bg-[#ff2a1f] flex items-center justify-center
              text-white uppercase font-['Oswald'] text-[15px] font-medium
              hover:bg-red-700 transition-colors duration-300 cursor-pointer
            "
          >
            JOIN NOW
          </button>
        </div>

        {/* ═══════════════════════════
            MOBILE TOP BAR
        ═══════════════════════════ */}
        <div className="lg:hidden h-16 flex items-center justify-between px-4">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); scrollTo("home"); setIsOpen(false); }}
          >
            <img src={beastLogo} alt="Beast Logo" className="h-8 sm:h-9 w-auto object-contain" />
          </a>

          <button
            onClick={() => setIsOpen(true)}
            className="text-white p-1"
            aria-label="Open Menu"
          >
            <Menu size={28} />
          </button>
        </div>

      </nav>

      {/* ═══════════════════════════
          MOBILE DRAWER
      ═══════════════════════════ */}
      {/* Backdrop */}
      <div
        onClick={() => setIsOpen(false)}
        className={`
          fixed inset-0 bg-black/70 backdrop-blur-sm z-50 lg:hidden
          transition-opacity duration-300
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      />

      {/* Drawer panel */}
      <div
        className={`
          fixed top-0 right-0 h-screen w-[300px] max-w-[85vw]
          bg-black z-[60] flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Drawer header */}
        <div className="flex justify-between items-center p-5 border-b border-white/10 shrink-0">
          <img src={beastLogo} alt="Beast Logo" className="h-8 w-auto" />
          <button
            onClick={() => setIsOpen(false)}
            className="text-white"
            aria-label="Close Menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Drawer links */}
        <div className="flex flex-col flex-1 overflow-y-auto pt-2">
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={() => handleClick(item)}
              className={`
                text-left px-6 py-4 uppercase font-['Oswald'] text-[16px]
                border-b border-white/10 transition-colors duration-200 cursor-pointer
                ${active === item.label ? "text-[#ff2a1f]" : "text-white hover:text-[#ff2a1f]"}
              `}
            >
              {item.label}
            </button>
          ))}

          {/* JOIN NOW */}
          <button
            onClick={() => { scrollTo("join"); setIsOpen(false); setActive(""); }}
            className="
              mx-6 mt-8 mb-6 bg-[#ff2a1f] hover:bg-red-700
              text-center py-4 text-white uppercase font-['Oswald'] text-[15px]
              transition-colors duration-300 cursor-pointer
            "
          >
            JOIN NOW
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;