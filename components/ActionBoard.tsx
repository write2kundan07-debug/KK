
import React from 'react';
import { CheckCircle2, Circle, ListTodo, ArrowRight, BrainCircuit } from 'lucide-react';
import { ActionItem } from '../types';

interface ActionBoardProps {
  actions: ActionItem[];
  onToggleAction: (id: string) => void;
  loading: boolean;
  focusMode: boolean;
}

const ActionBoard: React.FC<ActionBoardProps> = ({ actions, onToggleAction, loading, focusMode }) => {
  if (actions.length === 0 && !loading) return null;

  return (
    <div className={`rounded-2xl transition-all duration-500 overflow-hidden border ${
      focusMode 
        ? 'bg-slate-800/50 border-indigo-500/30 shadow-lg shadow-indigo-900/20' 
        : 'bg-white border-slate-200 shadow-sm'
    }`}>
      <div className={`p-4 border-b flex items-center justify-between ${focusMode ? 'border-slate-700' : 'border-slate-100'}`}>
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg ${focusMode ? 'bg-indigo-500/20 text-indigo-300' : 'bg-indigo-50 text-indigo-600'}`}>
            <BrainCircuit className="w-4 h-4" />
          </div>
          <h3 className={`font-bold ${focusMode ? 'text-white' : 'text-slate-800'}`}>Action Board</h3>
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${focusMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-500'}`}>
          {actions.filter(a => !a.completed).length} Pending
        </span>
      </div>
      
      <div className="p-2 space-y-1">
        {loading && (
           <div className="p-4 flex flex-col items-center justify-center text-slate-400 gap-2">
             <div className="animate-spin rounded-full h-5 w-5 border-2 border-indigo-500 border-t-transparent"></div>
             <p className="text-xs">Extracting tasks...</p>
           </div>
        )}
        
        {!loading && actions.map((action) => (
          <div 
            key={action.id}
            onClick={() => onToggleAction(action.id)}
            className={`group flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 border ${
              action.completed 
                ? (focusMode ? 'bg-slate-800/50 border-transparent opacity-50' : 'bg-slate-50 border-transparent opacity-60')
                : (focusMode ? 'bg-slate-800 border-slate-700 hover:border-indigo-500/50 hover:bg-slate-700' : 'bg-white border-slate-100 hover:border-indigo-200 hover:shadow-sm')
            }`}
          >
            <div className={`mt-0.5 transition-colors ${action.completed ? 'text-green-500' : (focusMode ? 'text-slate-500 group-hover:text-indigo-400' : 'text-slate-300 group-hover:text-indigo-500')}`}>
              {action.completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium transition-all ${
                action.completed 
                  ? 'text-slate-500 line-through' 
                  : (focusMode ? 'text-slate-200' : 'text-slate-800')
              }`}>
                {action.task}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-[10px] uppercase font-bold tracking-wider ${focusMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                  {action.sourceApp}
                </span>
                {action.priority === 'high' && (
                  <span className="text-[10px] px-1.5 py-0.5 bg-red-100 text-red-600 rounded-md font-medium">
                    High
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {actions.length > 0 && !loading && (
          <button className={`w-full py-2 text-xs font-medium flex items-center justify-center gap-1 transition-colors ${
            focusMode ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-indigo-600'
          }`}>
            View all tasks <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ActionBoard;
