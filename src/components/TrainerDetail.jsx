import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const TrainerDetail = ({ trainer, onBack }) => {
  // Scroll to top when trainer changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [trainer]);

  if (!trainer) return null;

  return (
    <main className="bg-brand-black text-white pt-24 min-h-screen">
      
      {/* Sticky Back Header */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between border-b border-white/5">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-white hover:text-brand-red font-bold uppercase text-xs tracking-wider transition-colors duration-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Trainers</span>
        </button>
        <span className="text-white/40 text-xs font-semibold uppercase tracking-widest hidden sm:inline">
          Team Profile / {trainer.name}
        </span>
      </div>

      {/* Trainer Profile Hero Section */}
      <section className="relative py-16 overflow-hidden">
        {/* Background Overlay setting with dumbbells */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-102 opacity-15"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/90 to-brand-black/40" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Muscular Coach Photo with Red Frame */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-xl overflow-hidden border-4 border-brand-red shadow-2xl">
              <img
                src={trainer.image}
                alt={trainer.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent" />
            </div>
          </div>

          {/* Right Side: Details */}
          <div className="lg:col-span-7 flex flex-col items-start text-left gap-6">
            <div>
              <h1 className="text-5xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
                {trainer.name}
              </h1>
              <p className="text-brand-red text-lg font-bold uppercase tracking-wider mt-2">
                {trainer.specialty}
              </p>
            </div>

            {/* Profile Statistics Block */}
            <div className="flex flex-col gap-3 border-y border-white/10 py-6 w-full max-w-md">
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/50 uppercase font-bold tracking-wider">Age:</span>
                <span className="text-white font-bold">{trainer.age}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/50 uppercase font-bold tracking-wider">Experience:</span>
                <span className="text-white font-bold">{trainer.experience}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/50 uppercase font-bold tracking-wider">Phone:</span>
                <span className="text-white font-bold hover:text-brand-red transition-colors">
                  {trainer.phone}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-white/50 uppercase font-bold tracking-wider">Email:</span>
                <span className="text-white font-bold hover:text-brand-red transition-colors">
                  {trainer.email}
                </span>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="flex gap-4">
              <a
                href="#"
                className="p-3 bg-brand-dark hover:bg-brand-red border border-white/10 hover:border-brand-red text-white rounded-full transition-all duration-300 flex items-center justify-center w-11 h-11"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <a
                href="#"
                className="p-3 bg-brand-dark hover:bg-brand-red border border-white/10 hover:border-brand-red text-white rounded-full transition-all duration-300 flex items-center justify-center w-11 h-11"
                aria-label="Twitter"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="#"
                className="p-3 bg-brand-dark hover:bg-brand-red border border-white/10 hover:border-brand-red text-white rounded-full transition-all duration-300 flex items-center justify-center w-11 h-11"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a
                href="#"
                className="p-3 bg-brand-dark hover:bg-brand-red border border-white/10 hover:border-brand-red text-white rounded-full transition-all duration-300 flex items-center justify-center w-11 h-11"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Banner (Logo Row) */}
      <section className="bg-white py-12 flex justify-center items-center relative z-10 border-y border-white/10 shadow-md">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap justify-center items-center gap-12 sm:gap-20">
          
          {/* IFPASA Gold Badge */}
          <div className="flex items-center gap-2 border-2 border-yellow-600 rounded-full px-5 py-2 shadow group cursor-pointer hover:border-yellow-500 hover:scale-105 transition-all">
            <span className="text-yellow-600 font-extrabold tracking-widest text-lg group-hover:text-yellow-500 uppercase font-oswald">
              IFPASA
            </span>
          </div>

          {/* NASM Master Trainer */}
          <div className="flex flex-col items-center border border-sky-800 rounded px-6 py-2.5 bg-sky-950 text-white cursor-pointer hover:scale-105 transition-all">
            <span className="text-[10px] tracking-widest uppercase font-bold text-sky-400">NASM</span>
            <span className="text-xs tracking-wider uppercase font-black font-oswald text-white">MASTER TRAINER</span>
          </div>

          {/* ISSA Red Badge */}
          <div className="flex items-center gap-2 border border-red-700 bg-red-700 hover:bg-red-600 rounded px-5 py-2 cursor-pointer hover:scale-105 transition-all">
            <span className="text-white font-extrabold tracking-widest text-lg uppercase font-oswald italic">
              ISSA
            </span>
          </div>

        </div>
      </section>

      {/* Biography Introduction */}
      <section className="py-20 bg-white text-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-brand-red font-semibold uppercase tracking-widest md:text-4xl mb-2 block">
            Introduction
          </span>
          <h2 className=" uppercase tracking-wide mb-6">
            Read Biography Of A Coach
          </h2>
          <p className="text-lg leading-relaxed mb-6 font-light">
            {trainer.bio}
          </p>
          <div className="w-12 h-[2px] bg-brand-red mx-auto mt-8" />
        </div>
      </section>

      {/* Skills & Metrics */}
      <section className="py-20 bg-brand-black text-white relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Skillset description */}
          <div className="text-left">
            <span className="text-brand-red font-semibold uppercase tracking-widest text-xs mb-2 block">
              Skills
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide mb-6">
              Skillset of Our Coach
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-6">
              Our coaches undergo continuous education and assessment tests to maintain top-tier conditioning and training methodologies.
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              They combine anatomical insight, macro nutrition programming, and targeted load management to construct bulletproof training logs.
            </p>
          </div>

          {/* Progress Bars */}
          <div className="flex flex-col gap-6 text-left">
            {trainer.skills.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold uppercase tracking-wider text-white">
                    {skill.name}
                  </span>
                  <span className="text-sm font-extrabold text-brand-red">
                    {skill.value}%
                  </span>
                </div>
                <div className="w-full bg-brand-dark rounded-full h-3 overflow-hidden border border-white/5">
                  <div
                    className="bg-brand-red h-full rounded-full transition-all duration-1000"
                    style={{ width: `${skill.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Instagram Feed Grid */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-brand-red font-semibold uppercase tracking-widest text-xs mb-2 block">
            Instagram
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide mb-12">
            Follow {trainer.name} On Instagram
          </h2>

          {/* 8-Image Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
            {trainer.instagramImages.map((img, index) => (
              <div
                key={index}
                className="relative group aspect-square rounded-xl overflow-hidden border border-white/5 shadow-md bg-brand-black cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Workout ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Red/Dark overlay on hover with IG icon */}
                <div className="absolute inset-0 bg-brand-red/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Follow Button */}
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-brand-red hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs px-8 py-4 rounded-lg shadow-lg hover:shadow-red-500/20 transition-all duration-300"
          >
            <span>Follow Profile</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

    </main>
  );
};

export default TrainerDetail;
