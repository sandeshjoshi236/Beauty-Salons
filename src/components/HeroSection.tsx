import React, {useState} from 'react';
import {ArrowDownRight} from 'lucide-react';
import {HERO_IMAGE, SALON_CONTACT} from '../data/salonData';

interface HeroSectionProps {
  onReserveClick: () => void;
  onExploreServices: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onReserveClick,
  onExploreServices,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] lg:min-h-[92vh] flex items-end bg-[#11100E] text-[#FAF7F2] overflow-hidden"
    >
      {/* Background Editorial Photography with fallback */}
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={HERO_IMAGE}
            alt="Maison Lumière Mayfair flagship salon interior with travertine arches and champagne gold mirrors"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center animate-hero-zoom"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1B1814] via-[#11100E] to-[#262018]" />
        )}
        {/* Measured scrim for WCAG AA contrast across image */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/90 via-[#0E0D0C]/45 to-[#0E0D0C]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E0D0C]/75 via-[#0E0D0C]/25 to-transparent"
        />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 animate-editorial-fade">
            <p className="text-xs sm:text-sm tracking-[0.18em] text-[#DEC38E] mb-4 font-normal">
              Mayfair Flagship <span aria-hidden="true">·</span> Haute Coiffure &amp; Botanical Aesthetics
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4.25rem] font-normal leading-[1.08] tracking-tight text-[#FAF7F2] max-w-2xl">
              Sculpted Light, Timeless Beauty.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#E6DFD3] leading-relaxed max-w-xl font-light">
              An intimate architectural sanctuary on Mount Street dedicated to bespoke hair architecture, candlelit botanical color alchemy, and restorative scalp rituals.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={onReserveClick}
                className="min-h-[46px] px-7 py-3 bg-[#C8A96E] text-[#11100E] text-xs sm:text-sm font-medium tracking-wider hover:bg-[#DEC38E] active:translate-y-px transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F2] cursor-pointer"
              >
                Reserve an Appointment
              </button>
              <button
                type="button"
                onClick={onExploreServices}
                className="group min-h-[46px] inline-flex items-center gap-2 px-2 py-3 text-xs sm:text-sm font-medium tracking-wider text-[#FAF7F2] hover:text-[#DEC38E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E] cursor-pointer"
              >
                <span>Explore Ritual Menu</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 lg:text-right border-t lg:border-t-0 lg:border-l border-[#FAF7F2]/20 pt-5 lg:pt-0 lg:pl-8 text-xs sm:text-sm text-[#DDD5C7] space-y-1.5">
            <p className="text-[#DEC38E] font-medium tracking-wide">
              {SALON_CONTACT.addressLine1}
            </p>
            <p>{SALON_CONTACT.addressLine2}</p>
            <p className="tabular-nums text-[#FAF7F2]/80">
              Tue – Sat · 09:30 – 20:00
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
