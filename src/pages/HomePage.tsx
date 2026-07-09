import React from 'react';
import { Hero } from '../components/Hero';
import { PartnerSection } from '../components/PartnerSection';
import { FeaturedCourses } from '../components/FeaturedCourses';
import { WhyAndHow } from '../components/WhyAndHow';
import { ContextAndFuture } from '../components/ContextAndFuture';
import { BottomSections } from '../components/BottomSections';

export const HomePage = () => {
  return (
    <main>
      <Hero />
      <PartnerSection />
      <FeaturedCourses />
      <WhyAndHow />
      <ContextAndFuture />
      <BottomSections />
    </main>
  );
};
