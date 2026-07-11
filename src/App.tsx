/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { EsolCoursePage } from './pages/EsolCoursePage';
import { DppCoursePage } from './pages/DppCoursePage';
import { EthicalAiCoursePage } from './pages/EthicalAiCoursePage';
import { EnrollPage } from './pages/EnrollPage';
import { ScrollToTop } from './components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses/esol-international" element={<EsolCoursePage />} />
        <Route path="/courses/digital-product-passport" element={<DppCoursePage />} />
        <Route path="/courses/ethical-responsible-ai" element={<EthicalAiCoursePage />} />
        <Route path="/enroll" element={<EnrollPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
