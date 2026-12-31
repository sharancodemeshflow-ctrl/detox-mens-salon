import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  Phone,
  User,
  Scissors,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  MapPin,
  ExternalLink,
  Info,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEOHead from '../components/SEOHead';
import { SALON_INFO, SALON_JSON_LD, BOOKING_SERVICES } from '../data/salonData';

function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function normalizeIndianPhone(raw) {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  }
  if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }
  return digits;
}

function formatReadableDate(iso) {
  if (!iso) return 'Not selected';
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatReadableTime(val) {
  if (!val) return 'Not selected';
  const [hStr, mStr] = val.split(':');
  let h = Number(hStr);
  const period = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${mStr} ${period}`;
}

const QUICK_TIMES = [
  { label: '10:00 AM', value: '10:00' },
  { label: '12:00 PM', value: '12:00' },
  { label: '03:00 PM', value: '15:00' },
  { label: '05:30 PM', value: '17:30' },
  { label: '07:30 PM', value: '19:30' },
];

export default function BookingPage() {
  const todayISO = useMemo(() => getTodayISO(), []);

  const [form, setForm] = useState({
    client_name: '',
    booking_date: '',
    booking_time: '',
    contact_number: '',
    service: BOOKING_SERVICES[0],
  });

  const [errors, setErrors] = useState({});
  const [pendingWhatsAppUrl, setPendingWhatsAppUrl] = useState('');
  const [submittedSnapshot, setSubmittedSnapshot] = useState(null);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (pendingWhatsAppUrl) {
      setPendingWhatsAppUrl('');
    }
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedName = form.client_name.trim();

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.client_name = 'Please enter your full name (at least 2 characters).';
    }

    if (!form.booking_date) {
      nextErrors.booking_date = 'Please choose your preferred appointment date.';
    } else if (form.booking_date < todayISO) {
      nextErrors.booking_date = 'Past dates cannot be selected. Please pick today or a future date.';
    }

    if (!form.booking_time) {
      nextErrors.booking_time = 'Please select your preferred time.';
    }

    const cleanedPhone = normalizeIndianPhone(form.contact_number);
    if (!cleanedPhone) {
      nextErrors.contact_number = 'Please enter your 10-digit Indian mobile number.';
    } else if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      nextErrors.contact_number =
        'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
    }

    if (!form.service) {
      nextErrors.service = 'Please select a grooming service.';
    }

    setErrors(nextErrors);
    return { valid: Object.keys(nextErrors).length === 0, cleanedPhone, trimmedName };
  };

  const buildWhatsAppUrl = (name, phone) => {
    const message = [
      'Hello DETOX MENS SALON!',
      '',
      'I would like to book an appointment.',
      '',
      `Client Name: ${name}`,
      `Appointment Date: ${form.booking_date}`,
      `Preferred Time: ${form.booking_time}`,
      `Contact Number: ${phone}`,
      `Selected Service: ${form.service}`,
      '',
      'Please confirm my appointment.',
      '',
      'Thank you!',
    ].join('\n');

    return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, cleanedPhone, trimmedName } = validate();
    if (!valid) return;

    const url = buildWhatsAppUrl(trimmedName, cleanedPhone);
    setPendingWhatsAppUrl(url);
    setSubmittedSnapshot({
      name: trimmedName,
      date: formatReadableDate(form.booking_date),
      time: formatReadableTime(form.booking_time),
      phone: cleanedPhone,
      service: form.service,
    });

    // Open WhatsApp Click-to-Chat so the customer reviews and presses Send themselves.
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <PageTransition>
      <SEOHead pageKey="booking" jsonLd={SALON_JSON_LD} />

      {/* Header */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-light-bg to-white py-16 sm:py-24">
        <div className="container-salon text-center max-w-3xl mx-auto space-y-5">
          <span className="section-eyebrow justify-center">
            <span className="h-px w-8 bg-dark-green/40" />
            WhatsApp Appointment Request
            <span className="h-px w-8 bg-dark-green/40" />
          </span>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            BOOK YOUR APPOINTMENT
          </h1>
          <p className="font-heading text-xl italic text-dark-green sm:text-2xl">
            Your Fresh Look Starts Here.
          </p>
          <p className="text-sm leading-7 text-muted-ink sm:text-[15px]">
            Fill in your preferred slot details below. Your request opens in WhatsApp so you can
            review every detail and send it directly to {SALON_INFO.name} in Erode.
          </p>
        </div>
      </section>

      {/* Main Booking Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-salon grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Booking Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[1.75rem] border border-border bg-white p-7 shadow-card sm:p-10 space-y-6"
            >
              <div className="space-y-1 border-b border-border pb-5">
                <h2 className="font-heading text-2xl font-semibold text-ink">
                  Appointment Details
                </h2>
                <p className="text-xs text-muted-ink">
                  All fields marked with <span className="text-dark-green font-semibold">*</span>{' '}
                  are required.
                </p>
              </div>

              {/* Full Name */}
              <div>
                <label
                  htmlFor="client_name"
                  className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                >
                  <User className="h-3.5 w-3.5 text-dark-green" />
                  Full Name <span className="text-dark-green">*</span>
                </label>
                <input
                  id="client_name"
                  name="client_name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={form.client_name}
                  onChange={handleChange('client_name')}
                  aria-invalid={Boolean(errors.client_name)}
                  className={`input-luxury ${errors.client_name ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`}
                  required
                />
                {errors.client_name && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.client_name}
                  </p>
                )}
              </div>

              {/* Date & Time */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking_date"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                  >
                    <Calendar className="h-3.5 w-3.5 text-dark-green" />
                    Appointment Date <span className="text-dark-green">*</span>
                  </label>
                  <input
                    id="booking_date"
                    name="booking_date"
                    type="date"
                    min={todayISO}
                    value={form.booking_date}
                    onChange={handleChange('booking_date')}
                    aria-invalid={Boolean(errors.booking_date)}
                    className={`input-luxury ${errors.booking_date ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`}
                    required
                  />
                  {errors.booking_date && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.booking_date}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking_time"
                    className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                  >
                    <Clock className="h-3.5 w-3.5 text-dark-green" />
                    Preferred Time <span className="text-dark-green">*</span>
                  </label>
                  <input
                    id="booking_time"
                    name="booking_time"
                    type="time"
                    value={form.booking_time}
                    onChange={handleChange('booking_time')}
                    aria-invalid={Boolean(errors.booking_time)}
                    className={`input-luxury ${errors.booking_time ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`}
                    required
                  />
                  {errors.booking_time && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.booking_time}
                    </p>
                  )}
                </div>
              </div>

              {/* Quick Time Chips */}
              <div className="space-y-2">
                <span className="text-[11px] font-medium text-muted-ink">Quick time suggestions:</span>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TIMES.map((slot) => {
                    const active = form.booking_time === slot.value;
                    return (
                      <button
                        key={slot.value}
                        type="button"
                        onClick={() => {
                          setForm((prev) => ({ ...prev, booking_time: slot.value }));
                          if (errors.booking_time) {
                            setErrors((prev) => ({ ...prev, booking_time: '' }));
                          }
                        }}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-dark-green text-white'
                            : 'border border-border bg-light-bg text-muted-ink hover:border-primary hover:text-dark-green'
                        }`}
                      >
                        {slot.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contact Number */}
              <div>
                <label
                  htmlFor="contact_number"
                  className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                >
                  <Phone className="h-3.5 w-3.5 text-dark-green" />
                  Contact Number <span className="text-dark-green">*</span>
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-ink">
                    +91
                  </span>
                  <input
                    id="contact_number"
                    name="contact_number"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    value={form.contact_number}
                    onChange={handleChange('contact_number')}
                    aria-invalid={Boolean(errors.contact_number)}
                    className={`input-luxury pl-14 ${errors.contact_number ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`}
                    required
                  />
                </div>
                {errors.contact_number && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.contact_number}
                  </p>
                )}
              </div>

              {/* Select Service */}
              <div>
                <label
                  htmlFor="service"
                  className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink"
                >
                  <Scissors className="h-3.5 w-3.5 text-dark-green" />
                  Select Service <span className="text-dark-green">*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={handleChange('service')}
                  aria-invalid={Boolean(errors.service)}
                  className={`input-luxury ${errors.service ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : ''}`}
                  required
                >
                  {BOOKING_SERVICES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.service}
                  </p>
                )}
              </div>

              {/* Honest Notice */}
              <div className="flex items-start gap-3 rounded-xl bg-light-bg px-4 py-3.5 text-xs leading-relaxed text-muted-ink border border-border">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-dark-green" />
                <p>
                  Clicking below prepares your booking message in WhatsApp. Please review the
                  details and tap <strong>Send</strong>. Your slot is confirmed only after{' '}
                  {SALON_INFO.name} replies to confirm availability.
                </p>
              </div>

              <button type="submit" className="btn-primary w-full py-4 text-xs sm:text-[13px]">
                <MessageCircle className="h-4 w-4" />
                <span>Confirm Your Slot</span>
              </button>

              {/* Post-Submit Confirmation Pending Banner */}
              <AnimatePresence>
                {pendingWhatsAppUrl && submittedSnapshot && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    role="status"
                    className="rounded-2xl border border-primary bg-secondary/55 p-6 space-y-3"
                  >
                    <div className="flex items-center gap-2.5 text-deep-green">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <h3 className="font-heading text-lg font-semibold">
                        WhatsApp Message Ready — Awaiting Salon Confirmation
                      </h3>
                    </div>
                    <p className="text-xs leading-6 text-ink/85">
                      We have opened WhatsApp with your request for{' '}
                      <strong>{submittedSnapshot.service}</strong> on{' '}
                      <strong>{submittedSnapshot.date}</strong> at{' '}
                      <strong>{submittedSnapshot.time}</strong>. Please review and press{' '}
                      <strong>Send</strong> in WhatsApp. Your appointment is{' '}
                      <strong>not yet confirmed</strong> until the salon replies to confirm your
                      slot.
                    </p>
                    <a
                      href={pendingWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-dark-green px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-deep-green"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Open WhatsApp Again</span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

          {/* Live Summary & Salon Info Sidebar */}
          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="rounded-[1.75rem] border border-border bg-light-bg p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <h3 className="font-heading text-xl font-semibold text-ink">Booking Preview</h3>
                <span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-dark-green">
                  WhatsApp Flow
                </span>
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-ink">Client Name</dt>
                  <dd className="font-medium text-ink text-right">
                    {form.client_name.trim() || '—'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-ink">Date</dt>
                  <dd className="font-medium text-ink text-right">
                    {formatReadableDate(form.booking_date)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-ink">Preferred Time</dt>
                  <dd className="font-medium text-ink text-right">
                    {formatReadableTime(form.booking_time)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-ink">Contact</dt>
                  <dd className="font-medium text-ink text-right">
                    {form.contact_number ? `+91 ${normalizeIndianPhone(form.contact_number)}` : '—'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-border pt-3.5">
                  <dt className="text-muted-ink">Selected Service</dt>
                  <dd className="font-semibold text-dark-green text-right">{form.service}</dd>
                </div>
              </dl>
            </div>

            {/* Salon Location & Direct Call */}
            <div className="rounded-[1.75rem] border border-border bg-white p-7 shadow-soft space-y-5">
              <h3 className="font-heading text-xl font-semibold text-ink">Visit {SALON_INFO.name}</h3>
              <ul className="space-y-3.5 text-sm text-muted-ink">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-dark-green" />
                  <span>
                    {SALON_INFO.addressLine1}
                    <br />
                    {SALON_INFO.addressLine2}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-dark-green" />
                  <div className="space-y-0.5">
                    <a
                      href={`tel:+91${SALON_INFO.contactNumber}`}
                      className="font-semibold text-ink hover:text-dark-green"
                    >
                      {SALON_INFO.contactNumberFormatted}
                    </a>
                    <p className="text-xs text-muted-ink/80">
                      Logo card line: {SALON_INFO.logoCardNumberFormatted}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-dark-green" />
                  <span>{SALON_INFO.openingHours.display}</span>
                </li>
              </ul>

              <div className="overflow-hidden rounded-2xl border border-border">
                <iframe
                  title="Map to DETOX MENS SALON in Erode"
                  src={SALON_INFO.googleMapsEmbedUrl}
                  className="h-44 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <a
                href={SALON_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </PageTransition>
  );
}
