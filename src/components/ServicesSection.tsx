import React, {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  SalonService,
  ServiceCategory,
} from '../data/salonData';

interface ServicesSectionProps {
  onSelectService: (service: SalonService) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({onSelectService}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All Rituals');

  const filteredServices =
    activeCategory === 'All Rituals'
      ? SALON_SERVICES
      : SALON_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="py-20 sm:py-28 bg-[#F2ECE1] border-y border-[#141210]/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#141210]/12">
          <div>
            <p className="text-xs tracking-[0.18em] text-[#8D6E37] mb-3">
              Curated Menu <span aria-hidden="true">·</span> Transparent Tariffs
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141210] leading-[1.15]">
              Bespoke Services &amp; Rituals
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4A433B] max-w-md leading-relaxed">
            Every ritual includes a personalized diagnostic consultation, botanical wash ceremony, and signature finishing polish.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] px-4 py-2 text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-all duration-200 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E] cursor-pointer ${
                  isActive
                    ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                    : 'bg-transparent text-[#4A433B] border-[#141210]/15 hover:border-[#141210]/40 hover:text-[#141210]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial 2-Column Service Ledger */}
        <div className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-2">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group py-6 border-b border-[#141210]/12 flex flex-col justify-between transition-colors duration-200 hover:border-[#C8A96E]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl sm:text-[1.35rem] text-[#141210] leading-snug">
                    <span className="text-xs font-sans tracking-widest text-[#8D6E37] mr-3 tabular-nums">
                      {service.number}.
                    </span>
                    {service.name}
                  </h3>
                  <span className="font-serif text-xl text-[#141210] tabular-nums shrink-0">
                    {service.price}
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2 text-xs text-[#6B6155] tabular-nums">
                  <span>{service.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{service.duration}</span>
                </div>

                <p className="mt-3 text-sm text-[#4A433B] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-4 pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-medium tracking-wider text-[#141210] hover:text-[#8D6E37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E] cursor-pointer"
                >
                  <span>Reserve This Ritual</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
