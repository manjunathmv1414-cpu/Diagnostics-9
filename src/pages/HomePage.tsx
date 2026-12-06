import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Download,
  Check,
  Minus,
  Phone,
} from 'lucide-react';
import { Link } from '../router/RouterContext';
import {
  MEDIA,
  CENTRE_INFO,
  DIAGNOSTIC_SERVICES,
  BODY_HOTSPOTS,
  BLOOD_LAB_CATEGORIES,
  HEALTH_PACKAGES,
  DEPARTMENTS,
  FACILITIES,
  PATIENT_JOURNEY_STEPS,
  PATIENT_GUIDES,
  FAQ_ITEMS,
} from '../data/diagnosticsData';
import {
  AnimatedEcgWaveform,
  ScanningRingsGraphic,
  AnatomicalBodyDiagram,
  CellularClusterGraphic,
  UltrasoundWaveGraphic,
  RadiologyGridOverlay,
  ResilientImage,
} from '../components/ScientificGraphics';
import { AppointmentBookingForm } from '../components/AppointmentBookingForm';

export const HomePage: React.FC = () => {
  // Section 04 Interactive Diagnostic Experience
  const [activeHotspot, setActiveHotspot] = useState(BODY_HOTSPOTS[0]);

  // Section 05 Blood Laboratory category filter
  const [activeLabCatId, setActiveLabCatId] = useState(BLOOD_LAB_CATEGORIES[0].id);
  const activeLabCat =
    BLOOD_LAB_CATEGORIES.find((c) => c.id === activeLabCatId) || BLOOD_LAB_CATEGORIES[0];

  // Section 08 Health Packages compare toggle
  const [showCompare, setShowCompare] = useState(false);

  // Section 09 Department selection
  const [activeDeptSlug, setActiveDeptSlug] = useState(DEPARTMENTS[0].slug);
  const activeDept = DEPARTMENTS.find((d) => d.slug === activeDeptSlug) || DEPARTMENTS[0];

  // Section 10 Facilities filter
  const [facilityFilter, setFacilityFilter] = useState<string>('All');
  const visibleFacilities =
    facilityFilter === 'All'
      ? FACILITIES
      : FACILITIES.filter((f) => f.category === facilityFilter);

  // Section 11 Patient Journey interactive step
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);

  // Section 13 FAQ Accordion
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const handleDownloadChecklist = () => {
    const text = [
      'KLARA DIAGNOSTICS — PATIENT VISIT & PREPARATION CHECKLIST',
      '=========================================================',
      `Phone: ${CENTRE_INFO.phoneDisplay}`,
      `Hours: ${CENTRE_INFO.hoursShort}`,
      `Address: ${CENTRE_INFO.addressLine1}, ${CENTRE_INFO.addressLine2}`,
      '',
      '1. WHAT TO BRING',
      '   - Doctor prescription / test requisition slip',
      '   - Valid government photo ID',
      '   - Previous relevant lab or imaging reports',
      '   - List of current medications and allergies',
      '',
      '2. FASTING BLOOD TESTS (IF ADVISED)',
      '   - Fast for 8–12 hours overnight prior to morning collection.',
      '   - Plain water is permitted; avoid tea, coffee, milk, and juice.',
      '   - Confirm diabetic or cardiac medication timing with your doctor.',
      '',
      '3. ULTRASOUND & X-RAY PREPARATION',
      '   - Upper abdomen ultrasound: typically 6–8 hours fasting.',
      '   - Pelvic / KUB ultrasound: drink 3–4 glasses of water 45–60 min prior.',
      '   - X-Ray: remove metallic jewellery near the scan area; notify staff if pregnant.',
      '',
      '4. ECG & TMT (TREADMILL TEST)',
      '   - Avoid chest lotions or oils on the day of ECG / TMT.',
      '   - For TMT: avoid heavy meals and caffeine 3–4 hours before; wear walking shoes.',
      '',
      'Note: General guidance only. Follow specific instructions confirmed by our medical team.',
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'klara-diagnostics-preparation-checklist.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const featuredPackage = HEALTH_PACKAGES[0];
  const catalogPackages = HEALTH_PACKAGES.slice(1);

  return (
    <main>
      {/* =====================================================================
          SECTION 02 – HERO: YOUR HEALTH, SEEN WITH CLARITY
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-[#E9EBE5] bg-white">
        <div className="mx-auto max-w-[1400px] px-4 pt-10 pb-14 sm:px-6 lg:pt-14 lg:pb-20">
          {/* Editorial Top Statement + Asymmetric Scientific Composition */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs tracking-wide text-[#202E07]">
                Multi-Speciality Diagnostics Centre · Clinical Laboratory · Imaging · Cardiac Assessment
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-black">
                Better health
                <br />
                starts with
                <br />
                clearer insights.
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-[16px] leading-relaxed text-[#404040]">
                Discover diagnostic services, preventive health packages, and consultation options
                designed to help you take informed steps towards your health.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black transition-colors duration-150 hover:bg-[#c6e88c] whitespace-nowrap"
                >
                  <span>Book an Appointment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/diagnostics"
                  className="inline-flex items-center gap-2 rounded-sm border border-black px-5 py-3.5 text-sm font-medium text-black transition-colors duration-150 hover:bg-black hover:text-white whitespace-nowrap"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Asymmetrical Architectural Photography + Floating Scientific Visual Monolith */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-12 lg:items-stretch">
            <div className="relative overflow-hidden rounded-sm bg-[#F8F9F6] lg:col-span-8">
              <ResilientImage
                src={MEDIA.heroLab}
                alt="Medical specialist reviewing clinical imaging inside a sunlit modern diagnostic laboratory"
                loading="eager"
                className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[490px]"
              />
              {/* Subtle precision measurement corner marks */}
              <div className="pointer-events-none absolute inset-4 border border-white/20">
                <span className="absolute top-3 left-3 font-mono text-[11px] text-white/90 bg-black/55 px-2.5 py-1 backdrop-blur-xs">
                  Clinical Precision · Modern Diagnostics
                </span>
              </div>
            </div>

            {/* Scientific Visual Experience Panel (Deep Olive + Scanning Rings + Animated ECG) */}
            <div className="dark-surface relative flex flex-col justify-between overflow-hidden rounded-sm bg-[#202E07] p-6 text-white sm:p-8 lg:col-span-4">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#D6F1A7]">
                <span>Diagnostic Visualisation</span>
                <span className="tabular-nums">07 Core Modalities</span>
              </div>

              <div className="relative my-4 flex items-center justify-center">
                <ScanningRingsGraphic className="h-52 w-52 sm:h-56 sm:w-56" />
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-mono text-[10px] tracking-wider text-[#D6F1A7]">
                    MULTI-SPECIALITY
                  </span>
                  <span className="mt-1 font-display text-sm font-medium text-white">
                    Lab · Imaging · Cardiac
                  </span>
                </div>
              </div>

              <div className="border-t border-white/15 pt-4">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-white/75">
                  <span>ECG Rhythm Illustration</span>
                  <span className="text-[#D6F1A7] tabular-nums">12-Lead · Resting</span>
                </div>
                <AnimatedEcgWaveform height={52} showGrid={false} strokeColor="#D6F1A7" />
              </div>
            </div>
          </div>

          {/* Grounded Service Index Strip (Single-row 4-column reference bar below Hero) */}
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#E9EBE5] pt-6 md:grid-cols-4">
            {[
              { label: 'Blood Laboratory', detail: 'Routine, Biochemistry & Haematology' },
              { label: 'Diagnostic Imaging', detail: 'Ultrasound & Digital X-Ray Suites' },
              { label: 'Cardiac Diagnostics', detail: 'Resting ECG & Supervised TMT' },
              { label: 'Preventive Care', detail: 'Health Packages & Doctor Review' },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-display text-sm font-semibold text-black">{item.label}</p>
                <p className="mt-1 text-xs text-[#404040]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03 – DIAGNOSTIC SERVICE DISCOVERY (ASYMMETRICAL LAYOUT)
         ===================================================================== */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 border-b border-[#202E07]/20 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs text-[#202E07]">03 · Diagnostic Service Discovery</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                The right testing support for your health needs.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/diagnostics"
                className="inline-flex items-center gap-2 text-sm font-semibold text-black underline decoration-[#202E07] underline-offset-4 transition-colors hover:text-[#202E07]"
              >
                <span>View Complete Services Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Row 1: Asymmetric Editorial Pair (01 Wide Feature + 02 Vertical Feature) */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 01. Blood Laboratory Services */}
            <Link
              to={DIAGNOSTIC_SERVICES[0].path}
              className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-6 transition-colors duration-200 hover:border-[#202E07] hover:bg-[#EDF3E4] sm:p-8 lg:col-span-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-medium text-[#202E07] tabular-nums">
                    01. {DIAGNOSTIC_SERVICES[0].categoryTag}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-black sm:text-3xl">
                    {DIAGNOSTIC_SERVICES[0].title}
                  </h3>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#202E07]/20 bg-white text-black transition-colors group-hover:bg-[#D6F1A7]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#404040]">
                {DIAGNOSTIC_SERVICES[0].summary}
              </p>
              <div className="mt-6 overflow-hidden rounded-sm">
                <ResilientImage
                  src={DIAGNOSTIC_SERVICES[0].image}
                  alt={DIAGNOSTIC_SERVICES[0].imageAlt}
                  className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-72"
                />
              </div>
            </Link>

            {/* 02. Ultrasound */}
            <Link
              to={DIAGNOSTIC_SERVICES[1].path}
              className="group flex flex-col justify-between overflow-hidden rounded-sm border border-[#E9EBE5] bg-white p-6 transition-colors duration-200 hover:border-[#202E07] hover:bg-[#F8F9F6] sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs font-medium text-[#202E07] tabular-nums">
                      02. {DIAGNOSTIC_SERVICES[1].categoryTag}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-black">
                      {DIAGNOSTIC_SERVICES[1].title}
                    </h3>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] text-black transition-colors group-hover:bg-[#D6F1A7]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#404040]">
                  {DIAGNOSTIC_SERVICES[1].summary}
                </p>
              </div>
              <div className="mt-6 overflow-hidden rounded-sm">
                <ResilientImage
                  src={DIAGNOSTIC_SERVICES[1].image}
                  alt={DIAGNOSTIC_SERVICES[1].imageAlt}
                  className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-72"
                />
              </div>
            </Link>
          </div>

          {/* Row 2: Varied Triad with Distinct Treatments (03 Dark X-Ray, 04 Waveform ECG, 05 Olive TMT) */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 03. X-Ray */}
            <Link
              to={DIAGNOSTIC_SERVICES[2].path}
              className="dark-surface group flex flex-col justify-between overflow-hidden rounded-sm bg-[#191919] p-6 text-white transition-colors duration-200 hover:bg-black sm:p-7 lg:col-span-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-[#D6F1A7] tabular-nums">
                    03. {DIAGNOSTIC_SERVICES[2].categoryTag}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    {DIAGNOSTIC_SERVICES[2].title}
                  </h3>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/20 text-white transition-colors group-hover:border-[#D6F1A7] group-hover:bg-[#D6F1A7] group-hover:text-black">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A6AAA0]">
                {DIAGNOSTIC_SERVICES[2].summary}
              </p>
              <div className="mt-5 overflow-hidden rounded-sm border border-white/10">
                <ResilientImage
                  src={DIAGNOSTIC_SERVICES[2].image}
                  alt={DIAGNOSTIC_SERVICES[2].imageAlt}
                  className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </Link>

            {/* 04. ECG */}
            <Link
              to={DIAGNOSTIC_SERVICES[3].path}
              className="group flex flex-col justify-between rounded-sm border border-[#E9EBE5] bg-white p-6 transition-colors duration-200 hover:border-[#202E07] hover:bg-[#EDF3E4]/60 sm:p-7 lg:col-span-4"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-[#202E07] tabular-nums">
                      04. {DIAGNOSTIC_SERVICES[3].categoryTag}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-black">
                      {DIAGNOSTIC_SERVICES[3].title}
                    </h3>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#E9EBE5] text-black transition-colors group-hover:bg-[#D6F1A7]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#404040]">
                  {DIAGNOSTIC_SERVICES[3].summary}
                </p>
              </div>
              <div className="mt-6 rounded-sm bg-[#202E07] p-4">
                <AnimatedEcgWaveform height={68} strokeColor="#D6F1A7" />
              </div>
            </Link>

            {/* 05. TMT */}
            <Link
              to={DIAGNOSTIC_SERVICES[4].path}
              className="dark-surface group flex flex-col justify-between rounded-sm bg-[#202E07] p-6 text-white transition-colors duration-200 hover:bg-[#192405] sm:p-7 lg:col-span-3"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xs text-[#D6F1A7] tabular-nums">
                    05. Stress Assessment
                  </span>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#D6F1A7] text-black">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                  {DIAGNOSTIC_SERVICES[4].title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {DIAGNOSTIC_SERVICES[4].summary}
                </p>
              </div>
              <div className="mt-6 border-t border-white/15 pt-4 font-mono text-[11px] text-[#D6F1A7]">
                Supervised Treadmill ECG · Continuous Monitoring
              </div>
            </Link>
          </div>

          {/* Row 3: Editorial Wide Divider Rows (06 Health Packages & 07 Departments & Consultations) */}
          <div className="mt-8 divide-y divide-[#202E07]/20 border-y border-[#202E07]/20">
            {DIAGNOSTIC_SERVICES.slice(5).map((svc) => (
              <Link
                key={svc.id}
                to={svc.path}
                className="group grid grid-cols-1 items-center gap-4 py-7 transition-colors duration-150 hover:bg-[#EDF3E4]/50 sm:px-4 lg:grid-cols-12"
              >
                <div className="flex items-baseline gap-4 lg:col-span-5">
                  <span className="font-mono text-sm font-medium text-[#202E07] tabular-nums">
                    {svc.number}.
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-black group-hover:text-[#202E07]">
                    {svc.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#404040] lg:col-span-5">
                  {svc.summary}
                </p>
                <div className="flex items-center lg:col-span-2 lg:justify-end">
                  <span className="inline-flex items-center gap-2 rounded-sm bg-[#F8F9F6] px-4 py-2 text-xs font-semibold text-black transition-colors group-hover:bg-[#D6F1A7]">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 – INTERACTIVE DIAGNOSTIC EXPERIENCE (PURE BLACK STAGE)
         ===================================================================== */}
      <section className="dark-surface bg-black py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#D6F1A7]">
                04 · Interactive Diagnostic Explorer
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                Explore diagnostic services through medical visuals.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#A6AAA0]">
                Select any indicator on the anatomical diagram to learn which diagnostic modalities
                and departments support that area of care. Educational service guide only—not a
                medical diagnosis tool.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Selector Column */}
            <div className="space-y-3 lg:col-span-4">
              {BODY_HOTSPOTS.map((spot, idx) => {
                const isSelected = activeHotspot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(spot)}
                    className={`flex w-full items-start justify-between rounded-sm border p-5 text-left transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#D6F1A7] bg-[#202E07] text-white'
                        : 'border-[#404040]/70 bg-[#191919]/70 text-[#A6AAA0] hover:border-white/40 hover:text-white'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isSelected ? 'text-[#D6F1A7]' : 'text-[#A6AAA0]'
                        }`}
                      >
                        0{idx + 1} · {spot.system}
                      </span>
                      <p className="mt-1 font-display text-lg font-semibold text-white">
                        {spot.label}
                      </p>
                    </div>
                    <span
                      className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm ${
                        isSelected ? 'bg-[#D6F1A7] text-black' : 'border border-[#404040]'
                      }`}
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Centre Interactive Anatomical Line Illustration */}
            <div className="flex justify-center lg:col-span-4">
              <AnatomicalBodyDiagram
                activeId={activeHotspot.id}
                onSelect={(spot) => setActiveHotspot(spot)}
              />
            </div>

            {/* Right Information Panel */}
            <div className="rounded-sm border border-[#404040] bg-[#191919] p-7 sm:p-8 lg:col-span-4">
              <p className="font-mono text-xs text-[#D6F1A7]">{activeHotspot.category}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                {activeHotspot.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                {activeHotspot.description}
              </p>

              <div className="mt-6 border-t border-[#404040] pt-5">
                <p className="font-mono text-[11px] text-[#A6AAA0]">Available Tests &amp; Procedures</p>
                <ul className="mt-3 space-y-2.5 text-sm text-white">
                  {activeHotspot.tests.map((test) => (
                    <li key={test} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D6F1A7]" />
                      <span>{test}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#404040] pt-4 text-xs text-[#A6AAA0]">
                Related Department:{' '}
                <span className="font-medium text-white">{activeHotspot.department}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/book-appointment"
                  prefill={{
                    service:
                      activeHotspot.id === 'blood'
                        ? 'Blood Laboratory'
                        : activeHotspot.id === 'cardiac'
                        ? 'ECG'
                        : activeHotspot.id === 'imaging'
                        ? 'Ultrasound'
                        : 'Health Packages',
                  }}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
                >
                  <span>Book Appointment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to={activeHotspot.servicePath}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white underline-offset-4 hover:text-[#D6F1A7] hover:underline"
                >
                  <span>Service details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 – BLOOD LABORATORY: INSIDE THE SCIENCE
         ===================================================================== */}
      <section className="border-b border-[#E9EBE5] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Editorial Heading & Scientific Illustration */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#202E07]">05 · Blood Laboratory Services</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
                Small samples. Important health information.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#404040]">
                From routine preventive panels to targeted biochemistry and haematology
                investigations, every specimen is tracked cleanly from collection through verified
                reporting.
              </p>

              <div className="mt-8 rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-5">
                <CellularClusterGraphic className="h-auto w-full" />
              </div>

              <div className="mt-7">
                <Link
                  to="/diagnostics/blood-laboratory"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
                >
                  <span>Explore Blood Tests</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Large Laboratory Photograph + Interactive Test Categories */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-sm border border-[#E9EBE5]">
                <ResilientImage
                  src={MEDIA.bloodLab}
                  alt="Clinical laboratory bench showing blood specimen tubes and automated analyser"
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>

              {/* Interactive Category Selector */}
              <div className="mt-8">
                <div
                  role="tablist"
                  aria-label="Blood laboratory test categories"
                  className="flex flex-wrap gap-2 border-b border-[#E9EBE5] pb-4"
                >
                  {BLOOD_LAB_CATEGORIES.map((cat) => {
                    const active = cat.id === activeLabCat.id;
                    return (
                      <button
                        key={cat.id}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setActiveLabCatId(cat.id)}
                        className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#D6F1A7] text-black'
                            : 'bg-[#F8F9F6] text-[#404040] hover:bg-[#EDF3E4] hover:text-black'
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm text-[#404040]">{activeLabCat.description}</p>
                    <span className="font-mono text-[11px] text-[#202E07]">
                      {activeLabCat.fastingNote}
                    </span>
                  </div>

                  <div className="mt-5 divide-y divide-[#E9EBE5] border-y border-[#E9EBE5]">
                    {activeLabCat.tests.map((test) => (
                      <div
                        key={test.name}
                        className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-center"
                      >
                        <p className="font-display text-sm font-semibold text-black sm:col-span-5">
                          {test.name}
                        </p>
                        <p className="text-xs text-[#404040] sm:col-span-5">{test.focus}</p>
                        <p className="font-mono text-[11px] text-[#202E07] sm:col-span-2 sm:text-right">
                          {test.fasting}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 – MEDICAL IMAGING & DIAGNOSTIC TECHNOLOGY (3 DISTINCT LAYOUTS)
         ===================================================================== */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#202E07]">06 · Medical Imaging &amp; Technology</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl lg:text-[42px]">
              See beyond what the eye can see.
            </h2>
          </div>

          <div className="mt-12 space-y-8">
            {/* A. Ultrasound — Light Architectural Acoustic Layout */}
            <div className="grid grid-cols-1 overflow-hidden rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7">
                <ResilientImage
                  src={MEDIA.ultrasound}
                  alt="Modern ultrasound diagnostic console and patient examination couch"
                  className="h-72 w-full object-cover lg:h-full"
                />
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <span className="font-mono text-xs text-[#202E07]">A · Non-Ionising Sonography</span>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-black">Ultrasound</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#404040]">
                    Explore the centre’s ultrasound services and available scanning options across
                    abdominal, pelvic, KUB, thyroid, vascular Doppler, and obstetric evaluations.
                  </p>
                </div>

                <div className="my-6 flex justify-center border-y border-[#E9EBE5] py-4">
                  <UltrasoundWaveGraphic className="h-28 w-auto" />
                </div>

                <div>
                  <Link
                    to="/diagnostics/ultrasound"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
                  >
                    <span>Explore Ultrasound Services</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* B. X-Ray — High-Contrast Monochrome Radiology Composition */}
            <div className="dark-surface grid grid-cols-1 overflow-hidden rounded-sm bg-[#191919] text-white lg:grid-cols-12 lg:items-stretch">
              <div className="order-2 flex flex-col justify-between p-7 sm:p-10 lg:order-1 lg:col-span-5">
                <div>
                  <span className="font-mono text-xs text-[#D6F1A7]">B · Digital Radiography</span>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-white">X-Ray</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#A6AAA0]">
                    Discover X-ray imaging services available for diagnostic assessment, including
                    chest, spine, joint, and orthopaedic digital views conducted with disciplined
                    radiation safety practices.
                  </p>
                </div>
                <div className="mt-8 space-y-3 border-t border-[#404040] pt-5 text-xs text-[#A6AAA0]">
                  <p>Chest PA &amp; Lateral · Cervical, Thoracic &amp; Lumbar Spine · Extremities</p>
                  <Link
                    to="/diagnostics/x-ray"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
                  >
                    <span>Explore X-Ray Services</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="relative order-1 lg:order-2 lg:col-span-7">
                <ResilientImage
                  src={MEDIA.xray}
                  alt="Digital X-ray radiology room with ceiling imaging system"
                  className="h-72 w-full object-cover lg:h-full"
                />
                <RadiologyGridOverlay className="pointer-events-none absolute inset-0 h-full w-full opacity-80" />
              </div>
            </div>

            {/* C. ECG — Wide Waveform-Anchored Editorial Strip */}
            <div className="rounded-sm border border-[#202E07]/25 bg-white p-7 sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs text-[#202E07]">C · Electrical Rhythm Capture</span>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-black">ECG</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#404040]">
                    Learn about electrocardiogram testing and available cardiac assessment services
                    for quick, non-invasive rhythm recording.
                  </p>
                  <Link
                    to="/diagnostics/ecg"
                    className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
                  >
                    <span>Explore ECG Services</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="rounded-sm bg-[#0f1603] p-5 sm:p-7 lg:col-span-8">
                  <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[#D6F1A7]">
                    <span>12-Lead Resting Trace · Illustrative Pattern</span>
                    <span className="tabular-nums text-white/70">25 mm/s · 10 mm/mV</span>
                  </div>
                  <AnimatedEcgWaveform height={115} strokeColor="#D6F1A7" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 – CARDIAC TESTING EXPERIENCE (DEEP OLIVE BAND)
         ===================================================================== */}
      <section className="dark-surface bg-[#202E07] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[#D6F1A7]">07 · Cardiac Testing Experience</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                Understanding heart health through testing.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-relaxed text-white/80">
                Non-invasive cardiac assessments provide physicians with structured electrical and
                exercise-response observations. Every procedure is conducted with patient comfort
                and clinical oversight.
              </p>
            </div>
          </div>

          {/* Wide Monitor Waveform Strip */}
          <div className="mt-10 rounded-sm border border-white/15 bg-black/25 px-4 py-4">
            <AnimatedEcgWaveform
              height={84}
              leadVariant="exercise"
              strokeColor="#D6F1A7"
              gridColor="rgba(214,241,167,0.12)"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {/* ECG */}
              <div className="flex flex-col justify-between rounded-sm border border-white/15 bg-white/[0.04] p-7">
                <div>
                  <span className="font-mono text-xs text-[#D6F1A7]">01 · Resting Assessment</span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    ECG — Electrocardiogram
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    ECG testing records the natural electrical activity of the heart while you rest
                    calmly. Using surface electrodes placed on the chest and limbs, it captures
                    heart rate, rhythm regularity, and baseline conduction patterns in minutes.
                  </p>
                </div>
                <Link
                  to="/diagnostics/ecg"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#D6F1A7] hover:underline underline-offset-4"
                >
                  <span>ECG preparation &amp; details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* TMT */}
              <div className="flex flex-col justify-between rounded-sm border border-white/15 bg-white/[0.04] p-7">
                <div>
                  <span className="font-mono text-xs text-[#D6F1A7]">02 · Exercise Stress</span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    TMT — Treadmill Test
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    The Treadmill Test observes how the heart’s electrical rhythm and blood
                    pressure respond during progressively graduated walking effort, performed
                    strictly under medical supervision with continuous monitoring through recovery.
                  </p>
                </div>
                <Link
                  to="/diagnostics/tmt"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#D6F1A7] hover:underline underline-offset-4"
                >
                  <span>TMT protocol &amp; details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-sm border border-white/15 bg-black/20 lg:col-span-5">
              <ResilientImage
                src={MEDIA.cardiac}
                alt="Supervised cardiac treadmill and ECG testing suite"
                className="h-64 w-full object-cover lg:h-full"
              />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8">
            <p className="max-w-2xl text-xs leading-relaxed text-white/75">
              Cardiac investigations support clinical evaluation by your doctor and do not replace
              emergency medical care. Seek immediate emergency services for acute chest pain.
            </p>
            <Link
              to="/book-appointment"
              prefill={{ service: 'ECG' }}
              className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c] whitespace-nowrap"
            >
              <span>Enquire About Cardiac Tests</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08 – HEALTH PACKAGES: PREVENTIVE HEALTHCARE CATALOGUE
         ===================================================================== */}
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#202E07]">08 · Preventive Health Planning</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl lg:text-[42px]">
                Make preventive healthcare part of your plan.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowCompare((prev) => !prev)}
                className={`rounded-sm border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  showCompare
                    ? 'border-[#202E07] bg-[#202E07] text-[#D6F1A7]'
                    : 'border-black bg-white text-black hover:bg-black hover:text-white'
                }`}
              >
                {showCompare ? 'Hide Package Comparison' : 'Compare Health Packages'}
              </button>
              <Link
                to="/health-packages"
                className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-[#c6e88c]"
              >
                <span>View All Health Packages</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Interactive Comparison Matrix (Optional Toggle) */}
          {showCompare && (
            <div className="mt-8 overflow-x-auto rounded-sm border border-[#202E07]/20 bg-white p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-black">
                  Preventive Package Comparison Overview
                </h3>
                <span className="font-mono text-[11px] text-[#404040]">
                  Exact test availability &amp; fees confirmed on enquiry
                </span>
              </div>
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E9EBE5] text-[#404040]">
                    <th className="py-3 pr-4 font-mono font-medium">Included Component</th>
                    {HEALTH_PACKAGES.map((pkg) => (
                      <th key={pkg.slug} className="px-3 py-3 font-display text-sm font-semibold text-black">
                        {pkg.name.replace(' Health Check-up', '').replace(' Health Package', '')}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9EBE5]">
                  {[
                    { key: 'cbcAndGlucose' as const, label: 'CBC & Blood Glucose / HbA1c' },
                    { key: 'lipidAndLiver' as const, label: 'Lipid & Liver Function Profiles' },
                    { key: 'kidneyAndThyroid' as const, label: 'Kidney & Thyroid Panels' },
                    { key: 'vitaminsAndIron' as const, label: 'Vitamin D, B12 & Iron / Calcium' },
                    { key: 'restingEcg' as const, label: 'Resting 12-Lead ECG' },
                    { key: 'ultrasoundAbdomen' as const, label: 'Ultrasound Abdomen / Pelvis' },
                    { key: 'doctorReview' as const, label: 'Clinician Report Review' },
                  ].map((row) => (
                    <tr key={row.key}>
                      <td className="py-3 pr-4 font-medium text-[#404040]">{row.label}</td>
                      {HEALTH_PACKAGES.map((pkg) => (
                        <td key={pkg.slug} className="px-3 py-3">
                          {pkg.comparisonFlags[row.key] ? (
                            <span className="inline-flex items-center gap-1 font-medium text-[#202E07]">
                              <Check className="h-3.5 w-3.5" />
                              <span>Included</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[#A6AAA0]">
                              <Minus className="h-3.5 w-3.5" />
                              <span>Optional</span>
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Magazine-Style Asymmetric Catalogue (1 Editorial Feature + 4 Varied Index Tiles) */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Featured Editorial Package */}
            <div className="flex flex-col justify-between rounded-sm border border-[#202E07] bg-white p-7 sm:p-10 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#202E07]">
                  <span>Featured Preventive Programme</span>
                  <span>{featuredPackage.testCountLabel}</span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-semibold text-black">
                  {featuredPackage.name}
                </h3>
                <p className="mt-2 text-sm text-[#404040]">{featuredPackage.audience}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#404040]">
                  {featuredPackage.subtitle}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 border-y border-[#E9EBE5] py-5 text-sm sm:grid-cols-2">
                  {featuredPackage.includedTests.slice(0, 6).map((item) => (
                    <div key={item} className="flex items-start gap-2 text-[#404040]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-[#404040]">
                  <span>Fasting: {featuredPackage.fastingRequired}</span>
                  <span>·</span>
                  <span>{featuredPackage.feeNote}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/book-appointment"
                  prefill={{ service: 'Health Packages', departmentOrDetail: featuredPackage.name }}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
                >
                  <span>Book This Package</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/health-packages/${featuredPackage.slug}`}
                  className="text-sm font-medium text-black underline underline-offset-4 hover:text-[#202E07]"
                >
                  Full test list &amp; preparation
                </Link>
              </div>
            </div>

            {/* Catalogue Grid (4 Complementary Packages) */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
              {catalogPackages.map((pkg) => (
                <div
                  key={pkg.slug}
                  className="flex flex-col justify-between rounded-sm border border-[#E9EBE5] bg-white p-6 transition-colors hover:border-[#202E07]"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[#202E07]">{pkg.testCountLabel}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold text-black">
                      {pkg.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#404040]">{pkg.audience}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-[#E9EBE5] pt-4 text-xs text-[#404040]">
                      {pkg.includedTests.slice(0, 3).map((t) => (
                        <li key={t} className="truncate">
                          · {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E9EBE5] pt-4">
                    <Link
                      to={`/health-packages/${pkg.slug}`}
                      className="text-xs font-semibold text-black underline-offset-4 hover:text-[#202E07] hover:underline"
                    >
                      View Details
                    </Link>
                    <Link
                      to="/book-appointment"
                      prefill={{ service: 'Health Packages', departmentOrDetail: pkg.name }}
                      className="inline-flex items-center gap-1 rounded-sm bg-[#EDF3E4] px-3 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-[#D6F1A7]"
                    >
                      <span>Enquire</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09 – DEPARTMENTS & DOCTOR CONSULTATION
         ===================================================================== */}
      <section className="border-b border-[#E9EBE5] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Editorial Portrait */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-[#202E07]">09 · Departments &amp; Consultations</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl">
                Medical guidance with a patient-first approach.
              </h2>
              <div className="mt-7 overflow-hidden rounded-sm border border-[#E9EBE5]">
                <ResilientImage
                  src={MEDIA.clinician}
                  alt="Editorial portrait of medical specialist in sunlit architectural clinic"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#404040]">
                Editorial representation. Individual specialist names, verified medical
                registrations, and academic qualifications are published strictly upon official
                centre directory sign-off.
              </p>
            </div>

            {/* Interactive Department & Consultation Panel */}
            <div className="lg:col-span-7 lg:pt-12">
              <div className="flex flex-wrap gap-2 border-b border-[#E9EBE5] pb-5">
                {DEPARTMENTS.map((dept) => {
                  const isActive = dept.slug === activeDept.slug;
                  return (
                    <button
                      key={dept.slug}
                      type="button"
                      onClick={() => setActiveDeptSlug(dept.slug)}
                      className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#202E07] text-[#D6F1A7]'
                          : 'bg-[#F8F9F6] text-[#404040] hover:bg-[#EDF3E4] hover:text-black'
                      }`}
                    >
                      {dept.name.split(' &')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-7 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#202E07]">
                  <span>{activeDept.code}</span>
                  <span>{activeDept.availability}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-black sm:text-3xl">
                  {activeDept.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#404040]">{activeDept.intro}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#404040]">{activeDept.scope}</p>

                <div className="mt-6 grid grid-cols-1 gap-6 border-y border-[#E9EBE5] py-6 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] text-[#202E07]">
                      Available Consultation Services
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-black">
                      {activeDept.consultations.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] text-[#202E07]">Clinical Directory</p>
                    <p className="mt-3 font-display text-sm font-semibold text-black">
                      {activeDept.leadRoleTitle}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#404040]">
                      {activeDept.clinicianDirectoryNote}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    to="/book-appointment"
                    prefill={{
                      service: 'Doctor Consultation',
                      departmentOrDetail: `${activeDept.name} (${activeDept.leadRoleTitle})`,
                    }}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
                  >
                    <span>Request Consultation</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/departments/${activeDept.slug}`}
                    className="text-sm font-medium text-black underline underline-offset-4 hover:text-[#202E07]"
                  >
                    Department overview
                  </Link>
                  <Link
                    to="/doctors"
                    className="text-sm font-medium text-[#404040] hover:text-black"
                  >
                    All departments &amp; doctors
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 – OUR DIAGNOSTIC ENVIRONMENT (STAGGERED EDITORIAL GALLERY)
         ===================================================================== */}
      <section className="border-b border-[#E9EBE5] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#202E07]">10 · Our Diagnostic Environment</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl lg:text-[42px]">
                Designed around patient comfort and diagnostic needs.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Patient Spaces', 'Laboratory', 'Imaging', 'Cardiac & Consult'].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFacilityFilter(cat)}
                    className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      facilityFilter === cat
                        ? 'bg-[#D6F1A7] text-black'
                        : 'bg-[#F8F9F6] text-[#404040] hover:bg-[#EDF3E4] hover:text-black'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {visibleFacilities.map((fac, idx) => {
              const spanClass =
                idx % 4 === 0 || idx % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <figure key={fac.id} className={`group ${spanClass}`}>
                  <div className="overflow-hidden rounded-sm border border-[#E9EBE5] bg-[#F8F9F6]">
                    <ResilientImage
                      src={fac.image}
                      alt={fac.imageAlt}
                      fallbackLabel={fac.title}
                      fallbackSubtitle="Centre photograph placeholder — to be replaced with verified on-site photography"
                      className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] ${
                        idx % 4 === 0 || idx % 4 === 3 ? 'h-64 sm:h-80' : 'h-64 sm:h-80'
                      }`}
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="font-display text-base font-semibold text-black">{fac.title}</p>
                      <p className="mt-0.5 text-xs text-[#404040]">{fac.caption}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[#404040] whitespace-nowrap shrink-0">
                      {fac.isVisualConcept ? 'Architectural Preview' : 'Photo Pending'}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="mt-10 text-right">
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-black underline underline-offset-4 hover:text-[#202E07]"
            >
              <span>Explore Full Facility Specifications</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 – PATIENT JOURNEY (VERTICAL WORKFLOW WITH PALE-LIME PATHWAY)
         ===================================================================== */}
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
              <p className="font-mono text-xs text-[#202E07]">11 · Patient Journey</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
                From appointment to report: a clearer experience.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#404040]">
                Every visit follows a calm, well-communicated five-stage workflow—so you always
                know how to prepare, where to go, and how your reports will be shared.
              </p>
              <Link
                to="/book-appointment"
                className="mt-7 inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
              >
                <span>Start Your Booking</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative lg:col-span-7">
              {/* Thin vertical pathway line */}
              <div
                aria-hidden="true"
                className="absolute top-6 bottom-6 left-[19px] w-[2px] bg-[#E9EBE5]"
              />
              <div
                aria-hidden="true"
                className="absolute top-6 left-[19px] w-[2px] bg-[#202E07] transition-all duration-300"
                style={{
                  height: `${(activeJourneyStep / (PATIENT_JOURNEY_STEPS.length - 1)) * 88}%`,
                }}
              />

              <div className="space-y-4">
                {PATIENT_JOURNEY_STEPS.map((item, idx) => {
                  const isActive = idx === activeJourneyStep;
                  const isPassed = idx <= activeJourneyStep;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveJourneyStep(idx)}
                      className={`relative flex w-full items-start gap-6 rounded-sm border p-5 text-left transition-colors duration-200 sm:p-6 ${
                        isActive
                          ? 'border-[#202E07] bg-white'
                          : 'border-transparent bg-white/60 hover:border-[#E9EBE5] hover:bg-white'
                      }`}
                    >
                      <span
                        className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm font-mono text-xs font-semibold tabular-nums transition-colors ${
                          isActive
                            ? 'bg-[#D6F1A7] text-black'
                            : isPassed
                            ? 'bg-[#202E07] text-[#D6F1A7]'
                            : 'border border-[#E9EBE5] bg-white text-[#404040]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-black">
                          Step {item.step} — {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#404040]">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12 – PATIENT INFORMATION CENTRE
         ===================================================================== */}
      <section className="border-b border-[#E9EBE5] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E9EBE5] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-[#202E07]">12 · Patient Information Centre</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl lg:text-[42px]">
                Know before you visit.
              </h2>
            </div>
            <button
              type="button"
              onClick={handleDownloadChecklist}
              className="inline-flex items-center gap-2 rounded-sm border border-black px-5 py-3 text-xs font-semibold text-black transition-colors hover:bg-black hover:text-white whitespace-nowrap self-start lg:self-auto"
            >
              <Download className="h-4 w-4" />
              <span>Download Preparation Checklist</span>
            </button>
          </div>

          <div className="mt-4 divide-y divide-[#E9EBE5]">
            {PATIENT_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                to={`/patient-information/${guide.slug}`}
                className="group grid grid-cols-1 gap-3 py-6 transition-colors hover:bg-[#F8F9F6] sm:px-4 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-baseline gap-4 lg:col-span-4">
                  <span className="font-mono text-xs text-[#202E07] tabular-nums">
                    {guide.number}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-black group-hover:text-[#202E07]">
                    {guide.title}
                  </h3>
                </div>
                <p className="text-sm text-[#404040] lg:col-span-6">{guide.summary}</p>
                <div className="flex items-center justify-between lg:col-span-2 lg:justify-end lg:gap-4">
                  <span className="font-mono text-[11px] text-[#404040]">{guide.readTime}</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#F8F9F6] text-black transition-colors group-hover:bg-[#D6F1A7]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13 – FREQUENTLY ASKED QUESTIONS (TWO-COLUMN EDITORIAL)
         ===================================================================== */}
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
              <p className="font-mono text-xs text-[#202E07]">13 · Frequently Asked Questions</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
                Your questions, clearly answered.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#404040]">
                Clear, transparent information on test preparation, fasting, appointments, and
                report collection. Speak directly with our coordination team for test-specific
                queries.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
                >
                  <span>Book an Appointment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/faqs"
                  className="text-sm font-medium text-black underline underline-offset-4 hover:text-[#202E07]"
                >
                  View all FAQs
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[#E9EBE5] border-y border-[#E9EBE5] bg-white lg:col-span-7">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                const num = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F8F9F6] sm:px-6"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-sm font-mono text-xs tabular-nums transition-colors ${
                            isOpen ? 'bg-[#D6F1A7] font-semibold text-black' : 'text-[#404040]'
                          }`}
                        >
                          {num}
                        </span>
                        <span className="font-display text-[15px] font-semibold text-black sm:text-base">
                          {item.q}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#202E07] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-6 pl-16 text-sm leading-relaxed text-[#404040] sm:px-6 sm:pl-[68px]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 14 – APPOINTMENT BOOKING EXPERIENCE
         ===================================================================== */}
      <section id="book-appointment" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#202E07]">14 · Appointment Booking</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-4xl">
                Let’s plan your visit.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#404040]">
                Select your diagnostic service, department preference, and ideal visit window. Our
                coordination desk reviews every request and confirms availability directly with you.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#E9EBE5] pt-6 text-sm">
                <div>
                  <p className="font-mono text-[11px] text-[#202E07]">Direct Patient Desk</p>
                  <a
                    href={CENTRE_INFO.phoneHref}
                    className="mt-1 inline-flex items-center gap-2 font-mono text-base font-medium text-black hover:underline"
                  >
                    <Phone className="h-4 w-4 text-[#202E07]" />
                    <span>{CENTRE_INFO.phoneDisplay}</span>
                  </a>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#202E07]">Working Hours</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#404040]">
                    {CENTRE_INFO.hoursShort}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#202E07]">Booking Verification</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#404040]">
                    Online requests are provisional until verified by our centre scheduling team.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <AppointmentBookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 15 – FINAL CONVERSION SECTION (DEEP OLIVE ATMOSPHERIC BAND)
         ===================================================================== */}
      <section className="dark-surface relative overflow-hidden bg-[#202E07] py-20 text-white lg:py-28">
        <ResilientImage
          src={MEDIA.reception}
          alt="Serene architectural interior of Klara Diagnostics reception lounge"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#202E07] via-[#202E07]/90 to-[#202E07]/70"
        />

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#D6F1A7]">Klara Diagnostics · Bengaluru</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.08]">
              Take a proactive step towards your health.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85">
              Explore available diagnostic services, preventive health packages, and consultation
              options at our centre.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-sm border border-white/40 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#D6F1A7] hover:text-[#D6F1A7]"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
