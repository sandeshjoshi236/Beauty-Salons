import React, {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {SALON_CONTACT} from '../data/salonData';

interface NavbarProps {
  onReserveClick: () => void;
}

const NAV_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Artisans', href: '#artisans'},
  {label: 'Gallery', href: '#transformations'},
  {label: 'Contact', href: '#contact'},
];

export const Navbar: React.FC<NavbarProps> = ({onReserveClick}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#141210]/10 shadow-[0_4px_24px_rgba(20,18,16,0.04)]'
          : 'bg-[#FAF7F2]/90 backdrop-blur-sm border-b border-[#141210]/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#hero');
          }}
          className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#141210] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E] rounded-sm"
        >
          {SALON_CONTACT.brand}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] font-medium tracking-wide text-[#3D3730]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#141210] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C8A96E] after:transition-all after:duration-300 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onReserveClick();
            }}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 bg-[#141210] text-[#FAF7F2] text-xs font-medium tracking-wider hover:bg-[#2A2520] active:translate-y-px transition-all duration-200 whitespace-nowrap shrink-0 border border-[#C8A96E]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E] cursor-pointer"
          >
            Reserve Visit
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#141210] hover:text-[#8D6E37] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96E] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-t border-[#141210]/10 px-6 py-6 shadow-lg animate-editorial-fade">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#141210]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="py-3.5 text-base font-serif text-[#141210] hover:text-[#8D6E37] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReserveClick();
              }}
              className="w-full min-h-[44px] px-6 py-3 bg-[#141210] text-[#FAF7F2] text-xs font-medium tracking-widest uppercase border border-[#C8A96E]/50 hover:bg-[#26221E] transition-colors cursor-pointer"
            >
              Reserve Visit
            </button>
            <a
              href={`https://wa.me/${SALON_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                'Hello Maison Lumière Concierge, I would like to enquire about an appointment.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center px-6 py-3 border border-[#141210]/20 text-xs font-medium tracking-wider text-[#141210] hover:border-[#C8A96E] transition-colors"
            >
              WhatsApp Concierge
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
