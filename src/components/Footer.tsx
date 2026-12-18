import React from 'react';
import {SALON_CONTACT} from '../data/salonData';

export const Footer: React.FC = () => {
  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#0E0D0C] text-[#FAF7F2] border-t border-[#C8A96E]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid md:grid-cols-12 gap-10 pb-14 border-b border-[#FAF7F2]/12">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#hero');
              }}
              className="font-serif text-2xl sm:text-3xl tracking-tight text-[#FAF7F2] inline-block"
            >
              {SALON_CONTACT.brand}
            </a>
            <p className="text-sm text-[#C8C0B4] max-w-sm leading-relaxed">
              {SALON_CONTACT.tagline}. Bespoke hair architecture, botanical pigment alchemy, and unhurried private suite care in Mayfair.
            </p>
            <p className="text-xs text-[#DEC38E] pt-1">
              {SALON_CONTACT.addressLine1} · {SALON_CONTACT.addressLine2}
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-xs tracking-[0.16em] text-[#DEC38E]">The Maison</p>
            <ul className="space-y-2.5 text-sm text-[#D3CBC0]">
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#about');
                  }}
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Philosophy
                </a>
              </li>
              <li>
                <a
                  href="#artisans"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#artisans');
                  }}
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Master Artisans
                </a>
              </li>
              <li>
                <a
                  href="#transformations"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#transformations');
                  }}
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Before &amp; After
                </a>
              </li>
              <li>
                <a
                  href="#journal"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#journal');
                  }}
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Lookbook
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-xs tracking-[0.16em] text-[#DEC38E]">Rituals</p>
            <ul className="space-y-2.5 text-sm text-[#D3CBC0]">
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#services');
                  }}
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Hair Architecture
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#services');
                  }}
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Bespoke Color
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#services');
                  }}
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Scalp Sanctuary
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#services');
                  }}
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Bridal Atelier
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs tracking-[0.16em] text-[#DEC38E]">Concierge</p>
            <ul className="space-y-2.5 text-sm text-[#D3CBC0]">
              <li className="tabular-nums">{SALON_CONTACT.phoneDisplay}</li>
              <li>{SALON_CONTACT.email}</li>
              <li>
                <a
                  href={`https://wa.me/${SALON_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#DEC38E] hover:text-[#FAF7F2] transition-colors underline underline-offset-4"
                >
                  WhatsApp Concierge
                </a>
              </li>
              <li>
                <a
                  href="#book"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#book');
                  }}
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  Reserve Appointment
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9C9386]">
          <p>
            &copy; {new Date().getFullYear()} {SALON_CONTACT.brand}. All rights reserved.
          </p>
          <p>
            London · Paris · Milan · Map services powered by Google Maps Platform.
          </p>
        </div>
      </div>
    </footer>
  );
};
