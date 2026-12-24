import React, { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, CheckCircle2, Copy, Check } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  selectedPackage: string;
  projectInquiryTitle: string;
}

const ATELIERS = [
  {
    city: 'Milan',
    address: 'Via Solferino 18, Brera, 20121 Milano',
    hours: 'Mon – Sat · 09:30 – 19:00 CET',
    coords: '45.4754° N, 9.1889° E',
    x: 52,
    y: 44,
  },
  {
    city: 'London',
    address: '42 Mount Street, Mayfair, London W1K 2TH',
    hours: 'Mon – Fri · 09:00 – 18:30 GMT',
    coords: '51.5094° N, 0.1510° W',
    x: 28,
    y: 34,
  },
  {
    city: 'Dubai',
    address: 'Gate Village 08, DIFC, Dubai',
    hours: 'Sun – Thu · 10:00 – 19:00 GST',
    coords: '25.2124° N, 55.2804° E',
    x: 78,
    y: 64,
  },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedPackage,
  projectInquiryTitle,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [spaceType, setSpaceType] = useState('Private Residence');
  const [pkg, setPkg] = useState(selectedPackage || 'Premium');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [activeAtelierIdx, setActiveAtelierIdx] = useState(0);
  const [copiedCoords, setCopiedCoords] = useState(false);

  useEffect(() => {
    if (selectedPackage) setPkg(selectedPackage);
  }, [selectedPackage]);

  useEffect(() => {
    if (projectInquiryTitle) {
      setMessage(
        `I would like to arrange a consultation inspired by "${projectInquiryTitle}".`
      );
    }
  }, [projectInquiryTitle]);

  const activeAtelier = ATELIERS[activeAtelierIdx];

  const handleCopyCoords = () => {
    navigator.clipboard?.writeText(`${activeAtelier.address} (${activeAtelier.coords})`);
    setCopiedCoords(true);
    window.setTimeout(() => setCopiedCoords(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      setError('Please enter your full name so we can address your dossier properly.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please provide a valid email address.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please share a brief note about your property or timeline.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#121216] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Consultation Form with Floating Labels */}
          <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#17171D]/85 p-8 sm:p-11 backdrop-blur-md lg:col-span-7">
            <p className="text-xs tracking-[0.24em] uppercase text-[#E0B1A0]">
              Private Inquiries
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-gold-shimmer">
              Begin Your Spatial Story
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B8A99A]">
              Reserve a complimentary architectural discovery consultation with a Casa Nova senior
              director in Milan, London, Dubai, or via private video briefing.
            </p>

            {submitted ? (
              <div className="mt-10 rounded-2xl border border-[#D4AF37]/45 bg-[#0F3D3E]/45 p-8 text-left">
                <CheckCircle2 className="h-9 w-9 text-[#D4AF37]" />
                <h3 className="mt-4 font-serif text-2xl text-[#F8F3EA]">
                  Consultation Request Received
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F8F3EA]/80">
                  Thank you, <span className="text-[#F3DC96]">{name}</span>. Your{' '}
                  <span className="text-[#F3DC96]">{pkg}</span> package inquiry for a{' '}
                  {spaceType.toLowerCase()} has been routed to our {activeAtelier.city} studio.
                  A senior design director will contact you at {email} within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-6 rounded-full border border-[#D4AF37]/50 px-5 py-2.5 text-xs font-medium text-[#F8F3EA] hover:bg-[#D4AF37] hover:text-[#0D0D0F] transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-7">
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div className="floating-field relative">
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder=" "
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="peer w-full border-b border-[#F8F3EA]/25 bg-transparent py-3 text-sm text-[#F8F3EA] outline-none transition-colors focus:border-[#D4AF37]"
                    />
                    <label
                      htmlFor="contact-name"
                      className="pointer-events-none absolute top-3 left-0 origin-left text-sm text-[#B8A99A] transition-all duration-200"
                    >
                      Full Name *
                    </label>
                  </div>

                  <div className="floating-field relative">
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder=" "
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="peer w-full border-b border-[#F8F3EA]/25 bg-transparent py-3 text-sm text-[#F8F3EA] outline-none transition-colors focus:border-[#D4AF37]"
                    />
                    <label
                      htmlFor="contact-email"
                      className="pointer-events-none absolute top-3 left-0 origin-left text-sm text-[#B8A99A] transition-all duration-200"
                    >
                      Email Address *
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-7 sm:grid-cols-3">
                  <div className="floating-field relative">
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder=" "
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="peer w-full border-b border-[#F8F3EA]/25 bg-transparent py-3 text-sm text-[#F8F3EA] outline-none transition-colors focus:border-[#D4AF37]"
                    />
                    <label
                      htmlFor="contact-phone"
                      className="pointer-events-none absolute top-3 left-0 origin-left text-sm text-[#B8A99A] transition-all duration-200"
                    >
                      Telephone
                    </label>
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="contact-space"
                      className="block text-[11px] tracking-wide uppercase text-[#D4AF37]"
                    >
                      Space Type
                    </label>
                    <select
                      id="contact-space"
                      value={spaceType}
                      onChange={(e) => setSpaceType(e.target.value)}
                      className="w-full border-b border-[#F8F3EA]/25 bg-[#17171D] py-2.5 text-sm text-[#F8F3EA] outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Private Residence">Private Residence</option>
                      <option value="Penthouse Living">Penthouse Living</option>
                      <option value="Bespoke Kitchen">Bespoke Kitchen</option>
                      <option value="Master Bedroom Suite">Master Bedroom Suite</option>
                      <option value="Executive Office">Executive Office</option>
                      <option value="Luxury Villa">Luxury Villa</option>
                    </select>
                  </div>

                  <div className="relative">
                    <label
                      htmlFor="contact-package"
                      className="block text-[11px] tracking-wide uppercase text-[#D4AF37]"
                    >
                      Package Tier
                    </label>
                    <select
                      id="contact-package"
                      value={pkg}
                      onChange={(e) => setPkg(e.target.value)}
                      className="w-full border-b border-[#F8F3EA]/25 bg-[#17171D] py-2.5 text-sm text-[#F8F3EA] outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Essential">Essential ($18,500+)</option>
                      <option value="Premium">Premium ($48,000+)</option>
                      <option value="Royal">Royal (Custom)</option>
                    </select>
                  </div>
                </div>

                <div className="floating-field relative">
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    placeholder=" "
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="peer w-full resize-none border-b border-[#F8F3EA]/25 bg-transparent py-3 text-sm text-[#F8F3EA] outline-none transition-colors focus:border-[#D4AF37]"
                  />
                  <label
                    htmlFor="contact-message"
                    className="pointer-events-none absolute top-3 left-0 origin-left text-sm text-[#B8A99A] transition-all duration-200"
                  >
                    Tell us about your property, city, and desired timeline *
                  </label>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#E0B1A0]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton
                    type="submit"
                    cursorLabel="Send"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4AF37] via-[#EBD078] to-[#E0B1A0] px-8 py-3.5 text-sm font-medium text-[#0D0D0F] btn-shimmer shadow-[0_12px_32px_rgba(212,175,55,0.28)] whitespace-nowrap shrink-0"
                  >
                    Request Private Consultation
                  </MagneticButton>

                  <a
                    href="https://wa.me/390294751200?text=Hello%20Casa%20Nova%2C%20I%20would%20like%20to%20book%20a%20design%20consultation."
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Chat"
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#0F3D3E] bg-[#0F3D3E]/70 px-6 py-3.5 text-sm font-medium text-[#F8F3EA] transition-colors hover:border-[#D4AF37] hover:bg-[#0F3D3E] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                    <span>WhatsApp Concierge</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: Interactive Atelier Map & Studio Directory */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/25 bg-[#15151A] p-8 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
                  Global Ateliers
                </p>
                <div className="flex items-center gap-1 rounded-lg bg-[#0D0D0F] p-1">
                  {ATELIERS.map((a, idx) => (
                    <button
                      key={a.city}
                      type="button"
                      onClick={() => setActiveAtelierIdx(idx)}
                      className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                        activeAtelierIdx === idx
                          ? 'bg-[#D4AF37] text-[#0D0D0F]'
                          : 'text-[#B8A99A] hover:text-[#F8F3EA]'
                      }`}
                    >
                      {a.city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stylized Architectural Locator Map */}
              <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#0D0D0F]">
                <svg
                  viewBox="0 0 400 250"
                  className="h-full w-full"
                  aria-label={`Stylized architectural map showing Casa Nova ${activeAtelier.city} studio`}
                >
                  <defs>
                    <pattern id="archGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="rgba(212,175,55,0.08)"
                        strokeWidth="0.7"
                      />
                    </pattern>
                  </defs>
                  <rect width="400" height="250" fill="url(#archGrid)" />
                  {/* Architectural street & boulevard vectors */}
                  <path
                    d="M0 175 Q 140 130, 400 165 M 80 0 L 140 250 M 235 0 L 210 250 M 0 85 L 400 62"
                    fill="none"
                    stroke="rgba(248,243,234,0.1)"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M 40 215 Q 200 190, 360 80"
                    fill="none"
                    stroke="rgba(212,175,55,0.22)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </svg>

                {/* Interactive city pins */}
                {ATELIERS.map((a, idx) => {
                  const isActive = idx === activeAtelierIdx;
                  return (
                    <button
                      key={a.city}
                      type="button"
                      onClick={() => setActiveAtelierIdx(idx)}
                      style={{ left: `${a.x}%`, top: `${a.y}%` }}
                      aria-label={`Select ${a.city} atelier`}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group"
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? 'scale-110 border-[#F8F3EA] bg-[#D4AF37] text-[#0D0D0F] shadow-[0_0_25px_rgba(212,175,55,0.75)]'
                            : 'border-[#D4AF37]/50 bg-[#0D0D0F]/85 text-[#D4AF37] hover:scale-105'
                        }`}
                      >
                        <MapPin className="h-4 w-4" />
                      </span>
                      <span
                        className={`mt-1 block rounded bg-[#0D0D0F]/90 px-2 py-0.5 text-[10px] tracking-wider uppercase ${
                          isActive ? 'text-[#F3DC96]' : 'text-[#B8A99A]'
                        }`}
                      >
                        {a.city}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Studio Details */}
              <div className="mt-6 space-y-4 border-t border-[#F8F3EA]/10 pt-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl text-[#F8F3EA]">
                      Casa Nova {activeAtelier.city}
                    </h3>
                    <p className="mt-1 text-sm text-[#B8A99A]">{activeAtelier.address}</p>
                    <p className="mt-1 text-xs text-[#E0B1A0]">{activeAtelier.hours}</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCoords}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/30 px-3 py-1.5 text-xs text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/15 shrink-0"
                  >
                    {copiedCoords ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Pin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Direct Concierge Contact Lines */}
            <div className="mt-8 space-y-3 border-t border-[#D4AF37]/20 pt-6 text-sm text-[#F8F3EA]/80">
              <a
                href="tel:+390294751200"
                className="flex items-center gap-3 transition-colors hover:text-[#D4AF37]"
              >
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                <span className="tabular-nums">+39 02 9475 1200</span>
              </a>
              <a
                href="mailto:concierge@casanova-atelier.com"
                className="flex items-center gap-3 transition-colors hover:text-[#D4AF37]"
              >
                <Mail className="h-4 w-4 text-[#D4AF37]" />
                <span>concierge@casanova-atelier.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
