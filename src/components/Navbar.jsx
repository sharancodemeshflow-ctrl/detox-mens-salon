import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, CalendarCheck, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS, SALON_INFO } from '../data/salonData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const regularLinks = NAV_LINKS.filter((item) => item.path !== '/book');

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-border bg-white/95 shadow-soft backdrop-blur-md'
            : 'border-b border-border/60 bg-white/90 backdrop-blur-sm'
        }`}
      >
        <div className="container-salon flex h-20 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            to="/"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg"
            aria-label="DETOX MENS SALON Home"
          >
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:gap-1">
            {regularLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-[12px] font-medium uppercase tracking-[0.15em] transition-colors duration-200 ${
                    isActive ? 'text-dark-green font-semibold' : 'text-muted-ink hover:text-dark-green'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-dark-green"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex lg:items-center lg:gap-4">
            <a
              href={`tel:+91${SALON_INFO.contactNumber}`}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-muted-ink transition-colors hover:text-dark-green"
            >
              <Phone className="h-3.5 w-3.5 text-dark-green" />
              <span>{SALON_INFO.contactNumber}</span>
            </a>
            <Link
              to="/book"
              className="btn-primary py-2.5 px-5 text-[11px]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Book a Slot</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-dark-green px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-deep-green"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              Book
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-light-bg text-dark-green transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
              className="fixed right-0 top-0 z-50 flex h-full w-[min(86vw,340px)] flex-col justify-between bg-white px-6 py-6 shadow-elevated lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border pb-5">
                  <BrandLogo compact />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink hover:bg-light-bg"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium uppercase tracking-[0.14em] transition-all ${
                          isActive
                            ? 'bg-secondary/80 text-dark-green font-semibold'
                            : 'text-ink hover:bg-light-bg hover:text-dark-green'
                        }`
                      }
                    >
                      <span>{item.name}</span>
                      {item.path === '/book' && <CalendarCheck className="h-4 w-4 text-dark-green" />}
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="border-t border-border pt-5 space-y-3">
                <p className="text-xs font-medium text-muted-ink">
                  {SALON_INFO.tagline}
                </p>
                <a
                  href={`tel:+91${SALON_INFO.contactNumber}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-border bg-light-bg px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-dark-green"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {SALON_INFO.contactNumberFormatted}</span>
                </a>
                <Link to="/book" className="btn-primary w-full">
                  <CalendarCheck className="h-4 w-4" />
                  <span>Book Your Slot</span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
