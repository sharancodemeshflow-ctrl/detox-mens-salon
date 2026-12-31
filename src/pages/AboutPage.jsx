import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Eye,
  Target,
  Award,
  Scissors,
  HeartHandshake,
  Sofa,
  UserCheck,
  MapPin,
  ArrowRight,
  CalendarCheck,
  ExternalLink,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEOHead from '../components/SEOHead';
import { SALON_INFO, SALON_JSON_LD, WHY_CHOOSE_FEATURES } from '../data/salonData';

const FEATURE_ICONS = {
  Award,
  Scissors,
  HeartHandshake,
  Sofa,
  UserCheck,
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function AboutPage() {
  return (
    <PageTransition>
      <SEOHead pageKey="about" jsonLd={SALON_JSON_LD} />

      {/* Editorial Page Header */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-light-bg to-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-secondary/80 blur-3xl"
        />
        <div className="container-salon relative text-center max-w-3xl mx-auto space-y-5">
          <span className="section-eyebrow justify-center">
            <span className="h-px w-8 bg-dark-green/40" />
            Our Identity
            <span className="h-px w-8 bg-dark-green/40" />
          </span>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            ABOUT DETOX MENS SALON
          </h1>
          <p className="font-heading text-xl italic text-dark-green sm:text-2xl">
            More Than a Haircut. It&apos;s Your Style.
          </p>
          <p className="text-sm leading-7 text-muted-ink sm:text-[15px]">
            Dedicated to calm, professional men&apos;s grooming on Akilmedu 4th Street, Sait Colony,
            Erode, Tamil Nadu.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container-salon grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="section-eyebrow">
              <span className="h-px w-8 bg-dark-green/40" />
              Our Story
            </span>
            <h2 className="section-title">OUR STORY</h2>
            <p className="text-[15px] leading-8 text-muted-ink">
              DETOX MENS SALON was created with a simple purpose: to give men in Erode a calm,
              hygienic and contemporary space where grooming feels refreshing rather than rushed.
            </p>
            <p className="text-sm leading-7 text-muted-ink">
              Whether you are visiting for a precision fade haircut, sculpted beard styling, a
              restorative hair spa, facial care or natural hair colouring, our focus remains the
              same—careful attention to detail, genuine comfort and a finish that helps you step out
              with confidence.
            </p>

            {/* Official Logo Card */}
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-light-bg p-4 max-w-md">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#1E1E1E] p-1.5 shadow-soft">
                <img
                  src="/images/detox-logo-original.jpg"
                  alt="Official DETOX MENS SALON logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-xs leading-relaxed">
                <p className="font-heading text-base font-semibold text-ink">{SALON_INFO.name}</p>
                <p className="text-muted-ink">{SALON_INFO.subtitle}</p>
                <p className="mt-0.5 inline-flex items-center gap-1 font-medium text-dark-green">
                  <MapPin className="h-3.5 w-3.5" />
                  {SALON_INFO.addressLine1}, Erode
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-6 grid gap-5 sm:grid-cols-2"
          >
            <div className="overflow-hidden rounded-[1.5rem] border border-border shadow-card aspect-[3/4]">
              <img
                src="/images/hero-haircut.jpg"
                alt="Barber crafting a modern fade haircut at DETOX MENS SALON Erode"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="overflow-hidden rounded-[1.5rem] border border-border shadow-card aspect-[3/4] sm:mt-10">
              <img
                src="/images/beard-portrait.jpg"
                alt="Refined men's beard styling and classic hair cut in Erode"
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Vision & Our Mission */}
      <section className="border-y border-border bg-light-bg py-20">
        <div className="container-salon grid gap-8 md:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="editorial-card p-8 sm:p-10 space-y-5"
          >
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-dark-green">
              <Eye className="h-6 w-6" />
            </div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-dark-green">
              Looking Ahead
            </span>
            <h2 className="font-heading text-3xl font-semibold text-ink">OUR VISION</h2>
            <p className="text-[15px] leading-8 text-muted-ink">
              To be Erode&apos;s most trusted destination for thoughtful, modern men&apos;s
              grooming—recognized for quality craftsmanship, serene hospitality and styles that
              elevate everyday confidence.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true, amount: 0.25 }}
            className="editorial-card p-8 sm:p-10 space-y-5"
          >
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-dark-green">
              <Target className="h-6 w-6" />
            </div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-dark-green">
              Every Single Visit
            </span>
            <h2 className="font-heading text-3xl font-semibold text-ink">OUR MISSION</h2>
            <p className="text-[15px] leading-8 text-muted-ink">
              To deliver professional grooming services rooted in customer satisfaction, modern
              technique and clean care—listening to every client closely and crafting looks that
              suit their individual personality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Salon Environment Wide Feature */}
      <section className="py-20 bg-white">
        <div className="container-salon space-y-12">
          <div className="overflow-hidden rounded-[2rem] border border-border shadow-card aspect-[16/8]">
            <img
              src="/images/salon-interior.jpg"
              alt="Clean modern minimalist men's salon environment in Erode"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mx-auto max-w-2xl text-center space-y-3">
            <span className="section-eyebrow justify-center">
              <span className="h-px w-6 bg-dark-green/40" />
              Why Choose Us
              <span className="h-px w-6 bg-dark-green/40" />
            </span>
            <h2 className="section-title">WHY CHOOSE US</h2>
            <p className="text-sm leading-7 text-muted-ink sm:text-[15px]">
              A welcoming grooming atmosphere built around care, cleanliness and modern style.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FEATURES.map((item, idx) => {
              const Icon = FEATURE_ICONS[item.icon] || Award;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  custom={idx * 0.5}
                  viewport={{ once: true, amount: 0.2 }}
                  className="rounded-[1.25rem] border border-border bg-light-bg/70 p-7 transition-all duration-300 hover:border-primary/60 hover:shadow-soft"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-border text-dark-green shadow-soft">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-ink">{item.description}</p>
                </motion.div>
              );
            })}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              custom={2.5}
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col justify-between rounded-[1.25rem] bg-deep-green p-7 text-white shadow-card"
            >
              <div>
                <h3 className="font-heading text-xl font-semibold">Visit Us in Erode</h3>
                <p className="mt-2 text-sm leading-7 text-white/75">
                  {SALON_INFO.addressLine1}
                  <br />
                  {SALON_INFO.addressLine2}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SALON_INFO.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary hover:text-secondary"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Google Profile
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-20 bg-white">
        <div className="container-salon">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2rem] border border-border bg-secondary/50 p-10 text-center sm:flex-row sm:text-left">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
                Experience {SALON_INFO.name}
              </h2>
              <p className="text-sm leading-7 text-muted-ink">
                Reserve your preferred haircut, beard styling or grooming slot in Erode via WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/book" className="btn-primary">
                <CalendarCheck className="h-4 w-4" />
                <span>Book a Slot</span>
              </Link>
              <Link to="/gallery" className="btn-secondary">
                <span>Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
