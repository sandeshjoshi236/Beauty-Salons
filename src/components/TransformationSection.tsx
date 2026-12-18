import React, {useRef, useState} from 'react';
import {MoveHorizontal} from 'lucide-react';
import {
  AFTER_IMAGE,
  BEFORE_IMAGE,
  TRANSFORMATION_CASES,
} from '../data/salonData';

interface TransformationSectionProps {
  onBookTransformation: (serviceId: string) => void;
}

export const TransformationSection: React.FC<TransformationSectionProps> = ({
  onBookTransformation,
}) => {
  const [sliderPosition, setSliderPosition] = useState(52);
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const activeCase = TRANSFORMATION_CASES[activeCaseIndex];

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.min(96, Math.max(4, Math.round(pct))));
  };

  return (
    <section
      id="transformations"
      className="py-20 sm:py-28 bg-[#11100E] text-[#FAF7F2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#FAF7F2]/12">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#DEC38E] mb-3">
              Before &amp; After <span aria-hidden="true">·</span> Atelier Studies
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAF7F2] leading-[1.15]">
              Measured Transformations
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#D3CBC0] max-w-md leading-relaxed">
            Drag the champagne divider to inspect unretouched cuticle restoration, dimensional color balance, and architectural movement.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Interactive Before / After Slider */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                isDraggingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (isDraggingRef.current) {
                  updateFromClientX(e.clientX);
                }
              }}
              onPointerUp={(e) => {
                isDraggingRef.current = false;
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
              }}
              className="relative w-full aspect-[4/3] overflow-hidden bg-[#1D1A16] select-none touch-none cursor-ew-resize border border-[#C8A96E]/25"
            >
              {/* After Image (Full Base Layer) */}
              {!afterError ? (
                <img
                  src={AFTER_IMAGE}
                  alt="After Maison Lumière champagne honey balayage and silk gloss transformation"
                  referrerPolicy="no-referrer"
                  onError={() => setAfterError(true)}
                  className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-[#231F1A] text-[#DEC38E] font-serif">
                  After Ritual
                </div>
              )}

              {/* Before Image (Clipped Overlay Layer) */}
              <div
                style={{clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`}}
                className="absolute inset-0"
              >
                {!beforeError ? (
                  <img
                    src={BEFORE_IMAGE}
                    alt="Before salon treatment showing dry unstyled lengths and faded tone"
                    referrerPolicy="no-referrer"
                    onError={() => setBeforeError(true)}
                    className="w-full h-full object-cover object-top pointer-events-none"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#181512] text-[#D3CBC0] font-serif">
                    Before Consultation
                  </div>
                )}
              </div>

              {/* Subtle Labels */}
              <span className="pointer-events-none absolute top-4 left-4 px-2.5 py-1 bg-[#11100E]/80 text-[#FAF7F2] text-[11px] tracking-widest uppercase border border-[#FAF7F2]/15">
                Before
              </span>
              <span className="pointer-events-none absolute top-4 right-4 px-2.5 py-1 bg-[#11100E]/80 text-[#DEC38E] text-[11px] tracking-widest uppercase border border-[#C8A96E]/35">
                After
              </span>

              {/* Champagne Gold Divider Handle */}
              <div
                aria-hidden="true"
                style={{left: `${sliderPosition}%`}}
                className="pointer-events-none absolute inset-y-0 -translate-x-1/2 flex flex-col items-center justify-center"
              >
                <div className="w-px h-full bg-[#C8A96E]" />
                <div className="absolute w-10 h-10 rounded-full bg-[#11100E] border border-[#C8A96E] text-[#DEC38E] flex items-center justify-center shadow-lg">
                  <MoveHorizontal className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Accessible Keyboard Range & Preset Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSliderPosition(92)}
                  className="min-h-[36px] px-3 py-1.5 text-xs border border-[#FAF7F2]/20 text-[#DDD5C7] hover:border-[#C8A96E] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Inspect Before
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPosition(50)}
                  className="min-h-[36px] px-3 py-1.5 text-xs border border-[#FAF7F2]/20 text-[#DDD5C7] hover:border-[#C8A96E] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  50 / 50 Split
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPosition(8)}
                  className="min-h-[36px] px-3 py-1.5 text-xs border border-[#FAF7F2]/20 text-[#DDD5C7] hover:border-[#C8A96E] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  Inspect After
                </button>
              </div>

              <label className="flex items-center gap-3 text-xs text-[#D3CBC0]">
                <span>Reveal</span>
                <input
                  type="range"
                  min={4}
                  max={96}
                  value={sliderPosition}
                  aria-label="Before and after comparison slider"
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="w-28 sm:w-36 accent-[#C8A96E] cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Curated Transformation Case Studies */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#181613] border border-[#FAF7F2]/12 p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2 border-b border-[#FAF7F2]/12 pb-4 overflow-x-auto">
                {TRANSFORMATION_CASES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveCaseIndex(idx)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      idx === activeCaseIndex
                        ? 'bg-[#C8A96E] text-[#11100E] font-medium'
                        : 'text-[#C8C0B4] hover:text-[#FAF7F2]'
                    }`}
                  >
                    Case {item.index}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-xs text-[#DEC38E] tabular-nums">
                  {activeCase.stylist} <span aria-hidden="true">·</span> {activeCase.duration}
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#FAF7F2] leading-snug">
                  {activeCase.title}
                </h3>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="pb-4 border-b border-[#FAF7F2]/10">
                    <dt className="text-xs tracking-wider text-[#DEC38E] mb-1">
                      Initial Assessment
                    </dt>
                    <dd className="text-[#D9D2C7] leading-relaxed">
                      {activeCase.assessment}
                    </dd>
                  </div>
                  <div className="pb-4 border-b border-[#FAF7F2]/10">
                    <dt className="text-xs tracking-wider text-[#DEC38E] mb-1">
                      Atelier Protocol
                    </dt>
                    <dd className="text-[#D9D2C7] leading-relaxed">
                      {activeCase.ritual}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs tracking-wider text-[#DEC38E] mb-1">
                      Measured Outcome
                    </dt>
                    <dd className="text-[#FAF7F2] leading-relaxed">
                      {activeCase.outcome}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#FAF7F2]/12">
              <button
                type="button"
                onClick={() => onBookTransformation('champagne-balayage')}
                className="w-full min-h-[44px] px-6 py-3 bg-[#C8A96E] text-[#11100E] text-xs font-medium tracking-wider hover:bg-[#DEC38E] transition-colors cursor-pointer"
              >
                Book This Transformation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
