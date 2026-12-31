import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Scissors,
  Feather,
  Sparkles,
  Leaf,
  Palette,
  Crown,
  Award,
  HeartHandshake,
  Sofa,
  UserCheck,
  ArrowRight,
  MapPin,
  ExternalLink,
  CalendarCheck,
  MessageSquareHeart,
  ShieldCheck,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEOHead from '../components/SEOHead';
import {
  SALON_INFO,
  SALON_JSON_LD,
  SERVICES,
  WHY_CHOOSE_FEATURES,
  GALLERY_ITEMS,
} from '../data/salonData';

const SERVICE_ICONS = {
  Scissors,
  Razor: Feather,
  Sparkles,
  Leaf,
  Palette,
  Crown,
};

const FEATURE_ICONS = {
  Award,
  Scissors,
  HeartHandshake,
  Sofa,
  UserCheck,
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HomePage() {
  const galleryPreview = GALLERY_ITEMS.slice(0, 4);

  return (
    <PageTransition>
      <SEOHead pageKey="home" jsonLd={SALON_JSON_LD} />

      {/* 1. Split-Screen Luxury Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-light-bg via-white to-white">
        {/* Subtle organic botanical blur accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-secondary/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-primary/25 blur-3xl"
        />

        <div className="container-salon relative grid min-h-[calc(100vh-5rem)] items-center gap-12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-primary/50 bg-secondary/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-dark-green"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Erode, Tamil Nadu</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl xl:text-[4.15rem]"
            >
              YOUR STYLE.
              <span className="mt-1 block italic font-medium text-dark-green">
                YOUR IDENTITY.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="max-w-xl text-base font-medium leading-relaxed text-ink/85 sm:text-lg"
            >
              Experience premium men&apos;s grooming and discover a style that defines you.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="max-w-lg text-sm leading-7 text-muted-ink sm:text-[15px]"
            >
              Welcome to DETOX MENS SALON, where professional grooming meets modern style. Refresh
              your appearance and experience grooming with confidence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link to="/book" className="btn-primary">
                <CalendarCheck className="h-4 w-4" />
                <span>Book Your Slot</span>
              </Link>
              <Link to="/gallery" className="btn-secondary">
                <span>Explore Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {/* Minimal Trust Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-7 text-xs font-medium text-muted-ink"
            >
              <span className="inline-flex items-center gap-2">
                <Scissors className="h-4 w-4 text-dark-green" />
                Modern Fades &amp; Classic Cuts
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-dark-green" />
                WhatsApp Slot Confirmation
              </span>
            </motion.div>
          </div>

          {/* Right Large Feature Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Soft sage frame offset */}
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -right-5 hidden h-full w-full rounded-[2rem] border border-primary/50 bg-secondary/45 sm:block"
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-light-bg shadow-elevated aspect-[4/5] max-h-[640px] w-full">
                <img
                  src="/images/hero-haircut.jpg"
                  alt="Professional barber delivering a precision modern taper fade haircut at DETOX MENS SALON in Erode"
                  className="h-full w-full object-cover object-center hero-image-drift"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/45 via-ink/10 to-transparent" />
              </div>

              {/* Subtle Floating Brand Card */}
              <div className="absolute -bottom-4 left-4 right-4 sm:right-auto sm:left-6 sm:-bottom-6 flex items-center gap-3.5 rounded-2xl border border-border bg-white/95 px-5 py-4 shadow-card backdrop-blur-md">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-[#1E1E1E] p-1">
                  <img
                    src="/images/detox-logo-original.jpg"
                    alt="DETOX MENS SALON emblem"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="leading-snug">
                  <p className="font-heading text-sm font-semibold text-ink">
                    {SALON_INFO.tagline}
                  </p>
                  <p className="text-[11px] font-medium text-dark-green">
                    {SALON_INFO.addressLine1}, Erode
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Welcome Section */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="container-salon">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-6 order-2 lg:order-1"
            >
              <div className="overflow-hidden rounded-[1.75rem] border border-border bg-light-bg shadow-card aspect-[16/10]">
                <img
                  src="/images/salon-interior.jpg"
                  alt="Calm modern minimalist luxury interior of DETOX MENS SALON in Erode"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-smooth hover:scale-105"
                />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={1}
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-6 order-1 lg:order-2 space-y-6"
            >
              <span className="section-eyebrow">
                <span className="h-px w-8 bg-dark-green/40" />
                Welcome
              </span>
              <h2 className="section-title">WELCOME TO DETOX MENS SALON</h2>
              <p className="text-[15px] leading-8 text-muted-ink">
                Step into a modern grooming experience where style meets comfort. Discover
                professional grooming services designed to give you a fresh and confident look.
              </p>
              <p className="text-sm leading-7 text-muted-ink">
                Located in the heart of Erode on Akilmedu 4th Street, Sait Colony, our studio pairs
                clean minimalism with attentive personal care—so every haircut, beard trim, hair spa
                or facial leaves you feeling genuinely refreshed.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link to="/about" className="btn-soft">
                  <span>Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SALON_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-dark-green hover:underline underline-offset-4"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Get Directions</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Services Preview */}
      <section className="bg-light-bg py-20 sm:py-24 border-y border-border">
        <div className="container-salon">
          <div className="mx-auto max-w-2xl text-center space-y-4 mb-14">
            <span className="section-eyebrow justify-center">
              <span className="h-px w-6 bg-dark-green/40" />
              Tailored Grooming
              <span className="h-px w-6 bg-dark-green/40" />
            </span>
            <h2 className="section-title">OUR GROOMING SERVICES</h2>
            <p className="text-sm leading-7 text-muted-ink sm:text-[15px]">
              Refined everyday grooming crafted around precision, hygiene and your personal sense of
              style in Erode.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[service.icon] || Scissors;
              return (
                <motion.article
                  key={service.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  custom={index % 3}
                  viewport={{ once: true, amount: 0.2 }}
                  className="editorial-card group flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary/40">
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      className={`h-full w-full object-cover ${service.imagePosition || 'object-center'} transition-transform duration-700 ease-smooth group-hover:scale-105`}
                    />
                    <div className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/90 text-dark-green shadow-soft backdrop-blur-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-dark-green">
                      {service.shortLabel}
                    </span>
                    <h3 className="mt-2 font-heading text-xl font-semibold text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-muted-ink">
                      {service.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-secondary/65 px-3 py-1 text-[11px] font-medium text-dark-green"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/book"
                      className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-dark-green transition-colors group-hover:text-deep-green"
                    >
                      <span>Book Service</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Detox */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="container-salon">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="lg:col-span-4 space-y-5 lg:sticky lg:top-28"
            >
              <span className="section-eyebrow">
                <span className="h-px w-8 bg-dark-green/40" />
                The Detox Standard
              </span>
              <h2 className="section-title">WHY CHOOSE DETOX?</h2>
              <p className="text-sm leading-7 text-muted-ink sm:text-[15px]">
                Thoughtful men&apos;s grooming goes beyond a quick trim. Every visit is designed to
                feel calm, hygienic and tailored exclusively to you.
              </p>
              <div className="pt-2">
                <Link to="/book" className="btn-primary">
                  <span>Reserve Your Visit</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-8 grid gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_FEATURES.map((feature, index) => {
                const Icon = FEATURE_ICONS[feature.icon] || Award;
                const isWide = index === WHY_CHOOSE_FEATURES.length - 1;
                return (
                  <motion.div
                    key={feature.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    custom={index * 0.6}
                    viewport={{ once: true, amount: 0.2 }}
                    className={`rounded-[1.25rem] border border-border bg-light-bg/70 p-7 transition-all duration-300 hover:border-primary/60 hover:bg-secondary/35 hover:shadow-soft ${
                      isWide ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-dark-green shadow-soft border border-border">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-semibold text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-muted-ink">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Gallery Preview */}
      <section className="bg-light-bg py-20 sm:py-24 border-y border-border">
        <div className="container-salon">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end mb-12">
            <div className="space-y-3 max-w-xl">
              <span className="section-eyebrow">
                <span className="h-px w-8 bg-dark-green/40" />
                Style Lookbook
              </span>
              <h2 className="section-title">STYLE THAT SPEAKS</h2>
              <p className="text-sm leading-7 text-muted-ink sm:text-[15px]">
                Explore our grooming styles and salon atmosphere.
              </p>
            </div>
            <Link to="/gallery" className="btn-secondary shrink-0 self-start sm:self-auto">
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {galleryPreview.map((item, idx) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={idx * 0.6}
                viewport={{ once: true, amount: 0.2 }}
              >
                <Link
                  to="/gallery"
                  className="group relative block overflow-hidden rounded-[1.25rem] border border-border bg-white shadow-soft aspect-[3/4]"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-[center_22%] transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-heading text-lg font-medium leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Reviews Preview (Strictly genuine Google Business Profile link — no fabricated reviews) */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="container-salon">
          <div className="rounded-[2rem] border border-border bg-gradient-to-br from-light-bg via-white to-secondary/45 p-8 sm:p-12 lg:p-14 shadow-soft">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <span className="section-eyebrow">
                  <span className="h-px w-8 bg-dark-green/40" />
                  Google Reviews
                </span>
                <h2 className="section-title">WHAT OUR CUSTOMERS SAY</h2>
                <p className="max-w-xl text-[15px] leading-7 text-muted-ink">
                  Discover genuine customer experiences directly on our official Google Business
                  Profile. We believe in transparent, verified feedback from real visitors in Erode
                  — never fabricated testimonials.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link to="/reviews" className="btn-primary">
                    <span>Read All Reviews</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={SALON_INFO.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Google Business Profile</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[1.5rem] border border-border bg-white p-7 shadow-card text-center space-y-4">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-dark-green">
                    <MessageSquareHeart className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-ink">
                    Verified Feedback Only
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-ink">
                    Tap below to view real Google ratings, customer reviews and photos shared by
                    guests visiting {SALON_INFO.name} in Erode.
                  </p>
                  <div className="pt-1 border-t border-border">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-dark-green">
                      Official Listing • Erode, Tamil Nadu
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final Booking CTA */}
      <section className="pb-20 sm:pb-24 bg-white">
        <div className="container-salon">
          <div className="relative overflow-hidden rounded-[2rem] bg-deep-green px-7 py-14 text-center text-white shadow-elevated sm:px-14 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                Quick WhatsApp Booking
              </span>
              <h2 className="font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                READY FOR A FRESH LOOK?
              </h2>
              <p className="mx-auto max-w-xl text-sm leading-7 text-white/80 sm:text-[15px]">
                Book your appointment today and experience DETOX MENS SALON in Erode. Choose your
                preferred date, time and service in under a minute.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-deep-green transition-all duration-300 hover:bg-secondary hover:shadow-card active:scale-[0.98]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Book Your Slot</span>
                </Link>
                <a
                  href={`tel:+91${SALON_INFO.contactNumber}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/15"
                >
                  <span>Call {SALON_INFO.contactNumber}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
