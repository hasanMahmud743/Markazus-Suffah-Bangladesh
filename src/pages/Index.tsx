import React from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import OurSpecialty from '@/components/OurSpecialty';
import CoursesPreview from '@/components/CoursesPreview';
import QuranImportance from '@/components/QuranImportance';
import ArabicImportance from '@/components/ArabicImportance';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <OurSpecialty />
      <CoursesPreview />
      <QuranImportance />
      <ArabicImportance />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
