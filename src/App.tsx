import {useCallback, useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {BookingSection} from './components/BookingSection';
import {ContactMapSection} from './components/ContactMapSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {InstagramSection} from './components/InstagramSection';
import {Navbar} from './components/Navbar';
import {ServicesSection} from './components/ServicesSection';
import {StylistsSection} from './components/StylistsSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {TransformationSection} from './components/TransformationSection';
import {SALON_SERVICES, SalonService} from './data/salonData';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SALON_SERVICES[0].id);
  const [selectedStylistName, setSelectedStylistName] = useState<string>(
    'Any Available Master Stylist'
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  }, []);

  const handleSelectService = useCallback(
    (service: SalonService) => {
      setSelectedServiceId(service.id);
      scrollToSection('book');
    },
    [scrollToSection]
  );

  const handleSelectServiceById = useCallback(
    (serviceId: string) => {
      setSelectedServiceId(serviceId);
      scrollToSection('book');
    },
    [scrollToSection]
  );

  const handleSelectStylist = useCallback(
    (stylistName: string) => {
      setSelectedStylistName(stylistName);
      scrollToSection('book');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#141210]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onReserveClick={() => scrollToSection('book')} />

      <main className="flex-1">
        <HeroSection
          onReserveClick={() => scrollToSection('book')}
          onExploreServices={() => scrollToSection('services')}
        />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <StylistsSection onSelectStylist={handleSelectStylist} />
        <TransformationSection onBookTransformation={handleSelectServiceById} />
        <TestimonialsSection />
        <BookingSection
          selectedServiceId={selectedServiceId}
          selectedStylistName={selectedStylistName}
          onChangeServiceId={setSelectedServiceId}
          onChangeStylistName={setSelectedStylistName}
        />
        <InstagramSection onSelectLinkedService={handleSelectServiceById} />
        <ContactMapSection />
      </main>

      <Footer />
    </div>
  );
}
