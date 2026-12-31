import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function WhatsAppFloat() {
  const url = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello DETOX MENS SALON! I would like to enquire about booking a grooming slot in Erode.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DETOX MENS SALON on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-dark-green px-4 py-3 text-white shadow-elevated transition-all duration-300 hover:bg-deep-green hover:pr-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-35" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden text-xs font-semibold uppercase tracking-[0.12em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
