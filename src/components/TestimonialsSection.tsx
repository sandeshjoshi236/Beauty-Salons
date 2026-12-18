import React from 'react';
import {TESTIMONIALS} from '../data/salonData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#141210]/12">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#8D6E37] mb-3">
              Client Voices <span aria-hidden="true">·</span> Mayfair Patrons
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141210] leading-[1.15]">
              Reflections from the Chair
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A433B] max-w-md leading-relaxed">
            Long-term trust built on measured transformations, botanical hair health, and discreet hospitality.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-8 lg:gap-10">
          {TESTIMONIALS.map((item, idx) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between bg-[#FFFDF9] border border-[#141210]/10 p-7 sm:p-8 transition-all duration-300 hover:border-[#C8A96E]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#8D6E37] mb-5">
                  <span className="tabular-nums">0{idx + 1}</span>
                  <span>{item.service}</span>
                </div>
                <p className="font-serif text-lg sm:text-[1.2rem] text-[#141210] leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-8 pt-5 border-t border-[#141210]/10">
                <p className="text-sm font-medium text-[#141210]">{item.clientName}</p>
                <p className="mt-0.5 text-xs text-[#6B6155]">{item.clientDetail}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
