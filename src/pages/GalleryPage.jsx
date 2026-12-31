import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, Info, CalendarCheck } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEOHead from '../components/SEOHead';
import {
  SALON_INFO,
  SALON_JSON_LD,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
} from '../data/salonData';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const currentItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, filteredItems.length]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setSelectedIndex(null);
  };

  return (
    <PageTransition>
      <SEOHead pageKey="gallery" jsonLd={SALON_JSON_LD} />

      {/* Header */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-light-bg to-white py-16 sm:py-24">
        <div className="container-salon text-center max-w-3xl mx-auto space-y-5">
          <span className="section-eyebrow justify-center">
            <span className="h-px w-8 bg-dark-green/40" />
            Portfolio
            <span className="h-px w-8 bg-dark-green/40" />
          </span>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            OUR STYLE GALLERY
          </h1>
          <p className="font-heading text-xl italic text-dark-green sm:text-2xl">
            Explore the Art of Men&apos;s Grooming.
          </p>
          <p className="text-sm leading-7 text-muted-ink sm:text-[15px]">
            Browse modern fade haircuts, precision beard styling, restorative hair care and the calm
            aesthetic inspired by {SALON_INFO.name} in Erode.
          </p>
        </div>
      </section>

      {/* Filter Bar & Grid */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container-salon space-y-10">
          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center justify-center gap-2.5"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'border border-border bg-light-bg text-muted-ink hover:border-primary hover:text-dark-green'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-dark-green shadow-soft"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Transparent Placeholder Notice */}
          <div className="mx-auto flex max-w-2xl items-start gap-3 rounded-2xl border border-primary/40 bg-light-bg px-5 py-3.5 text-xs leading-relaxed text-muted-ink">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-dark-green" />
            <p>
              Showing curated temporary editorial grooming photography as placeholders. Replace
              these files in <code className="font-mono text-dark-green">public/images/</code>{' '}
              with genuine {SALON_INFO.name} photographs when ready.
            </p>
          </div>

          {/* Responsive Image Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={`${activeCategory}-${item.id}`}
                type="button"
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View ${item.title} in lightbox`}
                className="group relative overflow-hidden rounded-[1.5rem] border border-border bg-light-bg text-left shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-green focus-visible:ring-offset-2 aspect-[4/3]"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover ${
                    item.aspect === 'tall' ? 'object-[center_22%]' : 'object-center'
                  } transition-transform duration-700 ease-smooth group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-dark-green opacity-0 shadow-soft transition-all duration-300 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-block rounded-full bg-primary/25 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary backdrop-blur-sm">
                    {item.category}
                  </span>
                  <h2 className="mt-2 font-heading text-xl font-semibold leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-white/75">{item.subtitle}</p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="pt-8 text-center">
            <Link to="/book" className="btn-primary">
              <CalendarCheck className="h-4 w-4" />
              <span>Book Your Preferred Style</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex(
                      (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
                    );
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full overflow-hidden rounded-[1.5rem] bg-ink shadow-elevated border border-white/10"
            >
              <img
                src={currentItem.image}
                alt={currentItem.alt}
                className="max-h-[70vh] w-full object-contain bg-black/40"
              />
              <div className="flex flex-col gap-2 bg-deep-green px-6 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                    {currentItem.category}
                  </span>
                  <h3 className="font-heading text-xl font-semibold">{currentItem.title}</h3>
                  <p className="text-xs text-white/75">{currentItem.subtitle}</p>
                </div>
                <span className="text-xs text-white/60">
                  {selectedIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
