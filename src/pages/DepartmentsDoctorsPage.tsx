import React from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { Link } from '../router/RouterContext';
import { DEPARTMENTS, MEDIA } from '../data/diagnosticsData';
import { ResilientImage } from '../components/ScientificGraphics';

export const DepartmentsPage: React.FC = () => {
  return (
    <main className="bg-white">
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <p className="font-mono text-xs text-[#202E07]">Medical Departments</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            Specialised departments bridging diagnostics and clinical guidance.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#404040]">
            Explore the medical departments available at Klara Diagnostics for diagnostic testing,
            preventive check-up reviews, and coordinated doctor consultations.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] divide-y divide-[#E9EBE5] px-4 sm:px-6">
          {DEPARTMENTS.map((dept) => (
            <div
              key={dept.slug}
              className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-5">
                <span className="font-mono text-xs text-[#202E07]">{dept.code}</span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-black sm:text-3xl">
                  {dept.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#404040]">{dept.intro}</p>
                <p className="mt-3 font-mono text-xs text-[#404040]">{dept.availability}</p>
              </div>
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] text-[#202E07]">Available Consultations</p>
                <ul className="mt-3 space-y-2 text-sm text-[#404040]">
                  {dept.consultations.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-3 lg:items-end">
                <Link
                  to="/book-appointment"
                  prefill={{
                    service: 'Doctor Consultation',
                    departmentOrDetail: `${dept.name} (${dept.leadRoleTitle})`,
                  }}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black hover:bg-[#c6e88c]"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to={`/departments/${dept.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-black hover:text-[#202E07]"
                >
                  <span>Department details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export const DepartmentDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const dept = DEPARTMENTS.find((d) => d.slug === slug) || DEPARTMENTS[0];

  return (
    <main className="bg-white">
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <Link
            to="/departments"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#202E07] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Departments</span>
          </Link>
          <p className="mt-6 font-mono text-xs text-[#202E07]">{dept.code}</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            {dept.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#404040]">{dept.intro}</p>
          <p className="mt-4 font-mono text-xs text-[#404040]">{dept.availability}</p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-black">Clinical Scope</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#404040]">{dept.scope}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-black">
                Consultation Services
              </h2>
              <ul className="mt-4 divide-y divide-[#E9EBE5] border-y border-[#E9EBE5]">
                {dept.consultations.map((c) => (
                  <li key={c} className="flex items-center gap-3 py-3.5 text-sm text-black">
                    <Check className="h-4 w-4 text-[#202E07]" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-7">
              <p className="font-mono text-xs text-[#202E07]">Clinical Directory</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-black">
                {dept.leadRoleTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#404040]">
                {dept.clinicianDirectoryNote}
              </p>
              <Link
                to="/book-appointment"
                prefill={{
                  service: 'Doctor Consultation',
                  departmentOrDetail: `${dept.name} (${dept.leadRoleTitle})`,
                }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#D6F1A7] px-5 py-3 text-sm font-semibold text-black hover:bg-[#c6e88c]"
              >
                <span>Request Department Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export const DoctorsPage: React.FC = () => {
  return (
    <main className="bg-white">
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#202E07]">Doctor Consultations &amp; Directory</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
              Verified clinician directory &amp; consultation scheduling.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#404040]">
              To uphold strict healthcare transparency, Klara Diagnostics publishes individual
              physician names, academic qualifications, medical council registration numbers, and
              years of experience exclusively after direct verification by our centre’s Medical
              Director.
            </p>
            <div className="mt-6 inline-flex items-start gap-3 rounded-sm border border-[#202E07]/20 bg-white p-4 text-xs leading-relaxed text-[#404040]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
              <span>
                You can request a consultation across any active department below. Our patient
                coordination desk will share confirmed clinician availability and credentials prior
                to your appointment.
              </span>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-sm border border-[#E9EBE5]">
              <ResilientImage
                src={MEDIA.clinician}
                alt="Editorial representation of medical consultation at Klara Diagnostics"
                loading="eager"
                className="aspect-[4/3] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.slug}
                className="flex flex-col justify-between rounded-sm border border-[#E9EBE5] bg-white p-7"
              >
                <div>
                  <span className="font-mono text-xs text-[#202E07]">{dept.code} · Active Desk</span>
                  <h2 className="mt-2 font-display text-xl font-semibold text-black">
                    {dept.leadRoleTitle}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#404040]">{dept.name}</p>
                  <p className="mt-4 border-t border-[#E9EBE5] pt-4 text-xs leading-relaxed text-[#404040]">
                    {dept.clinicianDirectoryNote}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-[#202E07]">{dept.availability}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E9EBE5] pt-4">
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="text-xs font-semibold text-black underline underline-offset-4 hover:text-[#202E07]"
                  >
                    Department scope
                  </Link>
                  <Link
                    to="/book-appointment"
                    prefill={{
                      service: 'Doctor Consultation',
                      departmentOrDetail: `${dept.name} (${dept.leadRoleTitle})`,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-sm bg-[#D6F1A7] px-4 py-2 text-xs font-semibold text-black hover:bg-[#c6e88c]"
                  >
                    <span>Book Slot</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
