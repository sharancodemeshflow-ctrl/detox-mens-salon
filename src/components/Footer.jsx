import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  MessageCircle,
  Instagram,
  Facebook,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS, SALON_INFO, SERVICES } from '../data/salonData';

export default function Footer() {
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello DETOX MENS SALON! I would like to enquire about your grooming services in Erode.'
  )}`;

  return (
    <footer className="bg-deep-green text-white">
      <div className="container-salon pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="font-heading text-lg italic text-primary">
              {SALON_INFO.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              A calm, modern men&apos;s grooming studio in Erode, Tamil Nadu dedicated to precision
              haircuts, refined beard styling and personalized care.
            </p>

            {/* Original Uploaded Logo Badge */}
            <div className="flex items-center gap-3.5 pt-2">
              <div className="h-14 w-14 overflow-hidden rounded-xl border border-white/15 bg-[#1E1E1E] p-1 shadow-soft shrink-0">
                <img
                  src="/images/detox-logo-original.jpg"
                  alt="Original DETOX MENS SALON official logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-xs leading-relaxed text-white/70">
                <p className="font-medium text-white">Official Brand Identity</p>
                <p>{SALON_INFO.locationShort}</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SALON_INFO.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 text-xs font-medium text-white/90 transition-colors hover:border-primary hover:bg-primary/20"
              >
                <ExternalLink className="h-3.5 w-3.5 text-primary" />
                Google Profile
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp DETOX MENS SALON"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-primary transition-colors hover:border-primary hover:bg-primary/20"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              {SALON_INFO.socialLinks.instagram ? (
                <a
                  href={SALON_INFO.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-primary transition-colors hover:border-primary hover:bg-primary/20"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              ) : (
                <span
                  title="Instagram link — add verified profile URL in salonData.js"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/35"
                >
                  <Instagram className="h-4 w-4" />
                </span>
              )}
              {SALON_INFO.socialLinks.facebook ? (
                <a
                  href={SALON_INFO.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-primary transition-colors hover:border-primary hover:bg-primary/20"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              ) : (
                <span
                  title="Facebook link — add verified profile URL in salonData.js"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/35"
                >
                  <Facebook className="h-4 w-4" />
                </span>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-base font-semibold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-white/75 transition-colors hover:text-primary"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-base font-semibold tracking-wide text-white">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/book"
                    className="text-white/75 transition-colors hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Mini Map */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="font-heading text-base font-semibold tracking-wide text-white">
              Contact &amp; Location
            </h3>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  {SALON_INFO.addressLine1}
                  <br />
                  {SALON_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="space-y-0.5">
                  <a
                    href={`tel:+91${SALON_INFO.contactNumber}`}
                    className="block font-medium text-white transition-colors hover:text-primary"
                  >
                    {SALON_INFO.contactNumberFormatted}
                  </a>
                  <span className="block text-xs text-white/55">
                    Also on salon logo: {SALON_INFO.logoCardNumberFormatted}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-white/75">{SALON_INFO.openingHours.display}</span>
              </li>
            </ul>

            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5">
              <iframe
                title="DETOX MENS SALON Erode Location Map"
                src={SALON_INFO.googleMapsEmbedUrl}
                className="h-36 w-full border-0 grayscale-[18%] contrast-[1.03]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 pb-14 text-xs text-white/60 sm:flex-row sm:pb-6 sm:pr-36">
          <p>&copy; 2026 {SALON_INFO.name}. All Rights Reserved.</p>
          <p className="text-center sm:text-right">
            Crafted for modern men&apos;s grooming in {SALON_INFO.locationShort}
          </p>
        </div>
      </div>
    </footer>
  );
}
