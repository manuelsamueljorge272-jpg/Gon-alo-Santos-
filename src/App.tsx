import { useState, useEffect, useCallback } from 'react';
import {
  CONFIG_STORAGE_KEY,
  DEFAULT_BARBERSHOP_CONFIG,
  type BarbershopConfig,
} from './config/barbershopConfig';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import { LocationContactSection } from './components/LocationContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { FloatingWhatsappButton } from './components/FloatingWhatsappButton';
import { OwnerConfigModal } from './components/OwnerConfigModal';

function loadStoredConfig(): BarbershopConfig {
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_BARBERSHOP_CONFIG;
    const parsed = JSON.parse(raw) as Partial<BarbershopConfig>;
    return {
      ...DEFAULT_BARBERSHOP_CONFIG,
      ...parsed,
      contact: {
        ...DEFAULT_BARBERSHOP_CONFIG.contact,
        ...(parsed.contact || {}),
      },
      socials: {
        ...DEFAULT_BARBERSHOP_CONFIG.socials,
        ...(parsed.socials || {}),
      },
      hours:
        Array.isArray(parsed.hours) && parsed.hours.length > 0
          ? parsed.hours
          : DEFAULT_BARBERSHOP_CONFIG.hours,
      services:
        Array.isArray(parsed.services) && parsed.services.length > 0
          ? parsed.services
          : DEFAULT_BARBERSHOP_CONFIG.services,
    };
  } catch {
    return DEFAULT_BARBERSHOP_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<BarbershopConfig>(() =>
    loadStoredConfig()
  );
  const [selectedService, setSelectedService] = useState<string>('');
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    document.title = `${config.brandName} — Estilo, Precisão e Cuidado Masculino`;
  }, [config.brandName]);

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('agendamento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceName: string) => {
      setSelectedService(serviceName);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleSaveConfig = useCallback((nextConfig: BarbershopConfig) => {
    setConfig(nextConfig);
    try {
      window.localStorage.setItem(
        CONFIG_STORAGE_KEY,
        JSON.stringify(nextConfig)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, []);

  const handleResetConfig = useCallback(() => {
    setConfig(DEFAULT_BARBERSHOP_CONFIG);
    try {
      window.localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col">
      <Header
        brandName={config.brandName}
        shortName={config.shortName}
        logoUrl={config.logoUrl}
        onBookClick={scrollToBooking}
      />

      <main className="flex-1">
        <HeroSection
          brandName={config.brandName}
          heroImageUrl={config.heroImageUrl}
          logoUrl={config.logoUrl}
          onBookClick={scrollToBooking}
        />

        <AboutSection />

        <ServicesSection
          services={config.services}
          onSelectService={handleSelectService}
        />

        <GallerySection items={config.gallery} />

        <BookingSection
          services={config.services}
          timeSlots={config.timeSlots}
          whatsappNumber={config.contact.whatsappNumber}
          selectedService={selectedService}
          onChangeService={setSelectedService}
          onOpenAdminConfig={() => setIsAdminOpen(true)}
        />

        <LocationContactSection
          config={config}
          onOpenAdminConfig={() => setIsAdminOpen(true)}
        />

        <FinalCtaSection onBookClick={scrollToBooking} />
      </main>

      <Footer
        config={config}
        onOpenAdminConfig={() => setIsAdminOpen(true)}
      />

      <FloatingWhatsappButton
        whatsappNumber={config.contact.whatsappNumber}
        onBookClick={scrollToBooking}
      />

      <OwnerConfigModal
        isOpen={isAdminOpen}
        config={config}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
        onClose={() => setIsAdminOpen(false)}
      />
    </div>
  );
}
