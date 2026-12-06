/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RouterProvider, useRouter } from './router/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import {
  DiagnosticsOverviewPage,
  BloodLaboratoryPage,
  UltrasoundServicePage,
  XRayServicePage,
  EcgServicePage,
  TmtServicePage,
} from './pages/ServiceDetailPage';
import { HealthPackagesPage, HealthPackageDetailPage } from './pages/HealthPackagesPage';
import {
  DepartmentsPage,
  DepartmentDetailPage,
  DoctorsPage,
} from './pages/DepartmentsDoctorsPage';
import {
  AboutPage,
  FacilitiesPage,
  PatientInformationPage,
  PatientGuideDetailPage,
  BlogPage,
  BlogArticlePage,
  FaqsPage,
  BookAppointmentPage,
  ContactPage,
  LegalPage,
  NotFoundPage,
} from './pages/EditorialPages';

const RouteView: React.FC = () => {
  const { path } = useRouter();

  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/diagnostics') return <DiagnosticsOverviewPage />;
  if (path === '/diagnostics/blood-laboratory') return <BloodLaboratoryPage />;
  if (path === '/diagnostics/ultrasound') return <UltrasoundServicePage />;
  if (path === '/diagnostics/x-ray') return <XRayServicePage />;
  if (path === '/diagnostics/ecg') return <EcgServicePage />;
  if (path === '/diagnostics/tmt') return <TmtServicePage />;

  if (path === '/health-packages') return <HealthPackagesPage />;
  if (path.startsWith('/health-packages/')) {
    return <HealthPackageDetailPage slug={path.replace('/health-packages/', '')} />;
  }

  if (path === '/departments') return <DepartmentsPage />;
  if (path.startsWith('/departments/')) {
    return <DepartmentDetailPage slug={path.replace('/departments/', '')} />;
  }

  if (path === '/doctors') return <DoctorsPage />;
  if (path === '/facilities') return <FacilitiesPage />;

  if (path === '/patient-information') return <PatientInformationPage />;
  if (path.startsWith('/patient-information/')) {
    return <PatientGuideDetailPage slug={path.replace('/patient-information/', '')} />;
  }

  if (path === '/blog') return <BlogPage />;
  if (path.startsWith('/blog/')) {
    return <BlogArticlePage slug={path.replace('/blog/', '')} />;
  }

  if (path === '/faqs') return <FaqsPage />;
  if (path === '/book-appointment') return <BookAppointmentPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/privacy-policy') return <LegalPage type="privacy" />;
  if (path === '/terms') return <LegalPage type="terms" />;

  return <NotFoundPage />;
};

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-white text-black">
        <Navbar />
        <div className="flex-1">
          <RouteView />
        </div>
        <Footer />
      </div>
    </RouterProvider>
  );
}
