import React from 'react';
import { ArrowUpRight, ArrowLeft, Check, Minus, Clock } from 'lucide-react';
import { Link } from '../router/RouterContext';
import { HEALTH_PACKAGES } from '../data/diagnosticsData';

export const HealthPackagesPage: React.FC = () => {
  return (
    <main className="bg-white">
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <p className="font-mono text-xs text-[#202E07]">Preventive Health Catalogue</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            Preventive health check-up packages tailored to your stage of life.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#404040]">
            Structured preventive screening programmes combining laboratory investigations,
            cardiac baselines, and imaging options in one organised visit. Package fees and active
            inclusions are confirmed directly by our reception desk on booking.
          </p>
        </div>
      </section>

      {/* Catalogue Listings */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] space-y-8 px-4 sm:px-6">
          {HEALTH_PACKAGES.map((pkg, idx) => (
            <div
              key={pkg.slug}
              className={`grid grid-cols-1 gap-8 rounded-sm border p-7 sm:p-10 lg:grid-cols-12 ${
                pkg.featured
                  ? 'border-[#202E07] bg-[#EDF3E4]/45'
                  : 'border-[#E9EBE5] bg-white'
              }`}
            >
              <div className="lg:col-span-5">
                <span className="font-mono text-xs text-[#202E07] tabular-nums">
                  0{idx + 1} · {pkg.testCountLabel}
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-black sm:text-3xl">
                  {pkg.name}
                </h2>
                <p className="mt-2 text-sm font-medium text-[#202E07]">{pkg.audience}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#404040]">{pkg.subtitle}</p>
                <div className="mt-5 space-y-1.5 font-mono text-xs text-[#404040]">
                  <p>Fasting: {pkg.fastingRequired}</p>
                  <p>Estimated Visit: {pkg.visitDuration}</p>
                  <p className="text-black">{pkg.feeNote}</p>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    to="/book-appointment"
                    prefill={{ service: 'Health Packages', departmentOrDetail: pkg.name }}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black hover:bg-[#c6e88c]"
                  >
                    <span>Book / Enquire</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/health-packages/${pkg.slug}`}
                    className="text-sm font-medium text-black underline underline-offset-4 hover:text-[#202E07]"
                  >
                    Full package details
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-[#E9EBE5] pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div>
                  <p className="font-mono text-[11px] text-[#202E07]">Included Laboratory Tests</p>
                  <ul className="mt-3 space-y-2 text-sm text-[#404040]">
                    {pkg.includedTests.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#202E07]">
                    Imaging, Cardiac &amp; Review
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#404040]">
                    {pkg.imagingAndCardiac.map((i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                        <span>{i}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2 font-medium text-black">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                      <span>{pkg.consultationIncluded}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section className="border-t border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <p className="font-mono text-xs text-[#202E07]">Side-by-Side Comparison</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-black">
            Compare preventive check-up inclusions
          </h2>
          <div className="mt-8 overflow-x-auto rounded-sm border border-[#E9EBE5] bg-white p-6">
            <table className="w-full min-w-[700px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#E9EBE5]">
                  <th className="py-3 pr-4 font-mono font-medium text-[#404040]">Diagnostic Component</th>
                  {HEALTH_PACKAGES.map((pkg) => (
                    <th key={pkg.slug} className="px-3 py-3 font-display text-sm font-semibold text-black">
                      {pkg.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9EBE5]">
                {[
                  { key: 'cbcAndGlucose' as const, label: 'CBC & Blood Sugar / HbA1c' },
                  { key: 'lipidAndLiver' as const, label: 'Lipid & Liver Function' },
                  { key: 'kidneyAndThyroid' as const, label: 'Kidney & Thyroid Panels' },
                  { key: 'vitaminsAndIron' as const, label: 'Vitamin D, B12 & Iron / Calcium' },
                  { key: 'restingEcg' as const, label: 'Resting 12-Lead ECG' },
                  { key: 'ultrasoundAbdomen' as const, label: 'Ultrasound Abdomen / Pelvis' },
                  { key: 'doctorReview' as const, label: 'Clinician Report Review' },
                ].map((row) => (
                  <tr key={row.key}>
                    <td className="py-3.5 pr-4 font-medium text-[#404040]">{row.label}</td>
                    {HEALTH_PACKAGES.map((pkg) => (
                      <td key={pkg.slug} className="px-3 py-3.5">
                        {pkg.comparisonFlags[row.key] ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#202E07]">
                            <Check className="h-3.5 w-3.5" />
                            Included
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#A6AAA0]">
                            <Minus className="h-3.5 w-3.5" />
                            Optional
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
};

export const HealthPackageDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const pkg = HEALTH_PACKAGES.find((p) => p.slug === slug) || HEALTH_PACKAGES[0];

  return (
    <main className="bg-white">
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <Link
            to="/health-packages"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#202E07] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Health Packages</span>
          </Link>
          <p className="mt-6 font-mono text-xs text-[#202E07]">{pkg.testCountLabel}</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            {pkg.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#404040]">{pkg.subtitle}</p>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-[#404040]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#202E07]" />
              {pkg.visitDuration}
            </span>
            <span>·</span>
            <span>Fasting: {pkg.fastingRequired}</span>
            <span>·</span>
            <span className="font-medium text-black">{pkg.feeNote}</span>
          </div>
          <Link
            to="/book-appointment"
            prefill={{ service: 'Health Packages', departmentOrDetail: pkg.name }}
            className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3.5 text-sm font-semibold text-black hover:bg-[#c6e88c]"
          >
            <span>Book This Health Package</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-black">
                Included Laboratory Panels
              </h2>
              <ul className="mt-4 divide-y divide-[#E9EBE5] border-y border-[#E9EBE5]">
                {pkg.includedTests.map((t) => (
                  <li key={t} className="flex items-center gap-3 py-3.5 text-sm text-[#404040]">
                    <Check className="h-4 w-4 shrink-0 text-[#202E07]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-black">
                Imaging, Cardiac &amp; Consultation
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#404040]">
                {pkg.imagingAndCardiac.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                    <span>{item}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2.5 font-medium text-black">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                  <span>{pkg.consultationIncluded}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-7">
              <p className="font-mono text-xs text-[#202E07]">Preparation Instructions</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-black">
                Before your check-up
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#404040]">
                {pkg.preparation.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-[#E9EBE5] pt-4 text-xs text-[#404040]">
                Intended Audience: {pkg.audience}. Preventive screening does not substitute urgent
                medical evaluation for acute symptoms.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
