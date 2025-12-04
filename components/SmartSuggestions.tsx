
import React, { useState, useEffect } from 'react';
import { Zap, Plus, Droplets, Wind, Play, Square, History } from 'lucide-react';

const SmartSuggestions = () => {
  // --- Hydration State ---
  const [waterCount, setWaterCount] = useState(0);
  const [lastWaterTime, setLastWaterTime] = useState<string | null>(null);

  // --- Breathing State ---
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Ready'>('Ready');
  const [timeLeft, setTimeLeft] = useState(60);

  const handleAddWater = () => {
    setWaterCount(prev => prev + 1);
    const now = new Date();
    setLastWaterTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  // Breathing Timer Logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    
    if (isBreathing && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsBreathing(false);
            setBreathPhase('Ready');
            return 60;
          }
          return prev - 1;
        });

        // Breathing Cycle (4s In, 4s Hold, 4s Out = 12s cycle)
        // Calculate based on elapsed time (60 - current timeLeft)
        const elapsed = 60 - timeLeft; 
        const cycleTime = elapsed % 12;

        if (cycleTime < 4) setBreathPhase('Inhale');
        else if (cycleTime < 8) setBreathPhase('Hold');
        else setBreathPhase('Exhale');
      }, 1000);
    } else if (!isBreathing) {
      setBreathPhase('Ready');
      setTimeLeft(60);
    }

    return () => clearInterval(interval);
  }, [isBreathing, timeLeft]);

  const toggleBreathing = () => {
    setIsBreathing(!isBreathing);
  };

  const getBreathColor = () => {
    switch (breathPhase) {
      case 'Inhale': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'Hold': return 'text-indigo-600 bg-indigo-50 border-indigo-200';
      case 'Exhale': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-slate-700 bg-white border-indigo-50';
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white p-5 rounded-2xl border border-indigo-100/50 shadow-sm sticky top-24 transition-all">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-indigo-600 fill-indigo-600" />
        <h3 className="font-bold text-slate-800">Smart Suggestions</h3>
      </div>

      <div className="space-y-3">
        {/* Hydration Card */}
        <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition group relative overflow-hidden">
          <div className="relative z-10 bg-blue-50 p-2 rounded-lg group-hover:scale-110 transition-transform">
            <Droplets className="w-6 h-6 text-blue-500" />
          </div>
          <div className="flex-1 relative z-10">
            <p className="text-sm font-bold text-slate-700">Hydration</p>
            {waterCount === 0 ? (
              <p className="text-xs text-slate-500">Log your first glass</p>
            ) : (
              <div className="flex flex-col">
                <p className="text-xs font-medium text-blue-600">{waterCount} cups today</p>
                {lastWaterTime && (
                  <p className="text-[10px] text-slate-400 flex items-center gap-1">
                    <History className="w-3 h-3" /> {lastWaterTime}
                  </p>
                )}
              </div>
            )}
          </div>
          <button 
            onClick={handleAddWater}
            className="relative z-10 w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition shadow-sm active:scale-95"
          >
            <Plus className="w-4 h-4" />
          </button>
          {/* Subtle background fill effect based on count (capped at 8) */}
          <div 
            className="absolute bottom-0 left-0 h-1 bg-blue-500 transition-all duration-500 opacity-20"
            style={{ width: `${Math.min(waterCount * 12.5, 100)}%` }}
          ></div>
        </div>

        {/* Breathing Card */}
        <div className={`flex items-center gap-4 p-4 rounded-xl border shadow-sm transition-all duration-500 ${getBreathColor()}`}>
          <div className={`p-2 rounded-lg transition-transform duration-[4000ms] ${breathPhase === 'Inhale' ? 'scale-125' : 'scale-100'}`}>
            <Wind className={`w-6 h-6 ${isBreathing ? 'animate-pulse' : ''}`} />
          </div>
          
          <div className="flex-1">
            <p className="text-sm font-bold">
              {isBreathing ? breathPhase : 'Breathe'}
            </p>
            <p className="text-xs opacity-80">
              {isBreathing ? `${timeLeft}s remaining` : '1 min calm exercise'}
            </p>
          </div>

          <button 
            onClick={toggleBreathing}
            className={`w-8 h-8 flex items-center justify-center rounded-full transition shadow-sm active:scale-95 ${
              isBreathing 
                ? 'bg-red-100 text-red-600 hover:bg-red-600 hover:text-white' 
                : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-600 hover:text-white'
            }`}
          >
            {isBreathing ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SmartSuggestions;