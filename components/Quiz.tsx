import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Question } from '../types';
import { Button } from './Button';
import { ChevronLeft, ChevronRight, CornerDownLeft } from 'lucide-react';

interface QuizProps {
  questions: Question[];
  onComplete: (answers: Record<number, number>) => void;
}

export const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  // Intensity: 0.0 to 1.0 based on answer (1=0.2, 5=1.0)
  const intensity = selectedOption ? (selectedOption / 5) : 0;
  const isHighIntensity = selectedOption ? selectedOption >= 4 : false;

  // Generate random scratches for the chaos effect
  const scratches = useMemo(() => {
    return Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      width: 50 + Math.random() * 400, // Varied lengths
      height: 1 + Math.random() * 3,   // Varied thickness for "ink" feel
      rotation: Math.random() * 360,   // Full 360 rotation
      animationDuration: 0.1 + Math.random() * 0.3, // Extremely fast, nervous twitching
      delay: Math.random() * 2,
    }));
  }, []);

  // Reset transition state when index changes
  useEffect(() => {
    setIsTransitioning(false);
  }, [currentIndex]);

  const handleOptionSelect = (value: number) => {
    if (isTransitioning) return;
    setSelectedOption(value);
  };

  const handleNext = useCallback(() => {
    if (selectedOption === null || isTransitioning) return;

    setIsTransitioning(true);

    // Timeout increased to 500ms to match the CSS transition duration perfectly
    setTimeout(() => {
        const newAnswers = { ...answers, [currentQuestion.id]: selectedOption };
        setAnswers(newAnswers);
        
        if (currentIndex < questions.length - 1) {
            const nextIndex = currentIndex + 1;
            setCurrentIndex(nextIndex);
            // Check if we already have an answer for the next question (if revisiting)
            const nextQId = questions[nextIndex].id;
            setSelectedOption(newAnswers[nextQId] || null);
        } else {
            onComplete(newAnswers);
        }
    }, 500);
  }, [answers, currentQuestion.id, currentIndex, questions, onComplete, selectedOption, isTransitioning]);

  const handleBack = useCallback(() => {
    if (currentIndex === 0 || isTransitioning) return;

    setIsTransitioning(true);

    setTimeout(() => {
        const prevIndex = currentIndex - 1;
        setCurrentIndex(prevIndex);
        // Restore previous answer
        const prevQId = questions[prevIndex].id;
        setSelectedOption(answers[prevQId] || null);
    }, 500);
  }, [currentIndex, isTransitioning, questions, answers]);

  // Keyboard Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioning) return;

      const key = e.key;

      // Number selection (1-5)
      if (['1', '2', '3', '4', '5'].includes(key)) {
        handleOptionSelect(Number(key));
      }

      // Enter to next
      if (key === 'Enter') {
        e.preventDefault();
        handleNext();
      }

      // Backspace/Escape to go back (optional, but good UX)
      if (key === 'Backspace' && currentIndex > 0) {
          // Only if not focused on an input (though we don't have inputs here)
          handleBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handleBack, isTransitioning, currentIndex]);

  const scaleOptions = [
    { value: 1, size: "h-6 w-6" },
    { value: 2, size: "h-8 w-8" },
    { value: 3, size: "h-10 w-10" },
    { value: 4, size: "h-12 w-12" },
    { value: 5, size: "h-14 w-14" },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full max-w-4xl mx-auto p-6 overflow-hidden">
      
      {/* --- SVG FILTERS FOR DISTORTION --- */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="scribble-turbulence">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" />
          </filter>
        </defs>
      </svg>

      {/* --- BACKGROUND LAYERS --- */}
      
      {/* 1. Calm / Darkness (Visible on Low Intensity) */}
      <div 
        className="fixed inset-0 bg-black transition-opacity duration-700 z-0 pointer-events-none"
        style={{ opacity: selectedOption && selectedOption < 3 ? 0.95 : 0.4 }} 
      />

      {/* 2. THE CHAOS ENGINE (Visible on High Intensity) */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-lighten"
        style={{ opacity: intensity * intensity }} 
      >
        {scratches.map((scratch) => (
          // WRAPPER: Handles Position and Rotation (Static)
          <div
            key={scratch.id}
            className="absolute origin-center"
            style={{
              top: `${scratch.top}%`,
              left: `${scratch.left}%`,
              width: `${scratch.width}px`,
              height: `${scratch.height}px`,
              transform: `rotate(${scratch.rotation}deg)`, // Rotation applied to wrapper to persist through animation
            }}
          >
            {/* INNER: Handles Color, Shadow, and The Jitter Animation */}
            <div 
                className="w-full h-full bg-blood-600 shadow-[0_0_8px_#dc2626]"
                style={{
                    opacity: isHighIntensity ? 0.7 : 0,
                    borderRadius: '50%', // Softer ends like brush strokes
                    filter: 'url(#scribble-turbulence)',
                    // Animation shakes the line along its own axis (X) inside the rotated parent
                    animation: isHighIntensity 
                        ? `scribble-shake ${scratch.animationDuration}s infinite steps(4)` 
                        : 'none',
                }}
            />
          </div>
        ))}
      </div>

      {/* 3. Red Vignette Pulse */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_center,transparent_0%,#450a0a_120%)] transition-opacity duration-300"
        style={{ opacity: intensity }}
      />


      {/* --- CONTENT LAYER --- */}
      <div 
        className={`relative z-10 w-full flex flex-col items-center transition-all duration-500 ease-in-out ${
            isTransitioning 
                ? 'opacity-0 translate-y-2' // Subtle vertical dip with fade out
                : 'opacity-100 translate-y-0' // Normal state
        }`}
        style={{ 
            // Screen Shake
            transform: selectedOption === 5 ? `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)` : 'none' 
        }}
      >
        
        {/* Progress Bar */}
        <div className="w-full h-1 bg-zinc-800 mb-12 relative overflow-visible rounded-full">
            <div 
                // Increased duration to 1000ms and changed ease to 'ease-in-out' for liquid fill feel
                className="absolute h-full bg-blood-600 transition-all duration-1000 ease-in-out shadow-[0_0_15px_#dc2626]"
                style={{ width: `${progress}%` }}
            />
        </div>

        {/* Question Counter */}
        <div className="mb-6 font-serif text-blood-500 tracking-[0.4em] text-xs uppercase animate-fade-in font-bold">
            {currentIndex + 1} <span className="text-zinc-600">|</span> {questions.length}
        </div>

        {/* THE QUESTION */}
        <div className="min-h-[200px] flex items-center justify-center relative mb-12 group p-4">
            <h2 
                key={currentQuestion.id}
                className="text-3xl md:text-5xl text-center font-serif text-zinc-100 leading-tight drop-shadow-[0_4px_10px_rgba(0,0,0,1)] animate-slide-in-up"
                style={{ 
                    textShadow: isHighIntensity 
                        ? '3px 0px 0px #7f1d1d, -2px 0px 0px #000' 
                        : '0 0 30px rgba(0,0,0,1)',
                    filter: isHighIntensity ? 'contrast(1.2)' : 'none',
                    transform: isHighIntensity ? `skewX(${Math.random() * 2 - 1}deg)` : 'none'
                }}
            >
                {currentQuestion.text}
            </h2>
        </div>

        {/* Minimalist Likert Scale */}
        <div className="w-full flex justify-between items-center mb-16 px-4 md:px-20 relative max-w-3xl">
            {/* Connecting Line - VISIBILITY INCREASED */}
            <div 
                className="absolute left-6 right-6 md:left-24 md:right-24 top-1/2 h-[2px] -z-10 transition-all duration-300 rounded-full" 
                style={{ 
                    // Default state is now much lighter (Zinc 600) so it's visible on black
                    backgroundColor: selectedOption ? `rgba(185, 28, 28, ${intensity})` : '#52525b', 
                    height: intensity > 0.8 ? '3px' : '2px',
                    boxShadow: intensity > 0.6 ? '0 0 15px #dc2626' : '0 0 5px rgba(255,255,255,0.05)'
                }} 
            />
            
            {scaleOptions.map((option) => {
                const isSelected = selectedOption === option.value;
                const isHoveredOrSelected = selectedOption !== null;
                
                return (
                    <div 
                        key={option.value} 
                        className="flex flex-col items-center group cursor-pointer relative" 
                        onClick={() => handleOptionSelect(option.value)}
                    >
                        {/* Number Key Indicator - HIDDEN (SECRET) */}

                        <div 
                        className={`
                            rounded-full border-2 transition-all duration-200 flex items-center justify-center relative z-10 box-border
                            ${option.size}
                            ${isSelected 
                            ? 'border-blood-500 bg-blood-950 scale-125' 
                            : 'border-zinc-500 bg-zinc-900 hover:border-blood-400 hover:bg-blood-900/40 hover:scale-110' // High contrast default state
                            }
                            ${isHoveredOrSelected && !isSelected ? 'opacity-50 scale-90 grayscale' : 'opacity-100'} // Increased base opacity for context
                        `}
                        style={{
                            boxShadow: isSelected 
                                ? `0 0 ${15 + (option.value * 8)}px #dc2626` 
                                : '0 0 10px rgba(0,0,0,0.5)' // Subtle shadow for depth
                        }}
                        >
                            {isSelected && (
                                <div className="w-1.5 h-1.5 bg-blood-100 rounded-full shadow-[0_0_10px_#fff] animate-pulse" />
                            )}
                        </div>

                        {/* RESTORED LABELS */}
                        {option.value === 1 && (
                            <span className="absolute top-full mt-4 w-32 text-[10px] md:text-xs uppercase tracking-widest font-serif text-zinc-500 group-hover:text-blood-400 transition-colors left-0 text-left md:left-1/2 md:-translate-x-1/2 md:text-center">
                                Discordo Completamente
                            </span>
                        )}
                        {option.value === 5 && (
                            <span className="absolute top-full mt-4 w-32 text-[10px] md:text-xs uppercase tracking-widest font-serif text-zinc-500 group-hover:text-blood-400 transition-colors right-0 text-right md:left-1/2 md:-translate-x-1/2 md:text-center">
                                Concordo Completamente
                            </span>
                        )}
                    </div>
                );
            })}
        </div>

        <div className={`flex items-center gap-6 transition-all duration-300 ${selectedOption === null ? "opacity-50" : "opacity-100"}`}>
            {/* Back Button */}
            {currentIndex > 0 && (
                <Button 
                    variant="ghost" 
                    onClick={handleBack}
                    className="flex items-center gap-2 px-4 opacity-70 hover:opacity-100"
                >
                    <ChevronLeft size={16} /> Voltar
                </Button>
            )}

            {/* Next Button */}
            <Button 
                onClick={handleNext} 
                disabled={selectedOption === null}
                className="flex items-center gap-3 min-w-[200px] justify-center"
            >
                <span>{currentIndex === questions.length - 1 ? "Selar Destino" : "Prosseguir"}</span>
            </Button>
        </div>

      </div>
      
      <style>{`
        @keyframes scribble-shake {
          0% { transform: translateX(0) scaleX(0.8); opacity: 0; }
          25% { transform: translateX(-10px) scaleX(1.2); opacity: 1; }
          50% { transform: translateX(10px) scaleX(0.9); opacity: 0.5; }
          75% { transform: translateX(-5px) scaleX(1.1); opacity: 0.8; }
          100% { transform: translateX(5px) scaleX(0.8); opacity: 0; }
        }
      `}</style>
    </div>
  );
};