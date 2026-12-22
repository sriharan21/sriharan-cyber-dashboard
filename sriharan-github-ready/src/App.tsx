import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { InterestsSection } from './components/InterestsSection';
import { CustomCursor, IntroOverlay } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-[#0B0B0D]">
        <IntroOverlay />
        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <InterestsSection />
          <SkillsSection />
          <GallerySection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
