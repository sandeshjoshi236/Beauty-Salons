import React, {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {MASTER_STYLISTS, SENIOR_ARTISANS} from '../data/salonData';

interface StylistsSectionProps {
  onSelectStylist: (stylistName: string) => void;
}

export const StylistsSection: React.FC<StylistsSectionProps> = ({onSelectStylist}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="artisans" className="py-20 sm:py-28 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#141210]/12">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#8D6E37] mb-3">
              Master Artisans <span aria-hidden="true">·</span> Creative Leadership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141210] leading-[1.15]">
              The Hands Behind the Atelier
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A433B] max-w-md leading-relaxed">
            Seasoned editorial directors and color alchemists united by quiet discipline and architectural craft.
          </p>
        </div>

        {/* Founding Directors Editorial Grid */}
        <div className="mt-12 grid lg:grid-cols-2 gap-10 lg:gap-14">
          {MASTER_STYLISTS.map((stylist) => (
            <article
              key={stylist.id}
              className="group grid sm:grid-cols-12 gap-6 items-stretch bg-[#FFFDF9] border border-[#141210]/10 p-5 sm:p-6 transition-all duration-300 hover:border-[#C8A96E] hover:shadow-[0_14px_40px_rgba(20,18,16,0.06)]"
            >
              <div className="sm:col-span-5 aspect-[3/4] overflow-hidden bg-[#EAE3D5]">
                {!failedImages[stylist.id] ? (
                  <img
                    src={stylist.image}
                    alt={`${stylist.name}, ${stylist.role}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({...prev, [stylist.id]: true}))
                    }
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 text-center font-serif text-xl text-[#4A433B]">
                    {stylist.name}
                  </div>
                )}
              </div>

              <div className="sm:col-span-7 flex flex-col justify-between py-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8D6E37]">
                    <span>{stylist.experience}</span>
                    <span aria-hidden="true">·</span>
                    <span>{stylist.cities}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#141210]">
                    {stylist.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-wider text-[#5A5247]">
                    {stylist.role}
                  </p>
                  <p className="mt-4 text-sm text-[#4A433B] leading-relaxed">
                    {stylist.bio}
                  </p>
                  <p className="mt-4 text-xs text-[#6B6155] leading-relaxed">
                    <span className="font-medium text-[#141210]">Focus: </span>
                    {stylist.specialties.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#141210]/10">
                  <button
                    type="button"
                    onClick={() => onSelectStylist(stylist.name)}
                    className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-[#141210] text-[#FAF7F2] text-xs font-medium tracking-wider hover:bg-[#2B2620] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E] cursor-pointer"
                  >
                    <span>Request {stylist.name.split(' ')[0]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#DEC38E]" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Senior Atelier Roster */}
        <div className="mt-14 pt-10 border-t border-[#141210]/12">
          <p className="text-xs tracking-[0.18em] text-[#8D6E37] mb-6">
            Senior Atelier Specialists
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SENIOR_ARTISANS.map((artisan) => (
              <div
                key={artisan.id}
                className="flex flex-col justify-between pb-5 border-b border-[#141210]/10"
              >
                <div>
                  <h4 className="font-serif text-xl text-[#141210]">{artisan.name}</h4>
                  <p className="mt-1 text-xs font-medium text-[#8D6E37]">{artisan.role}</p>
                  <p className="mt-2.5 text-sm text-[#4A433B] leading-relaxed">
                    {artisan.specialty}
                  </p>
                  <p className="mt-2 text-xs text-[#6B6155]">{artisan.tenure}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectStylist(artisan.name)}
                  className="mt-4 self-start text-xs font-medium tracking-wider text-[#141210] hover:text-[#8D6E37] transition-colors underline underline-offset-4 decoration-[#C8A96E] cursor-pointer"
                >
                  Select Artisan
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
