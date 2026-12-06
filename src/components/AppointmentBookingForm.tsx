import React, { useState, useEffect } from 'react';
import { Check, ArrowRight, ArrowLeft, Calendar, ShieldCheck, AlertCircle } from 'lucide-react';
import { DEPARTMENTS, HEALTH_PACKAGES, CENTRE_INFO } from '../data/diagnosticsData';
import { BookingPrefill } from '../router/RouterContext';

const SERVICE_OPTIONS = [
  'Blood Laboratory',
  'Ultrasound',
  'X-Ray',
  'ECG',
  'TMT',
  'Health Packages',
  'Doctor Consultation',
] as const;

type ServiceOption = (typeof SERVICE_OPTIONS)[number];

const SUB_OPTIONS: Record<ServiceOption, string[]> = {
  'Blood Laboratory': [
    'Routine Blood Tests (CBC, Glucose, HbA1c)',
    'Lipid, Liver & Kidney Function Panels',
    'Thyroid & Vitamin Screening',
    'Physician-Prescribed Custom Lab Requisition',
  ],
  Ultrasound: [
    'Abdomen & Pelvis Ultrasound',
    'KUB (Kidney, Ureter, Bladder) Scan',
    'Thyroid / Soft Tissue Sonography',
    'Obstetric / Antenatal Ultrasound',
    'Doppler Vascular Study',
  ],
  'X-Ray': [
    'Chest X-Ray (PA / Lateral)',
    'Spine Radiography',
    'Joint & Extremity X-Ray',
    'Other Prescribed X-Ray View',
  ],
  ECG: [
    'Resting 12-Lead ECG',
    'Preventive Baseline ECG',
    'Follow-up Cardiac Tracing',
  ],
  TMT: [
    'Supervised Treadmill Test (TMT)',
    'Pre-TMT Baseline Review & Exercise Stress ECG',
  ],
  'Health Packages': HEALTH_PACKAGES.map((p) => p.name),
  'Doctor Consultation': DEPARTMENTS.map((d) => `${d.name} (${d.leadRoleTitle})`),
};

const TIME_WINDOWS = [
  { id: 'early-morning', label: 'Early Morning (7:00 AM – 9:30 AM)', note: 'Recommended for fasting blood tests & packages' },
  { id: 'late-morning', label: 'Late Morning (9:30 AM – 12:30 PM)', note: 'Imaging, ECG, TMT & consultations' },
  { id: 'afternoon', label: 'Afternoon (12:30 PM – 4:30 PM)', note: 'Non-fasting lab, X-ray & scheduled scans' },
  { id: 'evening', label: 'Evening (4:30 PM – 7:30 PM)', note: 'Mon–Sat evening diagnostics & report review' },
];

interface AppointmentBookingFormProps {
  prefill?: BookingPrefill;
  compact?: boolean;
}

