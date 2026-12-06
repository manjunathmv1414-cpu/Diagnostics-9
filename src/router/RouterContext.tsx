import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export interface BookingPrefill {
  service?: string;
  departmentOrDetail?: string;
}

interface RouterContextValue {
  path: string;
  navigate: (to: string, prefill?: BookingPrefill) => void;
  bookingPrefill: BookingPrefill;
  setBookingPrefill: (prefill: BookingPrefill) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
  bookingPrefill: {},
  setBookingPrefill: () => {},
});

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '') return '/';
  const cleaned = rawPath.split('?')[0].split('#')[0];
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    return cleaned.slice(0, -1);
  }
  return cleaned;
}

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Klara Diagnostics — Multi-Speciality Diagnostics Centre',
    description:
      'Discover blood laboratory testing, ultrasound, X-ray, ECG, TMT cardiac screening, preventive health packages, and doctor consultations at Klara Diagnostics.',
  },
  '/about': {
    title: 'About Us | Klara Diagnostics',
    description:
      'Learn about Klara Diagnostics, our patient-focused clinical philosophy, diagnostic accuracy standards, and modern testing environment.',
  },
  '/diagnostics': {
    title: 'Diagnostic Services | Klara Diagnostics',
    description:
      'Explore blood laboratory testing, ultrasound scans, digital X-ray, ECG, TMT cardiac assessments, preventive packages, and specialist consultations.',
  },
  '/diagnostics/blood-laboratory': {
    title: 'Blood Laboratory Services & Blood Test Lab | Klara Diagnostics',
    description:
      'Routine blood tests, biochemistry, haematology, thyroid, lipid, and preventive laboratory panels with clear fasting and preparation guidance.',
  },
  '/diagnostics/ultrasound': {
    title: 'Ultrasound Scan Services | Klara Diagnostics',
    description:
      'Radiation-free abdominal, pelvic, thyroid, KUB, obstetric, and vascular Doppler ultrasound scanning in a calm private suite.',
  },
  '/diagnostics/x-ray': {
    title: 'Digital X-Ray Centre | Klara Diagnostics',
    description:
      'Digital chest, spine, joint, and orthopaedic X-ray imaging with careful patient positioning and prompt radiologist reporting.',
  },
  '/diagnostics/ecg': {
    title: 'ECG Test — Electrocardiogram | Klara Diagnostics',
    description:
      'Quick, non-invasive resting 12-lead ECG testing to evaluate heart rate, rhythm, and electrical conduction pathways.',
  },
  '/diagnostics/tmt': {
    title: 'TMT Test — Supervised Treadmill Cardiac Stress Test | Klara Diagnostics',
    description:
      'Medically supervised Treadmill Test (TMT) monitoring cardiac rhythm and blood pressure response during graduated physical activity.',
  },
  '/health-packages': {
    title: 'Preventive Health Check-up Packages | Klara Diagnostics',
    description:
      'Compare Basic, Comprehensive, Women’s, Men’s, and Senior Citizen preventive health check-up packages at Klara Diagnostics.',
  },
  '/departments': {
    title: 'Medical Departments & Consultations | Klara Diagnostics',
    description:
      'Explore Internal Medicine, Cardiology Diagnostics, Radiology & Imaging, Clinical Pathology, and Women’s Preventive Diagnostics.',
  },
  '/doctors': {
    title: 'Doctor Consultations & Clinical Directory | Klara Diagnostics',
    description:
      'Request specialist consultations across our diagnostic departments for preventive planning and thoughtful report interpretation.',
  },
  '/facilities': {
    title: 'Our Diagnostic Environment & Facilities | Klara Diagnostics',
    description:
      'Tour our patient-centred reception, laboratory, ultrasound suite, digital X-ray room, cardiac testing bay, and consultation spaces.',
  },
  '/patient-information': {
    title: 'Patient Information & Preparation Guides | Klara Diagnostics',
    description:
      'Essential test preparation guidelines, fasting instructions, appointment policies, and diagnostic report collection details.',
  },
  '/blog': {
    title: 'Health Insights & Diagnostic Journal | Klara Diagnostics',
    description:
      'Clear, medically grounded articles on preparing for blood tests, ultrasound imaging, ECG, TMT, and annual health screening.',
  },
  '/faqs': {
    title: 'Frequently Asked Questions | Klara Diagnostics',
    description:
      'Answers to common questions about blood tests, fasting, ultrasound, X-ray, ECG, TMT, health packages, and report collection.',
  },
  '/book-appointment': {
    title: 'Book an Appointment | Klara Diagnostics',
    description:
      'Plan your diagnostic visit online. Select a test, health package, or doctor consultation and request a preferred appointment slot.',
  },
  '/contact': {
    title: 'Contact Us & Location | Klara Diagnostics',
    description:
      'Reach Klara Diagnostics by phone or enquiry form, view centre hours, and get directions to our Indiranagar diagnostics facility.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Klara Diagnostics',
    description: 'How Klara Diagnostics protects patient enquiry details and diagnostic privacy.',
  },
  '/terms': {
    title: 'Terms & Conditions | Klara Diagnostics',
    description: 'Operating terms, appointment policies, and educational notice for Klara Diagnostics.',
  },
};

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const matched = ROUTE_SEO[path];
    if (matched) {
      document.title = matched.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', matched.description);
    }
  }, [path]);

  const navigate = useCallback((to: string, prefill?: BookingPrefill) => {
    if (prefill) {
      setBookingPrefill(prefill);
    }

    if (to.startsWith('#')) {
      const target = document.querySelector(to);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    const [pathnamePart, hashPart] = to.split('#');
    const targetPath = normalizePath(pathnamePart || '/');

    if (targetPath !== path) {
      window.history.pushState({}, '', targetPath + (hashPart ? `#${hashPart}` : ''));
      setPath(targetPath);
    }

    if (hashPart) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [path]);

  return (
    <RouterContext.Provider value={{ path, navigate, bookingPrefill, setBookingPrefill }}>
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  prefill?: BookingPrefill;
}

export const Link: React.FC<LinkProps> = ({ to, prefill, onClick, children, ...rest }) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (onClick) onClick(e);
    navigate(to, prefill);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
