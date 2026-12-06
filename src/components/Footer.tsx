import React from 'react';
import { Phone, Mail, MapPin, Clock, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from '../router/RouterContext';
import { CENTRE_INFO, DIAGNOSTIC_SERVICES, DEPARTMENTS, HEALTH_PACKAGES } from '../data/diagnosticsData';
import { KlaraLogo } from './ScientificGraphics';

export const Footer: React.FC = () => {
  return (
    <footer className="dark-surface bg-black text-white">
      <div className="mx-auto max-w-[1400px] px-4 pt-16 pb-10 sm:px-6 lg:pt-20">
        {/* Top Row: Brand & Quick Direct Actions */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#404040]/60 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" aria-label="Klara Diagnostics Home">
              <KlaraLogo variant="light" />
            </Link>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#A6AAA0]">
              A multi-speciality diagnostics centre combining clinical blood laboratory services,
              ultrasound, digital X-ray, cardiac ECG &amp; TMT assessments, preventive health
              packages, and coordinated doctor consultations.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c] whitespace-nowrap"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={CENTRE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-[#404040] px-4 py-2.5 font-mono text-xs text-white transition-colors hover:border-[#D6F1A7] hover:text-[#D6F1A7] whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5 text-[#D6F1A7]" />
                <span>{CENTRE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Interactive Location & Google Maps Integration Panel */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 rounded-sm border border-[#404040]/70 bg-[#191919] p-6 sm:grid-cols-2">
              <div className="space-y-4">
                <p className="font-mono text-xs tracking-wide text-[#D6F1A7]">Centre Location &amp; Hours</p>
                <div className="flex items-start gap-3 text-sm text-white/90">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D6F1A7]" />
                  <div>
                    <p>{CENTRE_INFO.addressLine1}</p>
                    <p className="text-[#A6AAA0]">{CENTRE_INFO.addressLine2}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#A6AAA0]">{CENTRE_INFO.coordinates}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm text-white/90">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D6F1A7]" />
                  <div className="space-y-1 text-xs text-[#A6AAA0]">
                    {CENTRE_INFO.hoursDetailed.map((row) => (
                      <p key={row.days}>
                        <span className="text-white">{row.days}:</span> {row.time}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 shrink-0 text-[#D6F1A7]" />
                  <a
                    href={`mailto:${CENTRE_INFO.email}`}
                    className="text-sm text-white/90 hover:text-[#D6F1A7] transition-colors"
                  >
                    {CENTRE_INFO.email}
                  </a>
                </div>
              </div>

              {/* Stylized Architectural Map Plate + Real Google Maps Directions Link */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#404040]/80 bg-[#0d1106] p-4">
                <svg
                  viewBox="0 0 260 140"
                  className="absolute inset-0 h-full w-full opacity-45"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M0 30 H260 M0 74 H260 M0 112 H260 M45 0 V140 M120 0 V140 M198 0 V140" stroke="#404040" strokeWidth="1" />
                  <path d="M10 130 L120 74 L250 18" stroke="#D6F1A7" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="120" cy="74" r="14" fill="#202E07" stroke="#D6F1A7" strokeWidth="1.5" />
                  <circle cx="120" cy="74" r="4" fill="#D6F1A7" />
                </svg>
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#D6F1A7]">Indiranagar · Bengaluru</span>
                  <span className="font-mono text-[11px] text-[#A6AAA0]">Parking Available</span>
                </div>
                <div className="relative z-10 mt-14">
                  <a
                    href={CENTRE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm bg-white/10 px-3 py-2 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:bg-[#D6F1A7] hover:text-black"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: Structured Site Directory */}
        <div className="grid grid-cols-2 gap-8 border-b border-[#404040]/60 py-12 md:grid-cols-4">
          <div>
            <h3 className="font-display text-sm font-semibold text-white">Diagnostic Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A6AAA0]">
              {DIAGNOSTIC_SERVICES.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link to={service.path} className="transition-colors hover:text-[#D6F1A7]">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/diagnostics" className="transition-colors hover:text-[#D6F1A7]">
                  All Diagnostic Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Departments</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A6AAA0]">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.slug}>
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="transition-colors hover:text-[#D6F1A7]"
                  >
                    {dept.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/doctors" className="transition-colors hover:text-[#D6F1A7]">
                  Doctor Consultations
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Health Packages</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A6AAA0]">
              {HEALTH_PACKAGES.map((pkg) => (
                <li key={pkg.slug}>
                  <Link
                    to={`/health-packages/${pkg.slug}`}
                    className="transition-colors hover:text-[#D6F1A7]"
                  >
                    {pkg.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Patient Information</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A6AAA0]">
              <li>
                <Link to="/patient-information" className="transition-colors hover:text-[#D6F1A7]">
                  Preparation Guidelines
                </Link>
              </li>
              <li>
                <Link
                  to="/patient-information/fasting-instructions"
                  className="transition-colors hover:text-[#D6F1A7]"
                >
                  Fasting Instructions
                </Link>
              </li>
              <li>
                <Link
                  to="/patient-information/report-collection-process"
                  className="transition-colors hover:text-[#D6F1A7]"
                >
                  Report Collection
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="transition-colors hover:text-[#D6F1A7]">
                  Our Facilities
                </Link>
              </li>
              <li>
                <Link to="/blog" className="transition-colors hover:text-[#D6F1A7]">
                  Health Insights
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="transition-colors hover:text-[#D6F1A7]">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#D6F1A7]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#D6F1A7]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row: Legal, Medical Educational Notice & Social Links */}
        <div className="flex flex-col gap-4 pt-8 text-xs text-[#A6AAA0] md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>&copy; {new Date().getFullYear()} {CENTRE_INFO.brandName}. All rights reserved.</p>
            <p className="text-[11px] text-[#A6AAA0]/80">
              Website content is provided for patient education and service discovery only and does
              not constitute medical diagnosis or clinical advice.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#D6F1A7]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#D6F1A7]">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true" className="text-[#404040]">·</span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#D6F1A7]"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#D6F1A7]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
