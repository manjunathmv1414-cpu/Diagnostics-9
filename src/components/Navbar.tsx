import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import { Link, useRouter } from '../router/RouterContext';
import { CENTRE_INFO } from '../data/diagnosticsData';
import { KlaraLogo } from './ScientificGraphics';

const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Diagnostics', to: '/diagnostics' },
  { label: 'Departments', to: '/departments' },
  { label: 'Health Packages', to: '/health-packages' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { path } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  return (
    <>
      {/* Slim Top Information Strip (desktop only to keep mobile sticky height well under 15%) */}
      <div className="hidden border-b border-[#E9EBE5] bg-[#F8F9F6] text-[#404040] lg:block">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2 text-[12px]">
          <div className="flex items-center gap-6">
            <a
              href={CENTRE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono text-black hover:underline whitespace-nowrap shrink-0"
            >
              <Phone className="h-3.5 w-3.5 text-[#202E07]" />
              <span>{CENTRE_INFO.phoneDisplay}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 text-[#202E07]" />
              <span>{CENTRE_INFO.hoursShort}</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="h-3.5 w-3.5 text-[#202E07]" />
              <span>{CENTRE_INFO.addressLine1}, {CENTRE_INFO.addressLine2}</span>
            </span>
            <Link
              to="/patient-information"
              className="text-black underline-offset-4 hover:underline whitespace-nowrap shrink-0"
            >
              Patient Preparation
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Medical Navigation */}
      <header
        className={`sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-sm transition-colors duration-200 ${
          scrolled ? 'border-[#E9EBE5] shadow-[0_1px_12px_rgba(0,0,0,0.04)]' : 'border-[#E9EBE5]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-6">
          {/* Left: Brand Logo */}
          <Link to="/" aria-label="Klara Diagnostics Home" className="shrink-0">
            <KlaraLogo variant="dark" />
          </Link>

          {/* Centre: Clean Editorial Single-Line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 xl:gap-7 lg:flex"
          >
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-black' : 'text-[#404040] hover:text-black'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#202E07]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Primary Appointment CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book-appointment"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-sm bg-[#D6F1A7] px-4 py-2.5 text-[13px] font-semibold text-black transition-colors duration-150 hover:bg-[#c6e88c] whitespace-nowrap shrink-0"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E9EBE5] text-black transition-colors hover:bg-[#F8F9F6] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E9EBE5] bg-white px-5 pb-6 pt-4 lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E9EBE5]">
              {PRIMARY_NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center justify-between py-3 text-[15px] font-medium ${
                    isActive(item.to) ? 'text-[#202E07]' : 'text-black'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive(item.to) && (
                    <span className="h-2 w-2 rounded-full bg-[#202E07]" aria-hidden="true" />
                  )}
                </Link>
              ))}
              <Link
                to="/facilities"
                className="flex items-center justify-between py-3 text-[15px] font-medium text-[#404040]"
              >
                <span>Our Facilities</span>
              </Link>
              <Link
                to="/patient-information"
                className="flex items-center justify-between py-3 text-[15px] font-medium text-[#404040]"
              >
                <span>Patient Information</span>
              </Link>
              <Link
                to="/faqs"
                className="flex items-center justify-between py-3 text-[15px] font-medium text-[#404040]"
              >
                <span>FAQs</span>
              </Link>
            </nav>

            <div className="mt-5 space-y-3 border-t border-[#E9EBE5] pt-4 text-[13px] text-[#404040]">
              <a
                href={CENTRE_INFO.phoneHref}
                className="flex items-center gap-2 font-mono text-black"
              >
                <Phone className="h-4 w-4 text-[#202E07]" />
                <span>{CENTRE_INFO.phoneDisplay}</span>
              </a>
              <p className="text-xs leading-relaxed">{CENTRE_INFO.hoursShort}</p>
              <Link
                to="/book-appointment"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
