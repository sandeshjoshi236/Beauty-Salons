import React, {useState} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import {Mail, MapPin, MessageCircle, Navigation, Phone} from 'lucide-react';
import {SALON_CONTACT} from '../data/salonData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

const SalonMapInner: React.FC = () => {
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full bg-[#181613] text-[#FAF7F2] flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-7 h-7 text-[#DEC38E] mb-3" />
        <p className="font-serif text-xl">{SALON_CONTACT.brand}</p>
        <p className="mt-1 text-sm text-[#D3CBC0]">
          {SALON_CONTACT.addressLine1}, {SALON_CONTACT.addressLine2}
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${SALON_CONTACT.coordinates.lat},${SALON_CONTACT.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8A96E] text-[#11100E] text-xs font-medium tracking-wider hover:bg-[#DEC38E] transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Open in Google Maps</span>
        </a>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={SALON_CONTACT.coordinates}
      defaultZoom={16}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{width: '100%', height: '100%'}}
    >
      <AdvancedMarker
        ref={markerRef}
        position={SALON_CONTACT.coordinates}
        title={SALON_CONTACT.brand}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#141210" borderColor="#C8A96E" glyphColor="#DEC38E" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#141210] font-sans">
            <p className="font-serif text-base font-semibold">{SALON_CONTACT.brand}</p>
            <p className="text-xs text-[#4A433B] mt-0.5">{SALON_CONTACT.addressLine1}</p>
            <p className="text-xs text-[#6B6155]">{SALON_CONTACT.addressLine2}</p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${SALON_CONTACT.coordinates.lat},${SALON_CONTACT.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs font-medium text-[#8D6E37] underline"
            >
              Get Directions
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export const ContactMapSection: React.FC = () => {
  const hasApiKey = Boolean(MAPS_API_KEY && MAPS_API_KEY.trim().length > 0);

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#F2ECE1] border-t border-[#141210]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#8D6E37] mb-3">
                Visit the Flagship <span aria-hidden="true">·</span> Mayfair
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141210] leading-[1.15]">
                Find Us on Mount Street
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4A433B] leading-relaxed">
                Steps from Grosvenor Square and Bond Street Underground. Chauffeur drop-off and discreet rear entrance available upon prior request.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#141210]/12 pt-6 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#8D6E37] mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-[#141210]">{SALON_CONTACT.addressLine1}</p>
                  <p className="text-[#5A5247]">{SALON_CONTACT.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <Phone className="w-4 h-4 text-[#8D6E37] shrink-0" />
                <a
                  href={`tel:${SALON_CONTACT.phoneDisplay.replace(/\s+/g, '')}`}
                  className="text-[#141210] hover:text-[#8D6E37] transition-colors tabular-nums"
                >
                  {SALON_CONTACT.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <Mail className="w-4 h-4 text-[#8D6E37] shrink-0" />
                <a
                  href={`mailto:${SALON_CONTACT.email}`}
                  className="text-[#141210] hover:text-[#8D6E37] transition-colors"
                >
                  {SALON_CONTACT.email}
                </a>
              </div>
            </div>

            {/* Hours Table */}
            <div className="border-t border-[#141210]/12 pt-6">
              <p className="text-xs tracking-[0.16em] text-[#8D6E37] mb-3">
                Atelier Hours
              </p>
              <dl className="space-y-2 text-sm">
                {SALON_CONTACT.hours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between gap-4 text-[#4A433B]"
                  >
                    <dt>{row.days}</dt>
                    <dd className="tabular-nums font-medium text-[#141210]">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${SALON_CONTACT.coordinates.lat},${SALON_CONTACT.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#141210] text-[#FAF7F2] text-xs font-medium tracking-wider hover:bg-[#2A2520] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#DEC38E]" />
                <span>Directions</span>
              </a>
              <a
                href={`https://wa.me/${SALON_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Maison Lumière Concierge, I am visiting Mount Street and would like assistance.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 border border-[#141210]/25 text-[#141210] text-xs font-medium tracking-wider hover:border-[#C8A96E] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#8D6E37]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Maps Container with explicit height (CF2) */}
          <div className="lg:col-span-7">
            <div className="w-full h-[400px] sm:h-[460px] lg:h-full min-h-[420px] border border-[#141210]/15 bg-[#181613] overflow-hidden shadow-[0_14px_40px_rgba(20,18,16,0.06)]">
              {hasApiKey ? (
                <APIProvider
                  apiKey={MAPS_API_KEY!}
                  libraries={['marker']}
                  language="en"
                  region="GB"
                >
                  <SalonMapInner />
                </APIProvider>
              ) : (
                <div className="w-full h-full bg-[#181613] text-[#FAF7F2] flex flex-col items-center justify-center p-8 text-center">
                  <MapPin className="w-7 h-7 text-[#DEC38E] mb-3" />
                  <p className="font-serif text-xl">{SALON_CONTACT.brand}</p>
                  <p className="mt-1 text-sm text-[#D3CBC0]">
                    {SALON_CONTACT.addressLine1}, {SALON_CONTACT.addressLine2}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${SALON_CONTACT.coordinates.lat},${SALON_CONTACT.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8A96E] text-[#11100E] text-xs font-medium tracking-wider hover:bg-[#DEC38E] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>View on Google Maps</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
