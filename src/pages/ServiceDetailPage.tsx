import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight, Check, Clock, Calendar, AlertCircle } from 'lucide-react';
import { Link } from '../router/RouterContext';
import {
  DIAGNOSTIC_SERVICES,
  BLOOD_LAB_CATEGORIES,
  DiagnosticServiceItem,
} from '../data/diagnosticsData';
import {
  AnimatedEcgWaveform,
  CellularClusterGraphic,
  UltrasoundWaveGraphic,
  RadiologyGridOverlay,
  ResilientImage,
} from '../components/ScientificGraphics';

export const DiagnosticsOverviewPage: React.FC = () => {
  return (
    <main className="bg-white">
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <p className="font-mono text-xs text-[#202E07]">Diagnostic Services Directory</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            Clinical diagnostics structured around clarity and patient comfort.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#404040]">
            Explore our core laboratory, medical imaging, cardiac assessment, preventive health
            packages, and consultation services. Select any modality to view test lists,
            preparation instructions, and booking options.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] space-y-12 px-4 sm:px-6">
          {DIAGNOSTIC_SERVICES.map((svc, index) => (
            <div
              key={svc.id}
              className="grid grid-cols-1 gap-8 border-b border-[#E9EBE5] pb-12 lg:grid-cols-12 lg:items-center"
            >
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="overflow-hidden rounded-sm border border-[#E9EBE5] bg-[#F8F9F6]">
                  <ResilientImage
                    src={svc.image}
                    alt={svc.imageAlt}
                    className="h-64 w-full object-cover sm:h-72"
                  />
                </div>
              </div>
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="font-mono text-xs text-[#202E07] tabular-nums">
                  {svc.number} · {svc.categoryTag}
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-black sm:text-3xl">
                  {svc.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#404040]">{svc.detailIntro}</p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-[#404040]">
                  <span>Duration: {svc.typicalDuration}</span>
                  <span>·</span>
                  <span>{svc.appointmentRequired}</span>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    to={svc.path}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
                  >
                    <span>Explore {svc.shortTitle}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/book-appointment"
                    prefill={{ service: svc.shortTitle === 'Departments & Doctors' ? 'Doctor Consultation' : svc.shortTitle }}
                    className="text-sm font-medium text-black underline underline-offset-4 hover:text-[#202E07]"
                  >
                    Book appointment
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

/* ============================================================================
   DISTINCT SERVICE DETAIL PAGES (Tailored Layout Per Modality)
   ============================================================================ */

const RelatedAndFaqs: React.FC<{ service: DiagnosticServiceItem; bookingServiceName: string }> = ({
  service,
  bookingServiceName,
}) => {
  const related = DIAGNOSTIC_SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <>
      {/* Preparation & FAQs */}
      <section className="border-t border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#202E07]">Patient Preparation</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-black sm:text-3xl">
              Preparing for your {service.shortTitle} visit.
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-[#404040]">
              {service.preparationSteps.map((step) => (
                <li key={step} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-[#404040]">
              Always follow any specific preparation instructions advised by your referring doctor.
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#202E07]">Common Questions</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-black sm:text-3xl">
              {service.shortTitle} FAQs
            </h2>
            <div className="mt-6 divide-y divide-[#E9EBE5] border-y border-[#E9EBE5] bg-white">
              {service.faqs.map((faq) => (
                <div key={faq.q} className="p-5 sm:p-6">
                  <h3 className="font-display text-base font-semibold text-black">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#404040]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services + Conversion */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E9EBE5] pb-6">
            <div>
              <p className="font-mono text-xs text-[#202E07]">Related Diagnostic Services</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-black">
                Continue exploring our centre.
              </h2>
            </div>
            <Link
              to="/book-appointment"
              prefill={{ service: bookingServiceName }}
              className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
            >
              <span>Book {service.shortTitle}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="group rounded-sm border border-[#E9EBE5] p-6 transition-colors hover:border-[#202E07] hover:bg-[#F8F9F6]"
              >
                <span className="font-mono text-xs text-[#202E07]">{item.number} · {item.categoryTag}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-black">{item.title}</h3>
                <p className="mt-2 text-sm text-[#404040]">{item.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-black group-hover:text-[#202E07]">
                  <span>View service</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export const BloodLaboratoryPage: React.FC = () => {
  const service = DIAGNOSTIC_SERVICES[0];
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const categoriesToDisplay =
    selectedCat === 'all'
      ? BLOOD_LAB_CATEGORIES
      : BLOOD_LAB_CATEGORIES.filter((c) => c.id === selectedCat);

  return (
    <main className="bg-white">
      {/* Editorial Light-Lab Hero */}
      <section className="border-b border-[#E9EBE5] bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#202E07]">01 · Clinical Pathology &amp; Laboratory</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
              Blood Laboratory Services
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#404040]">{service.detailIntro}</p>
            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#E9EBE5] py-4 text-xs text-[#404040]">
              <div>
                <span className="font-mono text-[#202E07]">Sample Collection</span>
                <p className="mt-1 font-medium text-black">{service.typicalDuration}</p>
              </div>
              <div>
                <span className="font-mono text-[#202E07]">Scheduling</span>
                <p className="mt-1 font-medium text-black">Walk-in &amp; Morning Slots</p>
              </div>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/book-appointment"
                prefill={{ service: 'Blood Laboratory' }}
                className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black hover:bg-[#c6e88c]"
              >
                <span>Book a Blood Test</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/patient-information/fasting-instructions"
                className="inline-flex items-center gap-2 rounded-sm border border-black px-5 py-3.5 text-sm font-medium text-black hover:bg-black hover:text-white"
              >
                <span>Fasting Guidelines</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#E9EBE5] sm:col-span-8">
              <ResilientImage
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                className="h-72 w-full object-cover sm:h-full"
              />
            </div>
            <div className="flex flex-col justify-between rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-4 sm:col-span-4">
              <span className="font-mono text-[11px] text-[#202E07]">Specimen Science</span>
              <CellularClusterGraphic className="my-4 h-auto w-full" />
              <p className="text-xs text-[#404040]">
                Barcoded sample tracking from phlebotomy through verified reporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Blood Test Catalogue */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs text-[#202E07]">Available Laboratory Categories</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-black">
                Tests &amp; investigations directory
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCat('all')}
                className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedCat === 'all'
                    ? 'bg-[#202E07] text-[#D6F1A7]'
                    : 'bg-[#F8F9F6] text-[#404040] hover:bg-[#EDF3E4]'
                }`}
              >
                All Categories
              </button>
              {BLOOD_LAB_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCat(cat.id)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selectedCat === cat.id
                      ? 'bg-[#202E07] text-[#D6F1A7]'
                      : 'bg-[#F8F9F6] text-[#404040] hover:bg-[#EDF3E4]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 space-y-10">
            {categoriesToDisplay.map((cat) => (
              <div key={cat.id} className="rounded-sm border border-[#E9EBE5] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E9EBE5] pb-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-black">{cat.label}</h3>
                    <p className="mt-1 text-sm text-[#404040]">{cat.description}</p>
                  </div>
                  <span className="font-mono text-xs text-[#202E07]">{cat.fastingNote}</span>
                </div>
                <div className="mt-2 divide-y divide-[#E9EBE5]">
                  {cat.tests.map((test) => (
                    <div
                      key={test.name}
                      className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-center"
                    >
                      <p className="font-display text-sm font-semibold text-black sm:col-span-4">
                        {test.name}
                      </p>
                      <p className="text-sm text-[#404040] sm:col-span-5">{test.focus}</p>
                      <p className="font-mono text-xs text-[#202E07] sm:col-span-3 sm:text-right">
                        Fasting: {test.fasting}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedAndFaqs service={service} bookingServiceName="Blood Laboratory" />
    </main>
  );
};

export const UltrasoundServicePage: React.FC = () => {
  const service = DIAGNOSTIC_SERVICES[1];
  return (
    <main className="bg-white">
      {/* Acoustic-Themed Soft White Hero */}
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#202E07]">02 · Sonography &amp; Acoustic Imaging</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
              Ultrasound Services
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#404040]">{service.detailIntro}</p>
            <div className="mt-6 flex items-center gap-6 text-xs text-[#404040]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#202E07]" />
                {service.typicalDuration}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#202E07]" />
                Prior Appointment Recommended
              </span>
            </div>
            <Link
              to="/book-appointment"
              prefill={{ service: 'Ultrasound' }}
              className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black hover:bg-[#c6e88c]"
            >
              <span>Schedule Ultrasound Scan</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-[#E9EBE5]">
              <ResilientImage
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                className="h-80 w-full object-cover sm:h-[430px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Acoustic Diagram + Available Studies */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="rounded-sm border border-[#E9EBE5] bg-[#EDF3E4]/60 p-7">
              <p className="font-mono text-xs text-[#202E07]">Radiation-Free Visualisation</p>
              <UltrasoundWaveGraphic className="my-6 h-auto w-full" />
              <p className="text-sm leading-relaxed text-[#404040]">
                Ultrasound uses high-frequency acoustic echoes reflected from soft tissues and
                organs—offering gentle, real-time evaluation without ionising radiation.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-2xl font-semibold text-black sm:text-3xl">
              Available ultrasound scanning studies
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.keyOfferings.map((study, idx) => (
                <div
                  key={study.name}
                  className="rounded-sm border border-[#E9EBE5] bg-white p-6"
                >
                  <span className="font-mono text-xs text-[#202E07] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-black">
                    {study.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#404040]">{study.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RelatedAndFaqs service={service} bookingServiceName="Ultrasound" />
    </main>
  );
};

export const XRayServicePage: React.FC = () => {
  const service = DIAGNOSTIC_SERVICES[2];
  return (
    <main className="bg-white">
      {/* High-Contrast Monochrome Dark Radiology Hero */}
      <section className="dark-surface bg-[#191919] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#D6F1A7]">03 · Digital Radiography</p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                X-Ray Imaging Services
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A6AAA0]">
                {service.detailIntro}
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                to="/book-appointment"
                prefill={{ service: 'X-Ray' }}
                className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black hover:bg-[#c6e88c]"
              >
                <span>Book Digital X-Ray</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative mt-10 overflow-hidden rounded-sm border border-[#404040]">
            <ResilientImage
              src={service.image}
              alt={service.imageAlt}
              loading="eager"
              className="h-72 w-full object-cover sm:h-[420px]"
            />
            <RadiologyGridOverlay className="pointer-events-none absolute inset-0 h-full w-full opacity-75" />
          </div>
        </div>
      </section>

      {/* Structured Radiology Studies + Safety Notice */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#202E07]">Radiographic Studies</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-black">
              Regions imaged in our X-Ray suite
            </h2>
            <div className="mt-6 divide-y divide-[#E9EBE5] border-y border-[#E9EBE5]">
              {service.keyOfferings.map((item) => (
                <div key={item.name} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                  <h3 className="font-display text-base font-semibold text-black sm:col-span-5">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#404040] sm:col-span-7">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-sm border border-[#202E07]/25 bg-[#EDF3E4]/60 p-7">
              <div className="flex items-center gap-2 font-display text-base font-semibold text-black">
                <AlertCircle className="h-5 w-5 text-[#202E07]" />
                <span>Radiography Safety Notice</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#404040]">
                Digital X-rays are performed strictly upon clinician referral. If you are pregnant
                or think you may be pregnant, always inform the radiographer before entering the
                imaging room.
              </p>
              <p className="mt-4 font-mono text-xs text-[#202E07]">
                Typical Visit: {service.typicalDuration}
              </p>
            </div>
          </div>
        </div>
      </section>

      <RelatedAndFaqs service={service} bookingServiceName="X-Ray" />
    </main>
  );
};

export const EcgServicePage: React.FC = () => {
  const service = DIAGNOSTIC_SERVICES[3];
  const [activeLead, setActiveLead] = useState<'lead-ii' | 'lead-v2' | 'lead-v5'>('lead-ii');

  const LEAD_NOTES = {
    'lead-ii': {
      label: 'Lead II (Inferior Axis)',
      note: 'Commonly referenced for observing atrial P-waves and overall resting sinus rhythm regularity.',
    },
    'lead-v2': {
      label: 'Lead V2 (Precordial Septal)',
      note: 'Positioned across the anterior chest wall to observe septal ventricular depolarisation vectors.',
    },
    'lead-v5': {
      label: 'Lead V5 (Precordial Lateral)',
      note: 'Captures electrical impulses across the lateral left ventricular wall during rest.',
    },
  };

  return (
    <main className="bg-white">
      {/* Interactive Multi-Lead Waveform Hero */}
      <section className="dark-surface bg-black py-16 text-white lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#D6F1A7]">04 · Resting Cardiac Diagnostics</p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                ECG — Electrocardiogram Testing
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#A6AAA0]">{service.detailIntro}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/book-appointment"
                  prefill={{ service: 'ECG' }}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black hover:bg-[#c6e88c]"
                >
                  <span>Book Resting ECG</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/diagnostics/tmt"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#404040] px-5 py-3.5 text-sm font-medium text-white hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
                >
                  <span>Explore TMT Stress Testing</span>
                </Link>
              </div>
            </div>

            <div className="rounded-sm border border-[#404040] bg-[#191919] p-6 sm:p-8 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#404040] pb-4">
                <span className="font-mono text-xs text-[#D6F1A7]">
                  Educational Waveform Preview
                </span>
                <div className="flex gap-1.5">
                  {(['lead-ii', 'lead-v2', 'lead-v5'] as const).map((lead) => (
                    <button
                      key={lead}
                      type="button"
                      onClick={() => setActiveLead(lead)}
                      className={`rounded-sm px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        activeLead === lead
                          ? 'bg-[#D6F1A7] font-semibold text-black'
                          : 'border border-[#404040] text-[#A6AAA0] hover:text-white'
                      }`}
                    >
                      {lead.toUpperCase().replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>
              <div className="my-5">
                <AnimatedEcgWaveform height={130} leadVariant={activeLead} strokeColor="#D6F1A7" />
              </div>
              <p className="font-display text-sm font-medium text-white">
                {LEAD_NOTES[activeLead].label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#A6AAA0]">
                {LEAD_NOTES[activeLead].note} (Illustrative educational graphic only.)
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold text-black">
            What happens during an ECG appointment
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.keyOfferings.map((item, idx) => (
              <div key={item.name} className="rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-7">
                <span className="font-mono text-xs text-[#202E07]">0{idx + 1}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-black">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#404040]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedAndFaqs service={service} bookingServiceName="ECG" />
    </main>
  );
};

export const TmtServicePage: React.FC = () => {
  const service = DIAGNOSTIC_SERVICES[4];
  const stages = [
    {
      stage: 'Stage 01',
      title: 'Pre-Test Clinical Screening',
      detail: 'Resting 12-lead ECG, baseline blood pressure check, and review of physician referral prior to exercise.',
    },
    {
      stage: 'Stage 02',
      title: 'Graduated Treadmill Protocol',
      detail: 'Gentle initial walking pace with incremental adjustments in speed and incline every few minutes under continuous ECG observation.',
    },
    {
      stage: 'Stage 03',
      title: 'Supervised Recovery Observation',
      detail: 'Structured cool-down and resting observation until heart rate and blood pressure trend steadily back towards baseline.',
    },
    {
      stage: 'Stage 04',
      title: 'Clinician Summary & Reporting',
      detail: 'Recorded rhythm strips and physiological response metrics are compiled for your referring physician.',
    },
  ];

  return (
    <main className="bg-white">
      {/* Deep Olive Supervised Cardiac Stress Hero */}
      <section className="dark-surface bg-[#202E07] py-16 text-white lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#D6F1A7]">05 · Cardiac Exercise Stress Testing</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              TMT — Supervised Treadmill Test
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/80">{service.detailIntro}</p>
            <Link
              to="/book-appointment"
              prefill={{ service: 'TMT' }}
              className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black hover:bg-[#c6e88c]"
            >
              <span>Schedule TMT Assessment</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-white/15">
              <ResilientImage
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four-Stage Exercise Protocol Timeline */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <p className="font-mono text-xs text-[#202E07]">How TMT Works</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-black">
            Step-by-step supervised assessment protocol
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stages.map((s) => (
              <div key={s.stage} className="rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-6">
                <span className="font-mono text-xs font-medium text-[#202E07]">{s.stage}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-black">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#404040]">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <RelatedAndFaqs service={service} bookingServiceName="TMT" />
    </main>
  );
};
