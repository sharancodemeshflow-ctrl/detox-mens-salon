import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star,
  ExternalLink,
  PenSquare,
  ShieldCheck,
  MessageSquareQuote,
  CalendarCheck,
  Info,
  Sparkles,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SEOHead from '../components/SEOHead';
import { SALON_INFO, SALON_JSON_LD, EXPERIENCE_PILLARS } from '../data/salonData';

export default function ReviewsPage() {
  const { googleRating, verifiedReviews, googleProfileUrl } = SALON_INFO;
  const hasVerifiedRating =
    googleRating.verified && googleRating.score !== null && googleRating.reviewCount !== null;
  const hasVerifiedReviews = Array.isArray(verifiedReviews) && verifiedReviews.length > 0;

  return (
    <PageTransition>
      <SEOHead pageKey="reviews" jsonLd={SALON_JSON_LD} />

      {/* Header */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-light-bg to-white py-16 sm:py-24">
        <div className="container-salon text-center max-w-3xl mx-auto space-y-5">
          <span className="section-eyebrow justify-center">
            <span className="h-px w-8 bg-dark-green/40" />
            Verified Feedback
            <span className="h-px w-8 bg-dark-green/40" />
          </span>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            CUSTOMER REVIEWS
          </h1>
          <p className="font-heading text-xl italic text-dark-green sm:text-2xl">
            Your Trust. Our Pride.
          </p>
          <p className="text-sm leading-7 text-muted-ink sm:text-[15px]">
            We showcase only authentic customer feedback directly from Google. Zero fabricated
            ratings, zero placeholder reviewer identities.
          </p>
        </div>
      </section>

      {/* Customer Ratings & Google Customer Reviews Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-salon space-y-14">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Customer Ratings Card */}
            <div className="lg:col-span-5 editorial-card p-8 flex flex-col justify-between bg-gradient-to-br from-light-bg to-white">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-dark-green">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Customer Ratings
                </div>

                {hasVerifiedRating ? (
                  <div className="space-y-2">
                    <p className="font-heading text-6xl font-bold text-ink">
                      {googleRating.score.toFixed(1)}
                    </p>
                    <div className="flex items-center gap-1 text-dark-green">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-5 w-5 ${
                            s <= Math.round(googleRating.score)
                              ? 'fill-dark-green text-dark-green'
                              : 'text-border'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-ink">
                      Based on {googleRating.reviewCount} verified Google reviews
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
                      View Live Google Rating
                    </h2>
                    <p className="text-sm leading-7 text-muted-ink">
                      Live Google ratings and review counts are hosted directly on our official
                      Google Business Profile. Connect an authorized Google Places API key or open
                      the profile below to view the latest verified score.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Google Business Profile</span>
                </a>
                <a
                  href={googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full"
                >
                  <PenSquare className="h-4 w-4" />
                  <span>Write a Review</span>
                </a>
              </div>
            </div>

            {/* Google Customer Reviews Feed */}
            <div className="lg:col-span-7 flex flex-col justify-center rounded-[1.5rem] border border-border bg-light-bg/60 p-8 sm:p-10 space-y-6">
              <div className="space-y-2">
                <span className="section-eyebrow">
                  <span className="h-px w-6 bg-dark-green/40" />
                  Google Customer Reviews
                </span>
                <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
                  Customer Feedback
                </h2>
              </div>

              {hasVerifiedReviews ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {verifiedReviews.map((review) => (
                    <motion.article
                      key={review.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl border border-border bg-white p-5 shadow-soft flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-1 text-dark-green">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`h-4 w-4 ${
                                s <= review.rating ? 'fill-dark-green text-dark-green' : 'text-border'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="mt-3 text-sm leading-6 text-ink/90">&ldquo;{review.text}&rdquo;</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs">
                        <span className="font-semibold text-ink">{review.author}</span>
                        <span className="text-muted-ink">{review.date}</span>
                      </div>
                    </motion.article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-dark-green/25 bg-white p-7 sm:p-8 space-y-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-dark-green">
                    <MessageSquareQuote className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-ink">
                    Live Reviews Hosted on Google
                  </h3>
                  <p className="text-sm leading-7 text-muted-ink">
                    Google blocked automated retrieval of live review snippets on this session. To
                    uphold strict authenticity, no synthetic or placeholder reviews are displayed
                    here. Click below to read genuine reviews from Erode customers directly on
                    Google.
                  </p>
                  <div className="flex items-start gap-2.5 rounded-xl bg-light-bg px-4 py-3 text-xs leading-relaxed text-muted-ink">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-dark-green" />
                    <span>
                      Site owner note: Paste verified review exports or connect your authorized
                      Google Places API inside{' '}
                      <code className="font-mono text-dark-green">src/data/salonData.js</code> to
                      render live review cards automatically.
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Service Commitments (honest — not disguised as reviews) */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="section-eyebrow justify-center">
                <Sparkles className="h-3.5 w-3.5" />
                Our Promise
              </span>
              <h2 className="section-title">What Every Visit Stands For</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {EXPERIENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="editorial-card p-7 space-y-3 bg-white"
                >
                  <span className="block h-1 w-10 rounded-full bg-primary" />
                  <h3 className="font-heading text-xl font-semibold text-ink">{pillar.title}</h3>
                  <p className="text-sm leading-7 text-muted-ink">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Write a Review Highlight Card */}
          <div className="rounded-[2rem] bg-deep-green p-8 sm:p-12 text-white flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center shadow-elevated">
            <div className="space-y-3 max-w-xl">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                Write a Review
              </span>
              <h2 className="font-heading text-3xl font-semibold leading-tight">
                Visited {SALON_INFO.name} Recently?
              </h2>
              <p className="text-sm leading-7 text-white/80">
                Your honest feedback helps fellow guests in Erode discover our grooming studio and
                helps us keep improving every detail.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-deep-green transition-colors hover:bg-secondary"
              >
                <PenSquare className="h-4 w-4" />
                <span>Write a Google Review</span>
              </a>
              <Link
                to="/book"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/20"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Book a Slot</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
