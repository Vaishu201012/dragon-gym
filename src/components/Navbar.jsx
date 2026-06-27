import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import beastLogo from '../assets/beastlogo.svg';

const Navbar = ({ onHomeRedirect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const navLinks = [
    { name: 'ABOUT US', href: '#about' },
    { name: 'FACILITY', href: '#facility' },
    { name: 'BMI', href: '#bmi' },
    { name: 'SCHEDULE', href: '#schedule' },
    {name:'REVIEW' , href:'#review'},
    { name: 'COACHES', href: '#coaches' },
    { name: 'BLOG', href: '#blog' },
    { name: 'GALLERY', href: '#gallery' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);

        if (section) {
          const sectionTop = section.offsetTop - 150;
          const sectionHeight = section.offsetHeight;

          if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
          ) {
            setActiveSection(link.href.replace('#', ''));
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);

    // Run once on load
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    if (onHomeRedirect) onHomeRedirect();
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-black/90 backdrop-blur-md border-b border-white/10 shadow-lg py-3'
          : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="flex items-center gap-2 group transition-transform duration-300 hover:scale-105"
        >
          <img
            src={beastLogo}
            className="h-10 w-auto"
            alt="Beast Gym Logo"
          />
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className={`font-medium tracking-wide uppercase text-sm transition-all duration-300 no-underline ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-red-700'
                    : 'text-white/80 hover:text-red-600'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <a
            href="#join"
            onClick={handleLinkClick}
            className="bg-brand-red hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs px-6 py-3 rounded shadow-md hover:shadow-[0_0_20px_rgba(255,36,36,0.4)] active:scale-95 transition-all duration-300"
          >
            Join Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white hover:text-orange-500 transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="w-7 h-7" />
          ) : (
            <Menu className="w-7 h-7" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-full max-w-sm bg-black border-l border-white/10 p-8 flex flex-col justify-between z-40 transition-transform duration-300 lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-8 mt-16">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <img
              src={beastLogo}
              className="h-9 w-auto"
              alt="Beast Gym Logo"
            />

            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-orange-500"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className={`font-semibold uppercase tracking-widest text-lg transition-all duration-300 ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-red-700'
                    : 'text-white/80 hover:text-orange-500'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <a
            href="#join"
            onClick={handleLinkClick}
            className="w-full block text-center bg-brand-red hover:bg-red-700 text-white font-bold uppercase tracking-wider py-4 rounded shadow-md hover:shadow-[0_0_20px_rgba(255,36,36,0.4)] transition-all duration-300"
          >
            Join Now
          </a>
        </div>
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
        />
      )}
    </nav>
  );
};

export default Navbar;