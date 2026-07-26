import React, { useState } from 'react';
import { initialClinicData, ClinicData } from './data/clinicData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStats } from './components/TrustStats';
import { ServicesGrid } from './components/ServicesGrid';
import { DoctorProfile } from './components/DoctorProfile';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { TreatmentShowcase } from './components/TreatmentShowcase';
import { LocationAndHours } from './components/LocationAndHours';
import { FaqSection } from './components/FaqSection';
import { WhatsAppBookingModal } from './components/WhatsAppBookingModal';
import { DataConfiguratorDrawer } from './components/DataConfiguratorDrawer';
import { MobileQuickDock } from './components/MobileQuickDock';
import { Footer } from './components/Footer';

export default function App() {
  const [data, setData] = useState<ClinicData>(initialClinicData);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [configuratorOpen, setConfiguratorOpen] = useState(false);

  const handleOpenBookingModal = (serviceName?: string) => {
    setPreselectedService(serviceName);
    setBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setBookingModalOpen(false);
  };

  const handleServiceSelect = (serviceName: string) => {
    setPreselectedService(serviceName);
    setBookingModalOpen(true);
  };

  const handleUpdateData = (newData: ClinicData) => {
    setData(newData);
  };

  const handleResetData = () => {
    setData(initialClinicData);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-sky-100 selection:text-sky-900 flex flex-col">
      
      {/* Header Navigation */}
      <Header
        data={data}
        onOpenBookingModal={handleOpenBookingModal}
        onOpenConfigurator={() => setConfiguratorOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero
          data={data}
          onOpenBookingModal={handleOpenBookingModal}
          onSearchSelectService={handleServiceSelect}
        />

        {/* Key Metrics Bar */}
        <TrustStats data={data} />

        {/* Services & Treatments Grid */}
        <ServicesGrid
          data={data}
          onSelectService={handleServiceSelect}
        />

        {/* Doctor Qualifications & Profile */}
        <DoctorProfile
          data={data}
          onOpenBookingModal={() => handleOpenBookingModal()}
        />

        {/* Google Maps 5-Star Reviews Proof */}
        <GoogleReviewsSection
          data={data}
          onOpenBookingModal={() => handleOpenBookingModal()}
        />

        {/* Clinical Case Transformations */}
        <TreatmentShowcase
          data={data}
          onOpenBookingModal={handleOpenBookingModal}
        />

        {/* Google Maps Location, Metro Guide & Timings */}
        <LocationAndHours
          data={data}
          onOpenBookingModal={() => handleOpenBookingModal()}
        />

        {/* Frequently Asked Questions */}
        <FaqSection
          data={data}
          onOpenBookingModal={() => handleOpenBookingModal()}
        />

      </main>

      {/* Footer */}
      <Footer
        data={data}
        onOpenBookingModal={() => handleOpenBookingModal()}
        onOpenConfigurator={() => setConfiguratorOpen(true)}
      />

      {/* Sticky Mobile Conversion Bar */}
      <MobileQuickDock
        data={data}
        onOpenBookingModal={() => handleOpenBookingModal()}
      />

      {/* WhatsApp Booking Modal */}
      <WhatsAppBookingModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBookingModal}
        data={data}
        preselectedService={preselectedService}
      />

      {/* Live Data Configurator Drawer */}
      <DataConfiguratorDrawer
        isOpen={configuratorOpen}
        onClose={() => setConfiguratorOpen(false)}
        data={data}
        onUpdateData={handleUpdateData}
        onResetData={handleResetData}
      />

    </div>
  );
}
