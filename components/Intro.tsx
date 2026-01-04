import React from 'react';
import { Button } from './Button';
import { ASSETS } from '../constants';

interface IntroProps {
  onStart: () => void;
}

export const Intro: React.FC<IntroProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center animate-fade-in relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(185,28,28,0.15)_0%,_transparent_70%)] pointer-events-none"></div>

      {/* Massive Background Symbol (Rotating very slowly) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none w-[180vw] md:w-[100vw]">
        <img src={ASSETS.FULL_SYMBOL} alt="" className="w-full h-full animate-[spin_240s_linear_infinite]" />
      </div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl">
        
        {/* Main Hero Symbol */}
        <div className="mb-12 relative group w-full flex justify-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blood-600 blur-[100px] opacity-20 group-hover:opacity-30 transition-opacity duration-1000 rounded-full"></div>
          
          <div className="relative w-72 h-72 md:w-[500px] md:h-[500px] transition-transform duration-700 ease-out group-hover:scale-105">
            <img 
              src={ASSETS.FULL_SYMBOL} 
              alt="Símbolo da Coroa de Espinhos" 
              className="w-full h-full object-contain drop-shadow-[0_0_25px_rgba(220,38,38,0.4)] animate-pulse-slow"
            />
          </div>
        </div>
        
        {/* Stylized Title Block with CHAOTIC SCRATCHES */}
        <div className="relative flex flex-col items-center mb-16 py-12">
            
            {/* REALITY TEARING SCRATCHES */}
            <div className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen flex items-center justify-center overflow-visible z-0">
                <svg viewBox="0 0 600 250" className="w-[160%] h-[180%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <defs>
                        <filter id="noise-displacement">
                            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" result="noise" />
                            <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" />
                        </filter>
                    </defs>

                    {/* Group 1: State A - Visible at step 1 */}
                    <g className="animate-chaos-state-1 opacity-0">
                        {/* Horizontal Violent Slashes */}
                        <path d="M50,120 L150,115 L180,125 L300,110 L450,125 L550,115" fill="none" stroke="#7f1d1d" strokeWidth="2" />
                        <path d="M40,130 L160,135 L280,125 L400,135 L560,125" fill="none" stroke="#991b1b" strokeWidth="3" opacity="0.7" />
                        
                        {/* The "Core" Scribble */}
                        <path d="M150,100 Q250,80 300,150 T450,100" fill="none" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="5,10" />
                        <path d="M180,150 L200,100 L220,160 L240,90 L260,150 L280,100 L300,160 L320,90 L340,150 L360,100 L380,160 L400,90 L420,150" 
                              fill="none" stroke="#b91c1c" strokeWidth="2" strokeOpacity="0.8" filter="url(#noise-displacement)" />
                    </g>

                    {/* Group 2: State B - Visible at step 2 (Slightly shifted vertices for jitter) */}
                    <g className="animate-chaos-state-2 opacity-0">
                         <path d="M45,122 L155,112 L175,128 L305,108 L445,128 L555,112" fill="none" stroke="#7f1d1d" strokeWidth="2" />
                         <path d="M35,128 L165,132 L275,122 L405,138 L565,122" fill="none" stroke="#991b1b" strokeWidth="3" opacity="0.7" />
                         
                         {/* Core shift */}
                         <path d="M155,105 Q245,85 305,145 T445,105" fill="none" stroke="#dc2626" strokeWidth="1.5" strokeDasharray="5,10" />
                         <path d="M175,145 L205,105 L215,155 L245,95 L255,155 L285,105 L295,155 L325,95 L335,155 L365,105 L375,155 L405,95 L415,145" 
                               fill="none" stroke="#ef4444" strokeWidth="2.5" strokeOpacity="0.6" filter="url(#noise-displacement)" />
                    </g>

                    {/* Group 3: State C - Visible at step 3 (More aggressive expansion) */}
                    <g className="animate-chaos-state-3 opacity-0">
                         <path d="M55,118 L145,118 L185,122 L295,112 L455,122 L545,118" fill="none" stroke="#7f1d1d" strokeWidth="2.5" />
                         <path d="M45,132 L155,138 L285,128 L395,132 L555,128" fill="none" stroke="#991b1b" strokeWidth="3.5" opacity="0.7" />
                         
                         {/* Core expansion */}
                         <path d="M145,95 Q255,75 295,155 T455,95" fill="none" stroke="#dc2626" strokeWidth="2" strokeDasharray="15,5" />
                         <path d="M185,155 L195,95 L225,165 L235,85 L265,145 L275,115 L305,165 L315,85 L345,145 L355,115 L385,165 L395,85 L425,155" 
                               fill="none" stroke="#b91c1c" strokeWidth="1.5" strokeOpacity="0.9" filter="url(#noise-displacement)" />
                    </g>
                </svg>
            </div>

            <h1 className="flex flex-col items-center text-center font-serif uppercase text-blood-500 relative z-10">
                <span className="text-2xl md:text-4xl tracking-widest mb-2 font-bold animate-text-glow">
                    A Coroa de Espinhos
                </span>
                <span className="text-lg md:text-xl text-blood-500 tracking-[0.5em] mb-3 font-bold opacity-80 drop-shadow-[0_0_5px_rgba(220,38,38,0.5)]">
                    Clama por uma
                </span>
                <span className="text-5xl md:text-7xl font-bold tracking-[0.1em] text-blood-500 animate-text-glow-intense">
                    Resolução
                </span>
            </h1>
        </div>

        <Button onClick={onStart} className="text-lg px-12 py-4 relative z-20">
          REVELAR INTENÇÕES
        </Button>
      </div>

      <style>{`
        @keyframes text-glow {
          0%, 100% { text-shadow: 0 0 10px rgba(220,38,38,0.3); }
          50% { text-shadow: 0 0 25px rgba(220,38,38,0.8); }
        }
        
        @keyframes text-glow-intense {
          0%, 100% { text-shadow: 0 0 20px rgba(220,38,38,0.5); }
          50% { text-shadow: 0 0 40px rgba(220,38,38,1), 0 0 15px rgba(255,0,0,0.5); }
        }

        /* Frame-by-frame chaotic animation */
        @keyframes chaos-cycle-1 {
            0%, 33% { opacity: 1; transform: scale(1) translate(0,0); }
            33.1%, 100% { opacity: 0; }
        }
        @keyframes chaos-cycle-2 {
            0%, 33% { opacity: 0; }
            33.1%, 66% { opacity: 1; transform: scale(1.02) translate(-2px, 2px) rotate(0.5deg); }
            66.1%, 100% { opacity: 0; }
        }
        @keyframes chaos-cycle-3 {
            0%, 66% { opacity: 0; }
            66.1%, 100% { opacity: 1; transform: scale(0.98) translate(2px, -1px) rotate(-0.5deg); }
        }

        .animate-chaos-state-1 {
            animation: chaos-cycle-1 0.25s infinite steps(1);
        }
        .animate-chaos-state-2 {
            animation: chaos-cycle-2 0.25s infinite steps(1);
        }
        .animate-chaos-state-3 {
            animation: chaos-cycle-3 0.25s infinite steps(1);
        }

        .animate-text-glow {
          animation: text-glow 3s ease-in-out infinite;
        }
        
        .animate-text-glow-intense {
          animation: text-glow-intense 2.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};