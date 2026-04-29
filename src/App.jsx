import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import WelcomeScreen from './components/WelcomeScreen'
import HeroSection from './components/HeroSection'
import PhotoGallery from './components/PhotoGallery'
import InteractiveWishes from './components/InteractiveWishes'
import SurpriseElement from './components/SurpriseElement'

function App() {
  const [isEntered, setIsEntered] = useState(false)

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [isEntered]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-ivory selection:bg-gold/20 selection:text-navy">
      <AnimatePresence mode="wait">
        {!isEntered ? (
          <WelcomeScreen key="welcome" onEnter={() => setIsEntered(true)} />
        ) : (
          <main key="main" className="flex flex-col min-h-screen w-full relative z-10">
            <HeroSection />
            <PhotoGallery />
            <InteractiveWishes />
            <SurpriseElement />
          </main>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