export const AppointmentBookingForm: React.FC<AppointmentBookingFormProps> = ({
  prefill,
  compact = false,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedService, setSelectedService] = useState<ServiceOption>('Blood Laboratory');
  const [selectedSubOption, setSelectedSubOption] = useState<string>(SUB_OPTIONS['Blood Laboratory'][0]);
  const [preferredDate, setPreferredDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [preferredWindow, setPreferredWindow] = useState<string>(TIME_WINDOWS[0].id);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefill?.service) {
      const match = SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === prefill.service?.toLowerCase()
      );
      if (match) {
        setSelectedService(match);
        const subs = SUB_OPTIONS[match];
        if (prefill.departmentOrDetail && subs.includes(prefill.departmentOrDetail)) {
          setSelectedSubOption(prefill.departmentOrDetail);
        } else {
          setSelectedSubOption(subs[0]);
        }
      }
    }
  }, [prefill]);

  const handleSelectService = (svc: ServiceOption) => {
    setSelectedService(svc);
    setSelectedSubOption(SUB_OPTIONS[svc][0]);
    setError(null);
  };

  const handleNext = () => {
    setError(null);
    if (step === 3 && !preferredDate) {
      setError('Please select a preferred appointment date.');
      return;
    }
    if (step < 4) {
      setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!patientName.trim() || patientName.trim().length < 2) {
      setError('Please enter the patient’s full name.');
      return;
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setError('Please enter a valid contact phone number.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setError('Please confirm consent for our coordination desk to handle your appointment enquiry.');
      return;
    }

    const refCode = `KLR-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  const resetBooking = () => {
    setSubmittedRef(null);
    setStep(1);
    setPatientName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setConsent(false);
    setError(null);
  };

  const selectedWindowObj = TIME_WINDOWS.find((w) => w.id === preferredWindow);

  if (submittedRef) {
    return (
      <div className="rounded-sm border border-[#202E07]/20 bg-[#F8F9F6] p-8 sm:p-10">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#202E07] text-[#D6F1A7]">
          <Check className="h-5 w-5" />
        </div>
        <p className="mt-5 font-mono text-xs text-[#202E07] tabular-nums">
          Request Reference · {submittedRef}
        </p>
        <h3 className="mt-2 font-display text-2xl font-semibold text-black sm:text-3xl">
          Appointment request received.
        </h3>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#404040]">
          Thank you, <span className="font-medium text-black">{patientName}</span>. Your booking
          request is currently <span className="font-medium text-black">provisional</span> and is
          not confirmed until our patient coordination desk verifies slot availability and contacts
          you via phone or email.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 border-y border-[#E9EBE5] py-5 text-sm sm:grid-cols-2">
          <div>
            <span className="block font-mono text-[11px] text-[#404040]">Selected Service</span>
            <span className="mt-0.5 block font-medium text-black">{selectedService}</span>
          </div>
          <div>
            <span className="block font-mono text-[11px] text-[#404040]">Focus / Department</span>
            <span className="mt-0.5 block font-medium text-black">{selectedSubOption}</span>
          </div>
          <div>
            <span className="block font-mono text-[11px] text-[#404040]">Preferred Date</span>
            <span className="mt-0.5 block font-mono text-black tabular-nums">{preferredDate}</span>
          </div>
          <div>
            <span className="block font-mono text-[11px] text-[#404040]">Preferred Window</span>
            <span className="mt-0.5 block font-medium text-black">{selectedWindowObj?.label}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#404040]">
            Need urgent scheduling assistance? Call{' '}
            <a href={CENTRE_INFO.phoneHref} className="font-mono font-medium text-black underline">
              {CENTRE_INFO.phoneDisplay}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={resetBooking}
            className="rounded-sm border border-black px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-sm border border-[#E9EBE5] bg-white ${compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'}`}>
      {/* Step Progress Rail */}
      <div className="grid grid-cols-4 gap-2 border-b border-[#E9EBE5] pb-6">
        {[
          { num: 1 as const, label: 'Select Service' },
          { num: 2 as const, label: 'Department / Focus' },
          { num: 3 as const, label: 'Date & Window' },
          { num: 4 as const, label: 'Patient Details' },
        ].map((item) => {
          const active = step === item.num;
          const completed = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                if (item.num <= step) setStep(item.num);
              }}
              className={`group flex flex-col items-start text-left transition-colors ${
                item.num <= step ? 'cursor-pointer' : 'cursor-default opacity-50'
              }`}
            >
              <div className="flex w-full items-center gap-2">
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-sm font-mono text-[11px] font-medium tabular-nums transition-colors ${
                    active
                      ? 'bg-[#D6F1A7] text-black'
                      : completed
                      ? 'bg-[#202E07] text-[#D6F1A7]'
                      : 'bg-[#F8F9F6] text-[#404040] border border-[#E9EBE5]'
                  }`}
                >
                  {completed ? <Check className="h-3.5 w-3.5" /> : `0${item.num}`}
                </span>
                <span
                  className={`hidden h-px flex-1 sm:block ${
                    completed ? 'bg-[#202E07]' : 'bg-[#E9EBE5]'
                  }`}
                />
              </div>
              <span
                className={`mt-2 text-xs font-medium ${
                  active ? 'text-black' : 'text-[#404040]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-7">
        {/* Step 1: Select Service */}
        {step === 1 && (
          <div>
            <h3 className="font-display text-xl font-semibold text-black">
              01. Which diagnostic service do you require?
            </h3>
            <p className="mt-1.5 text-sm text-[#404040]">
              Choose the primary investigation, preventive package, or consultation you would like to plan.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICE_OPTIONS.map((service) => {
                const isSelected = selectedService === service;
                return (
                  <button
                    key={service}
                    type="button"
                    onClick={() => handleSelectService(service)}
                    className={`flex items-center justify-between rounded-sm border px-4 py-4 text-left text-sm font-medium transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#202E07] bg-[#EDF3E4] text-black'
                        : 'border-[#E9EBE5] bg-white text-[#404040] hover:border-[#202E07]/50 hover:text-black'
                    }`}
                  >
                    <span>{service}</span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-sm ${
                        isSelected ? 'bg-[#202E07] text-[#D6F1A7]' : 'border border-[#E9EBE5]'
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Select Department or Test Focus */}
        {step === 2 && (
          <div>
            <h3 className="font-display text-xl font-semibold text-black">
              02. Select test category, package, or department
            </h3>
            <p className="mt-1.5 text-sm text-[#404040]">
              Showing available options for <span className="font-medium text-black">{selectedService}</span>.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3">
              {SUB_OPTIONS[selectedService].map((option) => {
                const isSelected = selectedSubOption === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedSubOption(option)}
                    className={`flex items-center justify-between rounded-sm border px-4 py-3.5 text-left text-sm transition-colors ${
                      isSelected
                        ? 'border-[#202E07] bg-[#EDF3E4] font-medium text-black'
                        : 'border-[#E9EBE5] bg-white text-[#404040] hover:border-[#202E07]/40 hover:text-black'
                    }`}
                  >
                    <span>{option}</span>
                    {isSelected && <Check className="h-4 w-4 shrink-0 text-[#202E07]" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Preferred Appointment Date & Time Window */}
        {step === 3 && (
          <div>
            <h3 className="font-display text-xl font-semibold text-black">
              03. Choose your preferred date and visit window
            </h3>
            <p className="mt-1.5 text-sm text-[#404040]">
              Exact appointment times are verified against live department availability when our
              coordination desk confirms your booking.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <label htmlFor="preferred-date" className="block text-xs font-medium text-black">
                  Preferred Date
                </label>
                <div className="relative mt-2">
                  <input
                    id="preferred-date"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] px-4 py-3 font-mono text-sm text-black tabular-nums focus:border-[#202E07] focus:bg-white"
                  />
                </div>
                <div className="mt-4 rounded-sm bg-[#F8F9F6] p-4 text-xs leading-relaxed text-[#404040]">
                  <div className="flex items-center gap-2 font-medium text-black">
                    <Calendar className="h-3.5 w-3.5 text-[#202E07]" />
                    <span>Centre Hours</span>
                  </div>
                  <p className="mt-1.5">Mon–Sat: 7:00 AM – 8:00 PM</p>
                  <p>Sunday: 7:30 AM – 2:00 PM</p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="block text-xs font-medium text-black">Preferred Time Window</span>
                <div className="mt-2 space-y-2.5">
                  {TIME_WINDOWS.map((win) => {
                    const isSelected = preferredWindow === win.id;
                    return (
                      <button
                        key={win.id}
                        type="button"
                        onClick={() => setPreferredWindow(win.id)}
                        className={`flex w-full items-start justify-between rounded-sm border px-4 py-3 text-left transition-colors ${
                          isSelected
                            ? 'border-[#202E07] bg-[#EDF3E4]'
                            : 'border-[#E9EBE5] bg-white hover:border-[#202E07]/40'
                        }`}
                      >
                        <div>
                          <p className="text-sm font-medium text-black">{win.label}</p>
                          <p className="mt-0.5 text-xs text-[#404040]">{win.note}</p>
                        </div>
                        {isSelected && <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Patient Details & Privacy Consent */}
        {step === 4 && (
          <div>
            <h3 className="font-display text-xl font-semibold text-black">
              04. Patient details and confirmation preference
            </h3>
            <p className="mt-1.5 text-sm text-[#404040]">
              Your request for <span className="font-medium text-black">{selectedService}</span>{' '}
              ({selectedSubOption}) on <span className="font-mono text-black">{preferredDate}</span>.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="patient-name" className="block text-xs font-medium text-black">
                  Patient Full Name *
                </label>
                <input
                  id="patient-name"
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter full name"
                  className="mt-1.5 w-full rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] px-3.5 py-2.5 text-sm text-black placeholder:text-[#A6AAA0] focus:border-[#202E07] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="patient-phone" className="block text-xs font-medium text-black">
                  Phone Number *
                </label>
                <input
                  id="patient-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1.5 w-full rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] px-3.5 py-2.5 font-mono text-sm text-black placeholder:text-[#A6AAA0] focus:border-[#202E07] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="patient-email" className="block text-xs font-medium text-black">
                  Email Address *
                </label>
                <input
                  id="patient-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-1.5 w-full rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] px-3.5 py-2.5 text-sm text-black placeholder:text-[#A6AAA0] focus:border-[#202E07] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="patient-date-review" className="block text-xs font-medium text-black">
                  Preferred Date
                </label>
                <input
                  id="patient-date-review"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] px-3.5 py-2.5 font-mono text-sm text-black tabular-nums focus:border-[#202E07] focus:bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="patient-notes" className="block text-xs font-medium text-black">
                  Additional Information (Optional)
                </label>
                <textarea
                  id="patient-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mention specific doctor-prescribed tests, fasting queries, or wheelchair/senior assistance needs."
                  className="mt-1.5 w-full rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] px-3.5 py-2.5 text-sm text-black placeholder:text-[#A6AAA0] focus:border-[#202E07] focus:bg-white"
                />
              </div>
            </div>

            <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-[#404040] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded-sm border-[#404040] accent-[#202E07]"
              />
              <span>
                I consent to Klara Diagnostics using my contact details solely to verify availability,
                share test preparation guidance, and coordinate this appointment enquiry. I understand
                my slot is provisional until confirmed by the centre.
              </span>
            </label>
          </div>
        )}

        {/* Validation Feedback */}
        {error && (
          <div
            role="alert"
            className="mt-5 flex items-center gap-2 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-900"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Action Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9EBE5] pt-6">
          <div>
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setStep((s) => (s - 1) as 1 | 2 | 3 | 4);
                }}
                className="inline-flex items-center gap-2 rounded-sm border border-[#E9EBE5] px-4 py-2.5 text-sm font-medium text-black transition-colors hover:border-black"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs text-[#404040]">
                <ShieldCheck className="h-4 w-4 text-[#202E07]" />
                <span>Private &amp; secure enquiry handling</span>
              </span>
            )}
          </div>

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-7 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#c6e88c]"
            >
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
