import React, { useState, useEffect } from 'react';
import Slide from './components/Slide';
import Controls from './components/Controls';
import MouseTrail from './components/MouseTrail';
import { presentationSlides } from './data/slides';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Trail Settings State
  const [trailColor, setTrailColor] = useState('236, 72, 153'); // Default Pink
  const [trailSize, setTrailSize] = useState(12);

  const currentSlideData = presentationSlides[currentSlideIndex];
  const totalSlides = presentationSlides.length;

  const handleNext = () => {
    if (currentSlideIndex < totalSlides - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  return (
    <div className={`${isDarkMode ? 'dark' : ''} h-screen w-screen overflow-hidden`}>
      <div className="min-h-screen w-full bg-[#FBFBFD] dark:bg-black flex flex-col overflow-hidden relative font-sans transition-colors duration-500">
        
        {/* Mouse Trail Effect with dynamic props */}
        <MouseTrail isDarkMode={isDarkMode} color={trailColor} size={trailSize} />

        {/* Ambient Aurora Background - Enhanced for Glass Effect Visibility */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-400/30 dark:bg-blue-600/30 rounded-full blur-[120px] animate-blob mix-blend-multiply dark:mix-blend-screen opacity-80" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-400/30 dark:bg-purple-600/30 rounded-full blur-[120px] animate-blob-reverse animation-delay-2000 mix-blend-multiply dark:mix-blend-screen opacity-80" />
          <div className="absolute top-[20%] right-[30%] w-[40%] h-[40%] bg-pink-300/30 dark:bg-pink-600/30 rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-screen opacity-70" />
          {/* Micro Animation Layer */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-transparent animate-pulse-glow pointer-events-none"></div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden z-10 relative">
          
          {/* Slide View Area */}
          <div className={`flex-1 flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] ${showNotes ? 'pr-[400px]' : 'pr-0'}`}>
            
            {/* Slide Container - The "Card" with Frosted Glass */}
            <div className="relative w-full max-w-[1280px] px-8 md:px-12">
               {/* Aspect Ratio Box 16:9 */}
               <div className="aspect-video w-full rounded-[32px] overflow-hidden 
                               border border-white/50 dark:border-white/10 
                               ring-1 ring-black/5 dark:ring-white/5
                               shadow-apple dark:shadow-apple-dark
                               backdrop-blur-xl bg-white/40 dark:bg-black/30
                               transition-colors duration-500
                               ">
                 <Slide data={currentSlideData} />
               </div>
            </div>

          </div>

          {/* Speaker Notes Sidebar - Frosted Glass Overlay */}
          <div 
            className={`absolute right-4 top-4 bottom-4 w-[380px] rounded-3xl 
              bg-white/70 dark:bg-black/80 backdrop-blur-xl 
              border border-white/40 dark:border-white/10 
              shadow-glass transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] z-20 flex flex-col overflow-hidden
              ${showNotes ? 'translate-x-0' : 'translate-x-[120%]'}
            `}
          >
            <div className="p-6 border-b border-gray-200/50 dark:border-white/10 bg-white/30 dark:bg-white/5 flex justify-between items-center">
              <h3 className="text-apple-text dark:text-white font-semibold text-sm uppercase tracking-wide flex items-center">
                Speaker Notes
              </h3>
              <span className="text-xs text-apple-subtext dark:text-gray-300 font-medium bg-black/5 dark:bg-white/10 px-2 py-1 rounded-full">
                Slide {currentSlideData.id}
              </span>
            </div>
            <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
              <div className="prose prose-slate dark:prose-invert prose-p:text-apple-text/90 dark:prose-p:text-white dark:prose-headings:text-white dark:text-white prose-p:leading-loose prose-p:text-base">
                <p className="whitespace-pre-wrap">
                  {currentSlideData.speakerNotes}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Navigation Dock with Settings Props */}
        <Controls 
          currentSlide={currentSlideIndex + 1}
          totalSlides={totalSlides}
          onNext={handleNext}
          onPrev={handlePrev}
          showNotes={showNotes}
          onToggleNotes={() => setShowNotes(!showNotes)}
          isDarkMode={isDarkMode}
          onToggleTheme={toggleTheme}
          trailColor={trailColor}
          onUpdateTrailColor={setTrailColor}
          trailSize={trailSize}
          onUpdateTrailSize={setTrailSize}
        />
      </div>
    </div>
  );
};

export default App;