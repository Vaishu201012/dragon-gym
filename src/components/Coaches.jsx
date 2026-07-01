import React from 'react';
import john from '../assets/john.png';
import vaishu1 from '../assets/vaishu1.png';
import vaishu8 from '../assets/vaishu8.png';
import vaishu3 from '../assets/vaishu3.png';
import vaishu4 from '../assets/vaishu4.png';
import vaishu5 from '../assets/vaishu5.png';
import vaishu6 from '../assets/vaishu6.png';
import vaishu7 from '../assets/vaishu7.png';
import vaishu9 from '../assets/vaishu9.png';



const Coaches = ({ onSelectTrainer }) => {
  const trainers = [
    {
      name: 'John Snow',
      specialty: 'Body Building Coach',
      image:john,
      age: 29,
      experience: '5 Years',
      phone: '+1 98216549210',
      email: 'john@beast.com',
      bio: 'John Snow is a highly decorated bodybuilding specialist with over 5 years of training clients for elite athletic performance. He is certified by global bodies like NASM and ISSA, specializing in mass hypertrophy and conditioning.',
      skills: [
        { name: 'Body Building', value: 92 },
        { name: 'Cardio', value: 74 },
        { name: 'Weight Training', value: 83 },
      ],
      instagramImages: [
        vaishu1,
        vaishu8,
        vaishu3,
        vaishu4,
        vaishu5,
        vaishu6,
        vaishu7,
        vaishu9,
      ],
    },
    {
      name: 'Jessica Vance',
      specialty: 'Cardio & HIIT Coach',
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop&h=600',
      age: 27,
      experience: '4 Years',
      phone: '+1 (555) 019-2834',
      email: 'jessica@beast.com',
      bio: 'Jessica Vance specializes in high-intensity cardiovascular training and aerobic conditioning. She focuses on building core strength and explosive stamina, helping clients break fat-loss plateaus.',
      skills: [
        { name: 'Cardio', value: 95 },
        { name: 'HIIT', value: 88 },
        { name: 'Core Training', value: 90 },
      ],
      instagramImages: [
        'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop',
      ],
    },
    {
      name: 'Marcus Chen',
      specialty: 'Corrective Therapy Coach',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=600&auto=format&fit=crop&h=600',
      age: 34,
      experience: '8 Years',
      phone: '+1 (555) 022-9182',
      email: 'marcus@beast.com',
      bio: 'Marcus Chen is a certified corrective therapist specializing in joint alignment, posture recovery, and rehabilitation. He works with athletes recovering from sports injuries to rebuild their strength safely.',
      skills: [
        { name: 'Joint Mobility', value: 90 },
        { name: 'Strength Recovery', value: 94 },
        { name: 'Rehab Coaching', value: 85 },
      ],
      instagramImages: [
        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
      ],
    },
    {
      name: 'Elena Rostova',
      specialty: 'Yoga & Pilates Trainer',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop&h=600',
      age: 26,
      experience: '3 Years',
      phone: '+1 (555) 043-1829',
      email: 'elena@beast.com',
      bio: 'Elena Rostova combines elements of Vinyasa Yoga and classical Pilates to help clients build core strength, lean muscle, and mindfulness. Her sessions focus on building joint stability and physical harmony.',
      skills: [
        { name: 'Yoga Flow', value: 96 },
        { name: 'Pilates', value: 89 },
        { name: 'Breathing Control', value: 92 },
      ],
      instagramImages: [
        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop',
      ],
    },
  ];

  return (
    <section id="coaches" className="py-24 bg-[#0a0a0a] text-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header - Matching "Coaches.png" style */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-[#e63946] font-bold uppercase tracking-[0.3em] text-4xl mb-3">
            COACHES
          </h2>
          <span className="text-md sm:text-md uppercase tracking-tight mb-4">
           OUR TRAINING FORCE
          </span>
          <p className="text-white/50 max-w-2xl text-base">
            Work out alongside certified, passionate fitness experts who are fully dedicated to coaching you safely and effectively.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((tr, idx) => (
            <div
              key={idx}
              className="relative group rounded-2xl overflow-hidden border border-white/5 bg-[#141414] shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Photo Area - Dark tone like Coaches.png */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#1a1a1a]">
                <img
                  src={tr.image}
                  alt={tr.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale-[20%]"
                />

                {/* Dark Overlay like Coaches.png */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* View Profile Action Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => onSelectTrainer && onSelectTrainer(tr)}
                    className="bg-[#e63946] hover:bg-white hover:text-[#e63946] text-white py-3 px-5 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer shadow-lg"
                  >
                    View Biography
                  </button>
                </div>

                {/* Social Links */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                  <a
                    href="#"
                    className="p-2 bg-[#e63946] hover:bg-white text-white hover:text-[#e63946] rounded-full transition-all w-8 h-8 flex items-center justify-center"
                    aria-label="Facebook"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="p-2 bg-[#e63946] hover:bg-white text-white hover:text-[#e63946] rounded-full transition-all w-8 h-8 flex items-center justify-center"
                    aria-label="Twitter"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="p-2 bg-[#e63946] hover:bg-white text-white hover:text-[#e63946] rounded-full transition-all w-8 h-8 flex items-center justify-center"
                    aria-label="Instagram"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="p-2 bg-[#e63946] hover:bg-white text-white hover:text-[#e63946] rounded-full transition-all w-8 h-8 flex items-center justify-center"
                    aria-label="LinkedIn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Trainer Details */}
              <div className="p-6 text-center border-t border-white/5 bg-[#141414]">
                <h3 className="text-xl font-bold uppercase tracking-wide text-white group-hover:text-[#e63946] transition-colors duration-200">
                  {tr.name}
                </h3>
                <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mt-1">
                  {tr.specialty}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Coaches;
