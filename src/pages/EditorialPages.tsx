import React, { useState } from 'react';
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Check,
  ChevronDown,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { Link, useRouter } from '../router/RouterContext';
import {
  MEDIA,
  CENTRE_INFO,
  FACILITIES,
  PATIENT_GUIDES,
  BLOG_ARTICLES,
  FAQ_ITEMS,
} from '../data/diagnosticsData';
import { ResilientImage } from '../components/ScientificGraphics';
import { AppointmentBookingForm } from '../components/AppointmentBookingForm';

/* ============================================================================
   ABOUT US PAGE
   ============================================================================ */
export const AboutPage: React.FC = () => (
  <main className="bg-white">
    <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs text-[#202E07]">About Klara Diagnostics</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            Clinical precision shaped around a calmer patient experience.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#404040]">
            Klara Diagnostics was conceived to bridge scientific rigour and human comfort. Instead
            of crowded hospital corridors and unclear testing workflows, our centre offers quiet
            architectural spaces, transparent test preparation guidance, and coordinated reporting
            across laboratory, imaging, and cardiac diagnostics.
          </p>
        </div>
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-sm border border-[#E9EBE5]">
            <ResilientImage
              src={MEDIA.heroLab}
              alt="Clinical diagnostic laboratory workspace at Klara Diagnostics"
              loading="eager"
              className="h-80 w-full object-cover sm:h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              num: '01',
              title: 'Disciplined Workflow',
              body: 'Clear sample identification, documented preparation verification, and structured clinician reporting across every modality.',
            },
            {
              num: '02',
              title: 'Patient Transparency',
              body: 'Straightforward preparation instructions, honest timelines, and no fabricated medical claims or unsolicited upselling.',
            },
            {
              num: '03',
              title: 'Integrated Guidance',
              body: 'Connecting blood laboratory, ultrasound, X-ray, ECG, and TMT services with physician follow-up when clinical context matters.',
            },
          ].map((pillar) => (
            <div key={pillar.num} className="rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-8">
              <span className="font-mono text-xs text-[#202E07]">{pillar.num}</span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-black">{pillar.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#404040]">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </main>
);

/* ============================================================================
   FACILITIES PAGE
   ============================================================================ */
export const FacilitiesPage: React.FC = () => (
  <main className="bg-white">
    <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <p className="font-mono text-xs text-[#202E07]">Our Diagnostic Environment</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
          Spaces designed for diagnostic clarity and patient ease.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#404040]">
          From acoustic privacy in ultrasound and consultation suites to unhurried morning waiting
          zones, every room supports a calm diagnostic visit. Spaces awaiting on-site photography
          are transparently marked below.
        </p>
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2">
        {FACILITIES.map((fac) => (
          <figure key={fac.id} className="rounded-sm border border-[#E9EBE5] bg-white p-4">
            <div className="overflow-hidden rounded-sm">
              <ResilientImage
                src={fac.image}
                alt={fac.imageAlt}
                fallbackLabel={fac.title}
                fallbackSubtitle="On-site facility photograph placeholder — pending centre upload"
                className="h-64 w-full object-cover sm:h-72"
              />
            </div>
            <figcaption className="mt-4 flex items-start justify-between gap-4 px-1">
              <div>
                <p className="font-mono text-[11px] text-[#202E07]">{fac.category}</p>
                <h2 className="mt-1 font-display text-lg font-semibold text-black">{fac.title}</h2>
                <p className="mt-1 text-sm text-[#404040]">{fac.caption}</p>
              </div>
              <span className="font-mono text-[11px] text-[#404040] whitespace-nowrap shrink-0">
                {fac.isVisualConcept ? 'Architectural Preview' : 'Photo Pending'}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  </main>
);

/* ============================================================================
   PATIENT INFORMATION & GUIDE DETAIL PAGES
   ============================================================================ */
export const PatientInformationPage: React.FC = () => (
  <main className="bg-white">
    <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <p className="font-mono text-xs text-[#202E07]">Patient Information Centre</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
          Know before you visit.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#404040]">
          Review preparation instructions, fasting timelines, appointment policies, and report
          collection workflows so your diagnostic visit runs smoothly.
        </p>
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
        {PATIENT_GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            to={`/patient-information/${guide.slug}`}
            className="group flex flex-col justify-between rounded-sm border border-[#E9EBE5] bg-white p-7 transition-colors hover:border-[#202E07] hover:bg-[#F8F9F6]"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-xs text-[#202E07]">
                <span>{guide.number}</span>
                <span className="text-[#404040]">{guide.readTime}</span>
              </div>
              <h2 className="mt-3 font-display text-xl font-semibold text-black">{guide.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#404040]">{guide.summary}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-black group-hover:text-[#202E07]">
              <span>Read guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  </main>
);

export const PatientGuideDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const guide = PATIENT_GUIDES.find((g) => g.slug === slug) || PATIENT_GUIDES[0];

  return (
    <main className="bg-white">
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            to="/patient-information"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#202E07] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Patient Information Centre</span>
          </Link>
          <p className="mt-6 font-mono text-xs text-[#202E07]">
            Guide {guide.number} · {guide.readTime}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-black sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#404040]">{guide.summary}</p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
          {guide.sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="font-display text-2xl font-semibold text-black">{sec.heading}</h2>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#404040]">
                {sec.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#202E07]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="rounded-sm border border-[#202E07]/20 bg-[#EDF3E4]/60 p-6 text-xs leading-relaxed text-[#404040]">
            <strong className="font-semibold text-black">Clinical Guidance Note: </strong>
            {guide.medicalNote}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E9EBE5] pt-8">
            <Link
              to="/faqs"
              className="text-sm font-medium text-black underline underline-offset-4 hover:text-[#202E07]"
            >
              Browse Frequently Asked Questions
            </Link>
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3 text-sm font-semibold text-black hover:bg-[#c6e88c]"
            >
              <span>Book an Appointment</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

/* ============================================================================
   BLOG / HEALTH INSIGHTS & ARTICLE DETAIL
   ============================================================================ */
export const BlogPage: React.FC = () => (
  <main className="bg-white">
    <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <p className="font-mono text-xs text-[#202E07]">Health Insights &amp; Journal</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
          Clear perspectives on diagnostic testing and preventive care.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#404040]">
          Educational articles written to help patients understand preparation steps, imaging
          modalities, and preventive check-ups without medical jargon.
        </p>
      </div>
    </section>

    <section className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2">
        {BLOG_ARTICLES.map((post) => (
          <Link
            key={post.slug}
            to={`/blog/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-sm border border-[#E9EBE5] bg-white transition-colors hover:border-[#202E07]"
          >
            <div className="overflow-hidden">
              <ResilientImage
                src={post.image}
                alt={post.imageAlt}
                className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <p className="font-mono text-xs text-[#202E07]">
                  {post.category} · {post.publishedDate} · {post.readTime}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-black group-hover:text-[#202E07]">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#404040]">{post.excerpt}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-black">
                <span>Read article</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  </main>
);

export const BlogArticlePage: React.FC<{ slug: string }> = ({ slug }) => {
  const post = BLOG_ARTICLES.find((a) => a.slug === slug) || BLOG_ARTICLES[0];
  return (
    <main className="bg-white">
      <article>
        <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-14 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#202E07] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Health Insights</span>
            </Link>
            <p className="mt-6 font-mono text-xs text-[#202E07]">
              {post.category} · {post.publishedDate} · {post.readTime}
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-black sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#404040]">{post.excerpt}</p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="overflow-hidden rounded-sm border border-[#E9EBE5]">
            <ResilientImage
              src={post.image}
              alt={post.imageAlt}
              loading="eager"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>

          <div className="mt-10 space-y-8">
            {post.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="font-display text-2xl font-semibold text-black">{sec.heading}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#404040]">{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-sm border border-[#202E07]/20 bg-[#EDF3E4]/60 p-7">
            <p className="font-mono text-xs text-[#202E07]">Key Takeaways</p>
            <ul className="mt-3 space-y-2.5 text-sm text-black">
              {post.keyTakeaways.map((tk) => (
                <li key={tk} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#202E07]" />
                  <span>{tk}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#404040]">
              Educational content only. Always consult a qualified physician for personal medical
              advice or interpretation of diagnostic reports.
            </p>
          </div>
        </div>
      </article>
    </main>
  );
};

/* ============================================================================
   FAQS PAGE
   ============================================================================ */
export const FaqsPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <main className="bg-white">
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="font-mono text-xs text-[#202E07]">Frequently Asked Questions</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            Your questions, clearly answered.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#404040]">
            Everything you need to know about booking blood tests, ultrasound, digital X-ray, ECG,
            TMT, preventive health packages, and report collection.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="divide-y divide-[#E9EBE5] border-y border-[#E9EBE5]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              const num = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-sm font-mono text-xs tabular-nums ${
                          isOpen ? 'bg-[#D6F1A7] font-semibold text-black' : 'text-[#404040]'
                        }`}
                      >
                        {num}
                      </span>
                      <span className="font-display text-base font-semibold text-black">
                        {item.q}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#202E07] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pl-11 text-sm leading-relaxed text-[#404040]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

/* ============================================================================
   DEDICATED APPOINTMENT BOOKING PAGE
   ============================================================================ */
export const BookAppointmentPage: React.FC = () => {
  const { bookingPrefill } = useRouter();

  return (
    <main className="bg-white">
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <p className="font-mono text-xs text-[#202E07]">Appointment Scheduling</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            Let’s plan your visit.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#404040]">
            Complete the four-step enquiry below. Our patient coordination desk verifies slot
            availability and shares preparation instructions directly with you.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <AppointmentBookingForm prefill={bookingPrefill} />
          </div>
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-6">
              <p className="font-mono text-xs text-[#202E07]">Direct Telephone Desk</p>
              <a
                href={CENTRE_INFO.phoneHref}
                className="mt-2 inline-flex items-center gap-2 font-mono text-lg font-semibold text-black hover:underline"
              >
                <Phone className="h-4 w-4 text-[#202E07]" />
                <span>{CENTRE_INFO.phoneDisplay}</span>
              </a>
              <p className="mt-3 text-xs leading-relaxed text-[#404040]">
                {CENTRE_INFO.hoursShort}
              </p>
            </div>
            <div className="rounded-sm border border-[#E9EBE5] bg-white p-6 text-xs leading-relaxed text-[#404040]">
              <p className="font-display text-sm font-semibold text-black">Before You Arrive</p>
              <ul className="mt-3 space-y-2">
                <li>· Bring your physician’s test requisition slip if applicable.</li>
                <li>· Carry a valid government photo ID for report verification.</li>
                <li>· Confirm fasting requirements for blood sugar or lipid panels.</li>
              </ul>
              <Link
                to="/patient-information"
                className="mt-4 inline-flex items-center gap-1.5 font-semibold text-[#202E07] underline underline-offset-4"
              >
                <span>View preparation guides</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

/* ============================================================================
   CONTACT PAGE
   ============================================================================ */
export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message.trim()) {
      setError('Please enter your name, a valid email address, and your enquiry message.');
      return;
    }
    setSent(true);
  };

  return (
    <main className="bg-white">
      <section className="border-b border-[#E9EBE5] bg-[#F8F9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <p className="font-mono text-xs text-[#202E07]">Contact Klara Diagnostics</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-black sm:text-5xl">
            Speak with our patient coordination team.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#404040]">
            Reach us for test availability, package details, preparation questions, or directions
            to our centre.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] p-7 space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-[#202E07]" />
                <div>
                  <p className="font-mono text-xs text-[#202E07]">Phone</p>
                  <a href={CENTRE_INFO.phoneHref} className="font-mono text-base font-semibold text-black hover:underline">
                    {CENTRE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-[#202E07]" />
                <div>
                  <p className="font-mono text-xs text-[#202E07]">Email</p>
                  <a href={`mailto:${CENTRE_INFO.email}`} className="text-sm font-medium text-black hover:underline">
                    {CENTRE_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#202E07]" />
                <div>
                  <p className="font-mono text-xs text-[#202E07]">Centre Address</p>
                  <p className="text-sm text-black">{CENTRE_INFO.addressLine1}</p>
                  <p className="text-sm text-[#404040]">{CENTRE_INFO.addressLine2}</p>
                  <a
                    href={CENTRE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#202E07] underline underline-offset-4"
                  >
                    <span>Directions on Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-[#202E07]" />
                <div>
                  <p className="font-mono text-xs text-[#202E07]">Working Hours</p>
                  <div className="mt-1 space-y-1 text-xs text-[#404040]">
                    {CENTRE_INFO.hoursDetailed.map((row) => (
                      <p key={row.days}>
                        <span className="font-medium text-black">{row.days}:</span> {row.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#E9EBE5] bg-white p-7 sm:p-10">
              {sent ? (
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#202E07] text-[#D6F1A7]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-black">
                    Enquiry sent to our team.
                  </h2>
                  <p className="mt-2 text-sm text-[#404040]">
                    Thank you, {name}. Our coordination desk will respond during working hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-6 rounded-sm border border-black px-5 py-2.5 text-sm font-medium text-black hover:bg-black hover:text-white"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="font-display text-2xl font-semibold text-black">
                    Send a general enquiry
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-black">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] px-3.5 py-2.5 text-sm text-black focus:border-[#202E07] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-black">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] px-3.5 py-2.5 text-sm text-black focus:border-[#202E07] focus:bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-medium text-black">
                      Message *
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our patient desk help you?"
                      className="mt-1.5 w-full rounded-sm border border-[#E9EBE5] bg-[#F8F9F6] px-3.5 py-2.5 text-sm text-black focus:border-[#202E07] focus:bg-white"
                    />
                  </div>
                  {error && (
                    <div role="alert" className="flex items-center gap-2 rounded-sm border border-red-300 bg-red-50 p-3 text-xs text-red-900">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3 text-sm font-semibold text-black hover:bg-[#c6e88c]"
                  >
                    <span>Submit Enquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

/* ============================================================================
   LEGAL PAGES & 404 PAGE
   ============================================================================ */
export const LegalPage: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  const isPrivacy = type === 'privacy';
  return (
    <main className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="font-mono text-xs text-[#202E07]">Legal &amp; Governance</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-black">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
        <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-[#404040]">
          {isPrivacy ? (
            <>
              <p>
                Klara Diagnostics handles patient contact information and appointment enquiries
                with strict confidentiality. Information submitted through our booking or contact
                forms is used solely to coordinate diagnostic services, share preparation
                instructions, and answer patient enquiries.
              </p>
              <p>
                Diagnostic reports are released exclusively to the tested individual or an
                explicitly authorised representative following identity verification at our
                patient desk.
              </p>
            </>
          ) : (
            <>
              <p>
                All diagnostic descriptions, preparation guidelines, and interactive visuals on
                this website are provided strictly for patient education and service discovery.
                Nothing on this website constitutes a medical diagnosis, treatment recommendation,
                or substitute for in-person clinical consultation.
              </p>
              <p>
                Online appointment requests remain provisional until slot availability is verified
                and confirmed by our patient coordination desk. For medical emergencies, please
                seek immediate emergency hospital care.
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
};

export const NotFoundPage: React.FC = () => (
  <main className="flex min-h-[60vh] items-center bg-white py-20">
    <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
      <p className="font-mono text-xs text-[#202E07]">404 · Page Not Found</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-black">
        We couldn’t find that page.
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#404040]">
        The diagnostic page or patient guide you requested may have moved. Return to our homepage
        or explore our diagnostic services below.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-sm bg-[#D6F1A7] px-6 py-3 text-sm font-semibold text-black hover:bg-[#c6e88c]"
        >
          <span>Return Home</span>
        </Link>
        <Link
          to="/diagnostics"
          className="inline-flex items-center gap-2 rounded-sm border border-black px-5 py-3 text-sm font-medium text-black hover:bg-black hover:text-white"
        >
          <span>Explore Diagnostics</span>
        </Link>
      </div>
    </div>
  </main>
);
