import React from 'react';
import Navbar from "./Components/Navbar"
import HeroStudio from "./Components/HeroStudio"
import ShortFormSection from './Components/ShortFormSection';
import FullVideosSection from './Components/FullVideosSection';
import WorkflowSection from './Components/WorkflowSection';
import ComparisonAndTools from './Components/ComparisonAndTools';
import VideoModal from './Components/VideoModal';
import ContactFooter from './Components/ContactFooter';
export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0D12] text-gray-100">
      <Navbar />
      <main>
        <HeroStudio />
        <ShortFormSection />
        <FullVideosSection />
        <WorkflowSection />
        <ComparisonAndTools />
        <VideoModal />
      </main>
      <ContactFooter />
    </div>
  );
}


