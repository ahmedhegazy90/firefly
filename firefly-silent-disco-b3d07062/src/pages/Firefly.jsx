import React, { useRef } from 'react';
import HeroSection from '@/components/landing/HeroSection';
import EventDetails from '@/components/landing/EventDetails';
import AboutSection from '@/components/landing/AboutSection';
import RegistrationForm from '@/components/landing/RegistrationForm';
import Footer from '@/components/landing/Footer';

export default function Firefly() {
  const registrationRef = useRef(null);

  const scrollToRegister = () => {
    registrationRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <HeroSection onScrollToRegister={scrollToRegister} />
      <EventDetails />
      <AboutSection />
      <RegistrationForm formRef={registrationRef} />
      <Footer />
    </div>
  );
}