import React, { useState, useMemo, useEffect } from 'react';
import { StigmaId } from '../types';
import { STIGMAS, ASSETS } from '../constants';
import { Button } from './Button';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, PolarRadiusAxis } from 'recharts';

interface ResultProps {
  answers: Record<number, number>; // questionId -> value (1-5)
  questions: { id: number; targetStigma: StigmaId }[];
  onRestart: () => void;
}

export const Result: React.FC<ResultProps> = ({ answers, questions, onRestart }) => {
  const [showStats, setShowStats] = useState(false);
  const [hoveredStigmaName, setHoveredStigmaName] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState(true);
  const [loadingText, setLoadingText] = useState("Iniciando o ritual...");

  // Ritual Loading Logic
  useEffect(() => {
    const texts = [
      "Decifrando a dor...",
      "Pesando os pecados...",
      "Mapeando cicatrizes...",
      "Invocando a verdade...",
      "O abismo te encara...",
    ];
    let step = 0;
    
    // Change text every 600ms
    const textInterval = setInterval(() => {
        setLoadingText(texts[step % texts.length]);
        step++;
    }, 600);

    // End loading after 3.5s
    const timeout = setTimeout(() => {
        clearInterval(textInterval);
        setIsCalculating(false);
    }, 3500);

    return () => {
        clearInterval(textInterval);
        clearTimeout(timeout);
    };
  }, []);

  // Calculate scores
  const results = useMemo(() => {
    const scores: Record<StigmaId, number> = {
      [StigmaId.DESEJO]: 0,
      [StigmaId.REPRESSAO]: 0,
      [StigmaId.PRAZER]: 0,
      [StigmaId.OBSESSAO]: 0,
      [StigmaId.CULPA]: 0,
      [StigmaId.ORGULHO]: 0,
    };

    const maxScores: Record<StigmaId, number> = { ...scores };

    questions.forEach((q) => {
      const value = answers[q.id] || 0;
      scores[q.targetStigma] += value;
      maxScores[q.targetStigma] += 5; // Max possible value per question is 5
    });

    // Convert to Percentage
    const percentages = Object.keys(scores).map((key) => {
      const id = Number(key) as StigmaId;
      return {
        id,
        stigma: STIGMAS.find(s => s.id === id)!,
        score: scores[id],
        percentage: Math.round((scores[id] / maxScores[id]) * 100) || 0,
        fullMark: 100,
      };
    });

    // Sort to determine winner
    const sortedResults = [...percentages].sort((a, b) => b.percentage - a.percentage);
    
    return {
        sorted: sortedResults,
        chartData: percentages 
    };
  }, [answers, questions]);

  const topResult = results.sorted[0];
  const dominantStigma = topResult.stigma;
  
  // Custom tick renderer for the Radar Chart
  const renderCustomTick = (props: any) => {
    const { x, y, cx, cy, payload } = props;
    // The payload.value is the Full Name from the dataKey.
    // We match it to get the image.
    const stigmaData = STIGMAS.find(s => s.name === payload.value);
    
    if (!stigmaData) return null;

    const isHovered = hoveredStigmaName === stigmaData.name;
    const iconSize = 40; 
    
    const imgX = x - (iconSize / 2);
    const imgY = y - (iconSize / 2);

    return (
      <g 
        onMouseEnter={() => setHoveredStigmaName(stigmaData.name)}
        onMouseLeave={() => setHoveredStigmaName(null)}
        style={{ cursor: 'pointer', pointerEvents: 'all' }} 
      >
        <circle 
            cx={x} 
            cy={y} 
            r={iconSize / 1.6} 
            fill={isHovered ? "rgba(239, 68, 68, 0.4)" : "rgba(0,0,0,0.6)"} 
            filter="blur(10px)"
            style={{ transition: 'all 0.3s ease' }}
          />
        <image
          x={imgX}
          y={imgY}
          width={iconSize}
          height={iconSize}
          href={stigmaData.imageUrl}
          style={{
            transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            filter: isHovered 
              ? 'drop-shadow(0 0 10px #ef4444) brightness(1.2) saturate(1.2)' 
              : 'brightness(0.9) sepia(0.2)',
            transformOrigin: 'center',
            transformBox: 'fill-box',
            transform: isHovered ? 'scale(1.3)' : 'scale(1)',
          }}
        />
      </g>
    );
  };

  if (isCalculating) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen w-full bg-black text-blood-500 z-50">
            <div className="w-24 h-24 mb-8 relative">
                <div className="absolute inset-0 border-4 border-blood-900/30 rounded-full"></div>
                <div className="absolute inset-0 border-t-4 border-blood-600 rounded-full animate-spin"></div>
                <img 
                    src={ASSETS.FULL_SYMBOL} 
                    className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] opacity-50 animate-pulse"
                />
            </div>
            <div className="text-xl font-serif tracking-[0.3em] uppercase animate-pulse">
                {loadingText}
            </div>
        </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-screen w-full p-6 animate-fade-in pb-20 overflow-x-hidden">
      
      {!showStats ? (
        <div className="w-full max-w-5xl flex flex-col items-center relative z-10">
          <div className="mb-4 text-blood-800 font-serif tracking-[0.3em] text-sm uppercase animate-slide-in-up">
            VOCÊ HERDOU O ESTIGMA
          </div>

          <h1 className="text-3xl md:text-5xl font-serif text-zinc-100 mb-8 text-center drop-shadow-[0_0_25px_rgba(220,38,38,0.5)] font-bold">
            {dominantStigma.name}
          </h1>

          {/* Massive Hero Image Display */}
          <div className="relative mb-12 group flex items-center justify-center w-full">
             <div className="absolute w-[150vw] h-[150vw] md:w-[900px] md:h-[900px] opacity-10 pointer-events-none select-none">
                <img 
                    src={ASSETS.EMPTY_SYMBOL} 
                    alt="" 
                    className="w-full h-full animate-[spin_120s_linear_infinite]"
                />
             </div>
             <div className="absolute w-64 h-64 bg-blood-600 blur-[80px] opacity-20 animate-pulse"></div>
             
             <div className="relative w-64 h-64 md:w-[400px] md:h-[400px] transition-transform duration-500 hover:scale-105">
                <img 
                  src={dominantStigma.imageUrl} 
                  alt={dominantStigma.name} 
                  className="w-full h-full object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] z-10 filter contrast-125 saturate-110"
                />
             </div>
          </div>

          <blockquote className="text-xl md:text-2xl text-zinc-300 font-serif italic text-center max-w-3xl leading-relaxed mb-12 border-y border-blood-900/30 py-8 px-8 bg-black/40 backdrop-blur-sm">
            "{dominantStigma.quote}"
          </blockquote>

          {dominantStigma.description && (
            <p className="text-zinc-400 text-lg max-w-2xl text-center mb-10 font-sans leading-relaxed">
              {dominantStigma.description}
            </p>
          )}

          <div className="flex flex-col md:flex-row gap-4 z-20 w-full max-w-md md:max-w-none justify-center">
             <Button onClick={() => setShowStats(true)} variant="secondary" className="bg-black/80 backdrop-blur-md w-full md:w-auto">
              Estatísticas
            </Button>
            
            <Button onClick={onRestart} variant="ghost" className="w-full md:w-auto">
              Recomeçar
            </Button>
          </div>
        </div>
      ) : (
        <div className="w-full h-full min-h-screen flex flex-col items-center justify-center animate-fade-in relative pt-10">
          
          <h2 className="text-3xl font-serif text-blood-400 mb-12 z-20 relative uppercase tracking-widest border-b border-blood-900/30 pb-4">
            Estatísticas
          </h2>
          
          <div className="relative w-full max-w-xl aspect-square flex items-center justify-center mb-10 p-2 md:p-8">
            {/* Background Gradient for depth without symbol */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(127,29,29,0.2)_0%,_transparent_70%)] pointer-events-none"></div>

            {/* Central Hover Info - NOW MOVED TO TOP AND Z-INDEXED HIGH */}
            <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none z-30 pt-4">
                <div className={`text-center transition-opacity duration-300 max-w-[80%] ${hoveredStigmaName ? 'opacity-100' : 'opacity-0'}`}>
                    <p className="text-blood-100 font-serif text-sm md:text-lg leading-relaxed drop-shadow-[0_0_10px_rgba(0,0,0,1)] bg-black/80 p-2 rounded backdrop-blur-sm border border-blood-900/50">
                        {hoveredStigmaName}
                    </p>
                </div>
            </div>

            <div className="w-full h-full relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                <RadarChart 
                    cx="50%" 
                    cy="50%" 
                    outerRadius="75%" 
                    startAngle={90} 
                    endAngle={-270}
                    data={results.chartData}
                >
                    <PolarGrid stroke="#7f1d1d" strokeOpacity={0.4} />
                    <PolarAngleAxis 
                      dataKey="stigma.name" 
                      tick={renderCustomTick}
                      axisLine={false} 
                    />
                    <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                    name="Afinidade"
                    dataKey="percentage"
                    stroke="#ef4444"
                    strokeWidth={3}
                    fill="#b91c1c"
                    fillOpacity={0.6}
                    className="filter drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                    isAnimationActive={true}
                    />
                </RadarChart>
                </ResponsiveContainer>
            </div>
          </div>

          <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 px-6 z-20 mb-12">
            {results.sorted.map((res) => {
              const shortName = res.stigma.name.split(',')[0];
              return (
                <div 
                    key={res.id} 
                    className="flex flex-col group cursor-default"
                    onMouseEnter={() => setHoveredStigmaName(res.stigma.name)}
                    onMouseLeave={() => setHoveredStigmaName(null)}
                >
                    <div className="flex justify-between text-xs text-zinc-400 font-serif mb-1 uppercase tracking-wider group-hover:text-blood-300 transition-colors">
                    <span className={hoveredStigmaName === res.stigma.name ? "text-blood-400 font-bold" : ""}>
                        {shortName}
                    </span>
                    <span className="text-blood-500">{res.percentage}%</span>
                    </div>
                    <div className="w-full h-1 bg-zinc-900/50 overflow-hidden relative">
                    <div 
                        className={`h-full bg-blood-800 shadow-[0_0_10px_#7f1d1d] transition-all duration-300 ease-out ${hoveredStigmaName === res.stigma.name ? 'bg-blood-500 shadow-[0_0_15px_#ef4444]' : ''}`} 
                        style={{ width: `${res.percentage}%` }}
                    />
                    </div>
                </div>
              );
            })}
          </div>

          <div className="z-20 pb-12">
            <Button onClick={() => setShowStats(false)} variant="secondary" className="bg-black/90">
                Voltar ao Veredito
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};