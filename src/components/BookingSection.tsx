import React, {useEffect, useMemo, useState} from 'react';
import {AlertCircle, Calendar, Check, Clock, MessageCircle} from 'lucide-react';
import {
  MASTER_STYLISTS,
  SALON_CONTACT,
  SALON_SERVICES,
  SENIOR_ARTISANS,
  TIME_SLOTS,
} from '../data/salonData';

interface BookingSectionProps {
  selectedServiceId: string;
  selectedStylistName: string;
  onChangeServiceId: (id: string) => void;
  onChangeStylistName: (name: string) => void;
}

interface BookingFormState {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  notes: string;
}

interface ConfirmedBooking {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  serviceName: string;
  servicePrice: string;
  stylist: string;
  date: string;
  timeSlot: string;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'maison_lumiere_last_booking';

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedServiceId,
  selectedStylistName,
  onChangeServiceId,
  onChangeStylistName,
}) => {
  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    email: '',
    phone: '',
    date: getDefaultDate(),
    timeSlot: TIME_SLOTS[1],
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ConfirmedBooking;
        if (parsed && parsed.reference) {
          setConfirmed(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const selectedService = useMemo(
    () => SALON_SERVICES.find((s) => s.id === selectedServiceId) || SALON_SERVICES[0],
    [selectedServiceId]
  );

  const stylistOptions = useMemo(
    () => [
      'Any Available Master Stylist',
      ...MASTER_STYLISTS.map((s) => s.name),
      ...SENIOR_ARTISANS.map((s) => s.name),
    ],
    []
  );

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name for the reservation.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address for confirmation.';
    }

    const digitsOnly = form.phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 8) {
      nextErrors.phone = 'Please enter a valid telephone or WhatsApp number (at least 8 digits).';
    }

    if (!form.date || form.date < minDate) {
      nextErrors.date = 'Please select today or a future date.';
    }

    if (!form.timeSlot) {
      nextErrors.timeSlot = 'Please select a preferred appointment time.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const reference = `ML-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: ConfirmedBooking = {
      reference,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      serviceName: selectedService.name,
      servicePrice: selectedService.price,
      stylist: selectedStylistName,
      date: form.date,
      timeSlot: form.timeSlot,
      notes: form.notes.trim(),
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota errors
    }

    setConfirmed(record);
  };

  const buildWhatsAppUrl = (details?: {
    serviceName: string;
    stylist: string;
    date: string;
    timeSlot: string;
    fullName?: string;
    reference?: string;
  }) => {
    const svc = details?.serviceName || selectedService.name;
    const sty = details?.stylist || selectedStylistName;
    const dt = details?.date || form.date;
    const tm = details?.timeSlot || form.timeSlot;
    const guest = details?.fullName || form.fullName.trim() || 'Guest';
    const refPart = details?.reference ? ` (Ref: ${details.reference})` : '';

    const message = [
      `Hello Maison Lumière Concierge,`,
      `I would like to reserve an appointment${refPart}:`,
      `• Guest: ${guest}`,
      `• Ritual: ${svc}`,
      `• Stylist: ${sty}`,
      `• Preferred Date: ${dt}`,
      `• Preferred Time: ${tm}`,
      form.notes.trim() ? `• Notes: ${form.notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${SALON_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const clearConfirmed = () => {
    setConfirmed(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="book"
      className="py-20 sm:py-28 bg-[#F2ECE1] border-t border-[#141210]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Concierge Briefing */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#8D6E37] mb-3">
                Private Reservations <span aria-hidden="true">·</span> Mount Street
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#141210] leading-[1.15]">
                Reserve Your Sanctuary Visit
              </h2>
              <p className="mt-5 text-[15px] sm:text-base text-[#4A433B] leading-relaxed">
                Submit your preferred ritual and timing below, or connect instantly with our Mayfair desk via WhatsApp Concierge for private suite or bridal requests.
              </p>
            </div>

            {/* Selected Ritual Summary */}
            <div className="bg-[#FFFDF9] border border-[#141210]/12 p-6 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#8D6E37]">
                <span>Selected Ritual</span>
                <span className="tabular-nums">{selectedService.duration}</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-xl text-[#141210]">{selectedService.name}</h3>
                <span className="font-serif text-xl text-[#141210] tabular-nums shrink-0">
                  {selectedService.price}
                </span>
              </div>
              <p className="text-xs text-[#5A5247] leading-relaxed">
                {selectedService.description}
              </p>
              <div className="pt-3 border-t border-[#141210]/10 flex items-center justify-between text-xs text-[#4A433B]">
                <span>Assigned Artisan</span>
                <span className="font-medium text-[#141210]">{selectedStylistName}</span>
              </div>
            </div>

            {/* Direct WhatsApp Concierge Card */}
            <div className="bg-[#11100E] text-[#FAF7F2] p-6 sm:p-7 space-y-4">
              <p className="text-xs tracking-[0.16em] text-[#DEC38E]">
                Instant WhatsApp Concierge
              </p>
              <p className="text-sm text-[#D9D2C7] leading-relaxed">
                Prefer real-time coordination for same-day availability, bespoke color patches, or discreet suite arrival? Message our concierge directly with your current selection pre-filled.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#C8A96E] text-[#11100E] text-xs font-medium tracking-wider hover:bg-[#DEC38E] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book via WhatsApp Concierge</span>
              </a>
            </div>
          </div>

          {/* Right Appointment Form or Confirmed Pass */}
          <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#141210]/12 p-6 sm:p-10 shadow-[0_18px_50px_rgba(20,18,16,0.05)]">
            {confirmed ? (
              <div className="space-y-6 animate-editorial-fade" role="status" aria-live="polite">
                <div className="flex items-start gap-4 pb-6 border-b border-[#141210]/12">
                  <div className="w-11 h-11 rounded-full bg-[#11100E] text-[#DEC38E] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.16em] text-[#8D6E37]">
                      Reservation Request Logged · {confirmed.reference}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#141210]">
                      We Look Forward to Welcoming You, {confirmed.fullName}
                    </h3>
                    <p className="mt-2 text-sm text-[#4A433B] leading-relaxed">
                      Our Mayfair concierge has recorded your request and will send a calendar confirmation to{' '}
                      <span className="font-medium text-[#141210]">{confirmed.email}</span>.
                    </p>
                  </div>
                </div>

                <dl className="grid sm:grid-cols-2 gap-5 text-sm">
                  <div className="pb-3 border-b border-[#141210]/10">
                    <dt className="text-xs text-[#6B6155]">Ritual</dt>
                    <dd className="mt-1 font-medium text-[#141210]">
                      {confirmed.serviceName} ({confirmed.servicePrice})
                    </dd>
                  </div>
                  <div className="pb-3 border-b border-[#141210]/10">
                    <dt className="text-xs text-[#6B6155]">Artisan</dt>
                    <dd className="mt-1 font-medium text-[#141210]">{confirmed.stylist}</dd>
                  </div>
                  <div className="pb-3 border-b border-[#141210]/10">
                    <dt className="text-xs text-[#6B6155]">Preferred Date</dt>
                    <dd className="mt-1 font-medium text-[#141210] tabular-nums">
                      {confirmed.date}
                    </dd>
                  </div>
                  <div className="pb-3 border-b border-[#141210]/10">
                    <dt className="text-xs text-[#6B6155]">Preferred Time</dt>
                    <dd className="mt-1 font-medium text-[#141210] tabular-nums">
                      {confirmed.timeSlot}
                    </dd>
                  </div>
                </dl>

                {confirmed.notes && (
                  <div className="text-sm bg-[#FAF7F2] p-4 border border-[#141210]/10">
                    <p className="text-xs text-[#6B6155] mb-1">Consultation Notes</p>
                    <p className="text-[#141210]">{confirmed.notes}</p>
                  </div>
                )}

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl(confirmed)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#141210] text-[#FAF7F2] text-xs font-medium tracking-wider hover:bg-[#2A2520] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#DEC38E]" />
                    <span>Send Reference via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={clearConfirmed}
                    className="min-h-[44px] px-5 py-3 border border-[#141210]/20 text-xs font-medium tracking-wider text-[#141210] hover:border-[#141210] transition-colors cursor-pointer"
                  >
                    Book Another Appointment
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-medium tracking-wider text-[#4A433B] mb-2"
                    >
                      Beauty Ritual *
                    </label>
                    <select
                      id="booking-service"
                      value={selectedServiceId}
                      onChange={(e) => onChangeServiceId(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF7F2] border border-[#141210]/20 text-sm text-[#141210] focus:outline-none focus:border-[#8D6E37] focus:ring-1 focus:ring-[#C8A96E]"
                    >
                      {SALON_SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name} — {service.price} ({service.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-stylist"
                      className="block text-xs font-medium tracking-wider text-[#4A433B] mb-2"
                    >
                      Preferred Stylist
                    </label>
                    <select
                      id="booking-stylist"
                      value={selectedStylistName}
                      onChange={(e) => onChangeStylistName(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF7F2] border border-[#141210]/20 text-sm text-[#141210] focus:outline-none focus:border-[#8D6E37] focus:ring-1 focus:ring-[#C8A96E]"
                    >
                      {stylistOptions.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Time Slot */}
                <div className="grid sm:grid-cols-12 gap-5 items-start">
                  <div className="sm:col-span-5">
                    <label
                      htmlFor="booking-date"
                      className="flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#4A433B] mb-2"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#8D6E37]" />
                      <span>Preferred Date *</span>
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={minDate}
                      value={form.date}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, date: e.target.value}));
                        if (errors.date) setErrors((prev) => ({...prev, date: undefined}));
                      }}
                      aria-invalid={Boolean(errors.date)}
                      className="w-full min-h-[44px] px-3.5 py-2 bg-[#FAF7F2] border border-[#141210]/20 text-sm text-[#141210] tabular-nums focus:outline-none focus:border-[#8D6E37] focus:ring-1 focus:ring-[#C8A96E]"
                    />
                    {errors.date && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-7">
                    <span className="flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#4A433B] mb-2">
                      <Clock className="w-3.5 h-3.5 text-[#8D6E37]" />
                      <span>Preferred Time Slot *</span>
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = form.timeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => {
                              setForm((prev) => ({...prev, timeSlot: slot}));
                              if (errors.timeSlot) {
                                setErrors((prev) => ({...prev, timeSlot: undefined}));
                              }
                            }}
                            className={`min-h-[44px] text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                                : 'bg-[#FAF7F2] text-[#4A433B] border-[#141210]/18 hover:border-[#C8A96E]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {errors.timeSlot && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.timeSlot}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Guest Details */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium tracking-wider text-[#4A433B] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      placeholder="e.g. Victoria Sterling"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, fullName: e.target.value}));
                        if (errors.fullName) setErrors((prev) => ({...prev, fullName: undefined}));
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF7F2] border border-[#141210]/20 text-sm text-[#141210] placeholder:text-[#8E8477] focus:outline-none focus:border-[#8D6E37] focus:ring-1 focus:ring-[#C8A96E]"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-medium tracking-wider text-[#4A433B] mb-2"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      placeholder="+44 7700 900077"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, phone: e.target.value}));
                        if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF7F2] border border-[#141210]/20 text-sm text-[#141210] tabular-nums placeholder:text-[#8E8477] focus:outline-none focus:border-[#8D6E37] focus:ring-1 focus:ring-[#C8A96E]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-medium tracking-wider text-[#4A433B] mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    placeholder="victoria@example.co.uk"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({...prev, email: e.target.value}));
                      if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FAF7F2] border border-[#141210]/20 text-sm text-[#141210] placeholder:text-[#8E8477] focus:outline-none focus:border-[#8D6E37] focus:ring-1 focus:ring-[#C8A96E]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-medium tracking-wider text-[#4A433B] mb-2"
                  >
                    Hair History or Suite Preferences (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    placeholder="Share recent color history, sensitivities, or private suite requests..."
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({...prev, notes: e.target.value}))}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#141210]/20 text-sm text-[#141210] placeholder:text-[#8E8477] focus:outline-none focus:border-[#8D6E37] focus:ring-1 focus:ring-[#C8A96E]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="min-h-[46px] px-8 py-3 bg-[#141210] text-[#FAF7F2] text-xs font-medium tracking-widest uppercase border border-[#C8A96E]/40 hover:bg-[#2A2520] active:translate-y-px transition-all duration-200 cursor-pointer"
                  >
                    Confirm Reservation Request
                  </button>
                  <p className="text-xs text-[#6B6155]">
                    No deposit charged online · 24h cancellation courtesy
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
