
import React, { useState, useRef, useEffect } from 'react';
import { Bell, Filter, Settings, Search, Moon, Sun, Target, Clock, ChevronDown, Check } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  focusMode: boolean;
  startFocusSession: (minutes: number | null) => void;
  endFocusSession: () => void;
  focusTimeLeft: number | null;
}

const Header: React.FC<HeaderProps> = ({ 
  searchQuery, 
  setSearchQuery, 
  focusMode, 
  startFocusSession,
  endFocusSession,
  focusTimeLeft 
}) => {
  const [showTimerMenu, setShowTimerMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Format seconds to mm:ss
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowTimerMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePresetSelect = (minutes: number | null) => {
    startFocusSession(minutes);
    setShowTimerMenu(false);
  };

  const PRESETS = [
    { label: '15 min', value: 15, desc: 'Quick' },
    { label: '25 min', value: 25, desc: 'Pomodoro' },
    { label: '45 min', value: 45, desc: 'Deep Work' },
    { label: '60 min', value: 60, desc: 'Hour' },
    { label: 'Infinite', value: null, desc: 'Until off' },
  ];

  return (
    <div className={`shadow-sm border-b sticky top-0 z-20 transition-colors duration-500 ${focusMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl shadow-lg transition-all duration-500 ${focusMode ? 'bg-indigo-500 shadow-indigo-500/50' : 'bg-gradient-to-br from-indigo-600 to-purple-600 shadow-indigo-200'}`}>
              {focusMode ? <Target className="w-6 h-6 text-white animate-pulse" /> : <Bell className="w-6 h-6 text-white" />}
            </div>
            <div>
              <h1 className={`text-2xl font-bold tracking-tight transition-colors ${focusMode ? 'text-white' : 'text-slate-800'}`}>
                {focusMode ? 'DEEP FOCUS' : 'NOTIFI'}
              </h1>
              <p className={`text-xs font-medium uppercase tracking-wider transition-colors ${focusMode ? 'text-indigo-400' : 'text-slate-500'}`}>
                {focusMode ? 'Zen Mode Active' : 'AI Inbox'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Focus Mode Control Group */}
            <div className="relative" ref={menuRef}>
              <div className={`flex items-center rounded-lg p-1 transition-all duration-300 ring-1 ${
                 focusMode 
                 ? 'bg-indigo-600 ring-indigo-500' 
                 : 'bg-slate-100 ring-slate-200 hover:ring-indigo-200 hover:bg-white'
              }`}>
                <button 
                  onClick={() => focusMode ? endFocusSession() : startFocusSession(null)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md transition-all ${
                    focusMode ? 'text-white hover:bg-indigo-500' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  {focusMode ? <Target className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  <span className="font-medium text-sm whitespace-nowrap w-[80px] text-left">
                    {focusMode 
                      ? (focusTimeLeft ? formatTime(focusTimeLeft) : 'Exit Focus') 
                      : 'Focus Mode'
                    }
                  </span>
                </button>
                
                <div className={`w-px h-4 mx-1 ${focusMode ? 'bg-indigo-400/50' : 'bg-slate-300'}`}></div>
                
                <button 
                  onClick={() => setShowTimerMenu(!showTimerMenu)}
                  className={`p-1.5 rounded-md transition-colors ${
                    focusMode 
                    ? 'text-indigo-200 hover:text-white hover:bg-indigo-500' 
                    : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                  title="Set Timer"
                >
                  {focusMode && focusTimeLeft ? <Clock className="w-4 h-4 animate-pulse" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Timer Menu Popover */}
              {showTimerMenu && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                  <div className="bg-slate-50 px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Set Duration</p>
                  </div>
                  <div className="p-1">
                    {PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => handlePresetSelect(preset.value)}
                        className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 flex items-center justify-between group transition-colors"
                      >
                        <div className="flex flex-col">
                          <span className="font-medium">{preset.label}</span>
                          <span className="text-[10px] text-slate-400 group-hover:text-indigo-400">{preset.desc}</span>
                        </div>
                        {/* Check if this is the potentially active one? Simplified logic just shows chevron */}
                        <div className="opacity-0 group-hover:opacity-100 text-indigo-500">
                          <Clock className="w-3.5 h-3.5" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button className={`p-2 rounded-lg transition ${focusMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`}>
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative group">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          <input
            type="text"
            placeholder="Search notifications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm ${
              focusMode 
              ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' 
              : 'bg-slate-50 border-slate-200 focus:bg-white'
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
