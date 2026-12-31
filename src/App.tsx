import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { VehicleCategory } from './data/travelData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TamilNaduCircuits } from './components/TamilNaduCircuits';
import { FleetSection } from './components/FleetSection';
import { SpecialBusSection } from './components/SpecialBusSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { ContactSection, Footer } from './components/ContactSection';
import { EnquiryModal } from './components/EnquiryModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedVehicleName, setSelectedVehicleName] = useState<string | undefined>(
    undefined
  );

  const openGeneralEnquiry = () => {
    setSelectedVehicleName(undefined);
    setEnquiryOpen(true);
  };

  const openVehicleEnquiry = (vehicle: VehicleCategory) => {
    setSelectedVehicleName(vehicle.name);
    setEnquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0908] text-[#F5F1EA]">
        <Header onOpenEnquiry={openGeneralEnquiry} />

        <main>
          {/* 1. Deep Obsidian & Champagne Gold Cinematic Hero (Three.js + GSAP) */}
          <HeroSection onOpenEnquiry={openGeneralEnquiry} />

          {/* 2. Warm Ivory Editorial Corridors (High Contrast Shift) */}
          <TamilNaduCircuits />

          {/* 3. Deep Obsidian Interactive Vehicle Showroom */}
          <FleetSection onEnquireVehicle={openVehicleEnquiry} />

          {/* 4. Premium Charcoal Special Luxury Bus 5-Angle Gallery */}
          <SpecialBusSection />

          {/* 5. Warm Ivory Interactive Travel Experiences Showcase */}
          <ExperiencesSection />

          {/* 6. Charcoal WhatsApp Enquiry Concierge & Embedded Google Maps */}
          <ContactSection />
        </main>

        <Footer />

        <FloatingWhatsApp onOpenEnquiry={openGeneralEnquiry} />

        <EnquiryModal
          open={enquiryOpen}
          initialVehicleName={selectedVehicleName}
          onClose={() => setEnquiryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
