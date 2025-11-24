import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Mic, MicOff, Moon, Sun, Settings2, X } from 'lucide-react';

interface ControlsProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  showNotes: boolean;
  onToggleNotes: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  // Trail Settings
  trailColor: string;
  onUpdateTrailColor: (color: string) => void;
  trailSize: number;
  onUpdateTrailSize: (size: number) => void;
}

const Controls: React.FC<ControlsProps> = ({ 
  currentSlide, 
  totalSlides, 
  onNext, 
  onPrev,
  showNotes,
  onToggleNotes,
  isDarkMode,
  onToggleTheme,
  trailColor,
  onUpdateTrailColor,
  trailSize,
  onUpdateTrailSize
}) => {
  const [showSettings, setShowSettings] = useState(false);

  // RGB colors for settings
  const colors = [
    { name: 'Pink', value: '236, 72, 153', hex: '#EC4899' },
    { name: 'Blue', value: '59, 130, 246', hex: '#3B82F6' },
    { name: 'Cyan', value: '6, 182, 212', hex: '#06B6D4' },
    { name: 'Green', value: '16, 185, 129', hex: '#10B981' },
    { name: 'Orange', value: '249, 115, 22', hex: '#F97316' },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-4">
      
      {/* Settings Popup Panel */}
      {showSettings && (
        <div className="mb-2 bg-white/80 dark:bg-black/80 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl p-4 shadow-2xl w-64 animate-float">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold uppercase text-apple-subtext dark:text-gray-400 tracking-wider">Effect Settings</span>
            <button onClick={() => setShowSettings(false)} className="text-apple-text dark:text-white hover:opacity-70">
              <X size={14} />
            </button>
          </div>
          
          {/* Color Picker */}
          <div className="mb-4">
            <label className="text-xs text-apple-text dark:text-gray-300 font-medium mb-2 block">Trail Color</label>
            <div className="flex justify-between gap-1">
              {colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => onUpdateTrailColor(c.value)}
                  className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${trailColor === c.value ? 'border-white ring-2 ring-black/20 dark:ring-white/50' : 'border-transparent'}`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Size Slider */}
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-xs text-apple-text dark:text-gray-300 font-medium">Trail Size</label>
              <span className="text-xs text-apple-subtext">{trailSize}px</span>
            </div>
            <input 
              type="range" 
              min="4" 
              max="30" 
              value={trailSize} 
              onChange={(e) => onUpdateTrailSize(Number(e.target.value))}
              className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-apple-blue dark:accent-pink-500"
            />
          </div>
        </div>
      )}

      {/* Main Control Bar */}
      <div className="bg-black/80 dark:bg-white/20 backdrop-blur-xl text-white rounded-full px-6 py-3 shadow-2xl flex items-center gap-6 transition-all duration-300 hover:bg-black/90 dark:hover:bg-white/30 border border-white/10">
        
        {/* Prev Button */}
        <button 
          onClick={onPrev}
          disabled={currentSlide === 1}
          className="p-2 rounded-full hover:bg-white/20 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Counter */}
        <div className="font-medium text-sm font-mono tracking-widest">
          {currentSlide.toString().padStart(2, '0')} 
          <span className="text-white/40 mx-2">/</span> 
          {totalSlides.toString().padStart(2, '0')}
        </div>

        {/* Next Button */}
        <button 
          onClick={onNext}
          disabled={currentSlide === totalSlides}
          className="p-2 rounded-full hover:bg-white/20 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <ChevronRight size={20} />
        </button>

        {/* Divider */}
        <div className="w-px h-4 bg-white/20"></div>

        {/* Notes Toggle */}
         <button
          onClick={onToggleNotes}
          className={`flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
            showNotes 
              ? 'bg-white text-black' 
              : 'hover:bg-white/20 text-white'
          }`}
          title="Toggle Notes"
        >
          {showNotes ? <Mic size={14} className="fill-current" /> : <MicOff size={14} />}
          <span className="hidden sm:inline">Notes</span>
        </button>

        {/* Divider */}
        <div className="w-px h-4 bg-white/20"></div>

        {/* Settings Toggle */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`p-2 rounded-full transition-colors text-white ${showSettings ? 'bg-white/20' : 'hover:bg-white/20'}`}
          title="Effect Settings"
        >
          <Settings2 size={16} />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-full hover:bg-white/20 transition-colors text-white"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </div>
  );
};

export default Controls;