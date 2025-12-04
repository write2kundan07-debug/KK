
import React from 'react';
import { Settings, Zap, TrendingUp, Shield, Clock } from 'lucide-react';

interface ProfileCardProps {
  focusMode: boolean;
  focusTimeLeft?: number | null;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ focusMode, focusTimeLeft }) => {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    return `${m}m left`;
  };

  return (
    <div className={`rounded-2xl p-5 border transition-all duration-500 group ${
      focusMode 
        ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 shadow-lg' 
        : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
              alt="Profile" 
              className={`w-14 h-14 rounded-2xl object-cover border-2 transition-colors ${focusMode ? 'border-indigo-500' : 'border-slate-100'}`}
            />
            <div className="absolute -bottom-1.5 -right-1.5 bg-emerald-500 w-5 h-5 rounded-full border-[3px] border-white dark:border-slate-800"></div>
          </div>
          <div>
            <h2 className={`font-bold text-lg leading-tight ${focusMode ? 'text-white' : 'text-slate-800'}`}>Kundan Kumar</h2>
            <p className={`text-xs font-medium ${focusMode ? 'text-indigo-300' : 'text-slate-500'}`}>Product Lead</p>
          </div>
        </div>
        <button className={`p-2 rounded-xl transition-colors ${focusMode ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-slate-50 text-slate-400'}`}>
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Stats Grid */}
      <div className={`grid grid-cols-2 gap-px bg-slate-200/50 rounded-xl overflow-hidden mb-5 ${focusMode ? 'bg-slate-700/50' : 'bg-slate-100'}`}>
        <div className={`p-3 text-center ${focusMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-50'} transition-colors`}>
            <div className="flex items-center justify-center gap-1.5 mb-1">
                <Zap className={`w-3.5 h-3.5 ${focusMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
                <span className={`text-[10px] uppercase tracking-wider font-bold ${focusMode ? 'text-slate-400' : 'text-slate-400'}`}>Focus</span>
            </div>
            <p className={`text-xl font-bold ${focusMode ? 'text-white' : 'text-slate-800'}`}>85%</p>
        </div>
        <div className={`p-3 text-center ${focusMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-50'} transition-colors`}>
            <div className="flex items-center justify-center gap-1.5 mb-1">
                <TrendingUp className={`w-3.5 h-3.5 ${focusMode ? 'text-emerald-400' : 'text-emerald-500'}`} />
                <span className={`text-[10px] uppercase tracking-wider font-bold ${focusMode ? 'text-slate-400' : 'text-slate-400'}`}>Velocity</span>
            </div>
            <p className={`text-xl font-bold ${focusMode ? 'text-white' : 'text-slate-800'}`}>+12</p>
        </div>
      </div>

      {/* Status Toggle */}
      <div className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all ${
        focusMode 
          ? 'bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/20' 
          : 'bg-slate-50 border border-slate-100 hover:bg-slate-100'
      }`}>
        <div className="flex items-center gap-3">
            <div className={`p-1.5 rounded-lg ${focusMode ? 'bg-indigo-400/20 text-indigo-300' : 'bg-indigo-100 text-indigo-600'}`}>
               {focusMode && focusTimeLeft ? <Clock className="w-4 h-4 animate-pulse" /> : <Shield className="w-4 h-4" />}
            </div>
            <div className="flex flex-col">
              <span className={`text-sm font-semibold ${focusMode ? 'text-indigo-100' : 'text-slate-700'}`}>
                {focusMode ? 'Zen Mode' : 'Available'}
              </span>
              <span className={`text-[10px] ${focusMode ? 'text-indigo-300/70' : 'text-slate-400'}`}>
                {focusMode 
                  ? (focusTimeLeft ? formatTime(focusTimeLeft) : 'Notifications silenced')
                  : 'Notifications active'
                }
              </span>
            </div>
        </div>
        
        {/* Toggle Switch Visual */}
        <div className={`w-10 h-6 rounded-full relative transition-colors duration-300 ${focusMode ? 'bg-indigo-500' : 'bg-slate-300'}`}>
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all duration-300 ${focusMode ? 'left-5' : 'left-1'}`}></div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
