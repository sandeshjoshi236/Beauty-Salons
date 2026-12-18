import React, {useState} from 'react';
import {ABOUT_IMAGE} from '../data/salonData';

const ATELIER_PILLARS = [
  {metric: '14 Years', label: 'Establishing Mayfair hair couture since 2012'},
  {metric: '06 Suites', label: 'Private travertine wash & scalp sanctuaries'},
  {metric: '100% Botanical', label: 'Ammonia-free micro-pigments & cold-pressed oils'},
  {metric: '1 : 1 Focus', label: 'Unhurried consultations with zero double-booking'},
];

export const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-28 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Portrait Vignette */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full aspect-[3/4] lg:aspect-auto lg:h-full min-h-[420px] overflow-hidden bg-[#EAE3D5] group">
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE}
                  alt="Maison Lumière carved marble basin, brushed brass fixtures, and botanical hair elixirs"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center text-[#5A5247]">
                  <span className="font-serif text-lg">Botanical Apothecary &amp; Sanctuary</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Editorial Story */}
          <div className="lg:col-span-7 flex flex-col justify-center py-2 lg:py-6">
            <p className="text-xs tracking-[0.18em] text-[#8D6E37] mb-3">
              The Atelier <span aria-hidden="true">·</span> Paris to Mayfair
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141210] leading-[1.15]">
              A Quiet Rebellion Against Rushed Luxury.
            </h2>

            <div className="mt-7 space-y-5 text-[15px] sm:text-base text-[#4A433B] leading-[1.75] max-w-2xl">
              <p>
                Founded by Camille Laurent and Julian Vance, Maison Lumière was conceived as a calm counterweight to high-volume beauty floors. Behind our limestone townhouse façade on Mount Street, natural daylight, acoustic stillness, and bespoke botanical formulations converge.
              </p>
              <p>
                Every appointment opens with a tactile diagnostic of hair elasticity, bone structure, and skin undertone. Rather than applying standardized formulas, our colorists blend fresh micro-pigments and our architects sculpt hair dry—ensuring effortless movement months after you leave the chair.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#141210]/12 grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-serif text-lg text-[#141210] mb-1.5">
                  Botanical Pigment Alchemy
                </h3>
                <p className="text-sm text-[#5A5247] leading-relaxed">
                  Zero-ammonia, PPD-conscious color glazes enriched with Japanese camellia and organic argan lipids.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg text-[#141210] mb-1.5">
                  Private Suite Hospitality
                </h3>
                <p className="text-sm text-[#5A5247] leading-relaxed">
                  Complimentary organic ceremonial matcha, white peony tea, and secluded suites available upon request.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Signature Strip */}
        <div className="mt-16 pt-10 border-t border-[#141210]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ATELIER_PILLARS.map((pillar) => (
            <div key={pillar.metric} className="space-y-1.5">
              <p className="font-serif text-2xl sm:text-3xl text-[#141210] tabular-nums">
                {pillar.metric}
              </p>
              <p className="text-xs sm:text-sm text-[#5A5247] leading-relaxed">
                {pillar.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
