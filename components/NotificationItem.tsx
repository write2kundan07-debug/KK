
import React, { useState } from 'react';
import { Clock, ChevronRight, Bell, Archive, Star, Trash2, Wand2, Loader2, Send } from 'lucide-react';
import { Notification } from '../types';
import { generateSmartReplies } from '../services/geminiService';
import BrandIcon from './BrandIcon';

interface NotificationItemProps {
  notification: Notification;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: (id: number) => void;
  onArchive: (id: number) => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ 
  notification, 
  isSelected, 
  onSelect,
  onDelete,
  onArchive 
}) => {
  const [replies, setReplies] = useState<string[]>([]);
  const [loadingReplies, setLoadingReplies] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'border-l-red-500 bg-red-50/30 hover:bg-red-50/60';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50/30 hover:bg-yellow-50/60';
      case 'low': return 'border-l-green-500 bg-green-50/30 hover:bg-green-50/60';
      default: return 'border-l-gray-300 bg-white hover:bg-gray-50';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-700 ring-1 ring-red-600/10';
      case 'medium': return 'bg-yellow-100 text-yellow-700 ring-1 ring-yellow-600/10';
      case 'low': return 'bg-green-100 text-green-700 ring-1 ring-green-600/10';
      default: return 'bg-gray-100 text-gray-700 ring-1 ring-gray-600/10';
    }
  };

  const handleGenerateReplies = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (replies.length > 0) return;
    
    setLoadingReplies(true);
    const generated = await generateSmartReplies(notification);
    setReplies(generated);
    setLoadingReplies(false);
  };

  return (
    <div
      onClick={onSelect}
      className={`group relative bg-white border-l-4 ${getPriorityColor(notification.priority)} p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer ${
        !notification.read ? 'border-y border-r border-indigo-100 shadow-indigo-100/50' : 'border-y border-r border-slate-100'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Brand Icon */}
        <div className="relative shrink-0">
             <BrandIcon app={notification.app} className="w-12 h-12" />
             {!notification.read && (
                <div className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500 border-2 border-white"></span>
                </div>
             )}
        </div>
        
        <div className="flex-1 min-w-0 pt-0.5">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-slate-900 text-sm">{notification.app}</span>
                <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold ${getPriorityBadge(notification.priority)}`}>
                  {notification.priority}
                </span>
                <span className="text-xs text-slate-400 font-medium ml-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {notification.time}
                </span>
              </div>
              <p className={`font-semibold text-base leading-snug mb-0.5 ${!notification.read ? 'text-slate-900' : 'text-slate-700'}`}>
                {notification.title}
              </p>
              <p className="text-sm text-slate-500 truncate">{notification.content}</p>
            </div>
            
            <div className="flex flex-col items-end gap-3 self-center">
              <ChevronRight className={`w-5 h-5 text-slate-300 transition-transform duration-300 ${isSelected ? 'rotate-90 text-indigo-500' : 'group-hover:text-slate-400'}`} />
            </div>
          </div>

          {/* Expanded Actions */}
          <div className={`grid transition-all duration-300 ease-in-out ${isSelected ? 'grid-rows-[1fr] opacity-100 mt-4 pt-4 border-t border-slate-100' : 'grid-rows-[0fr] opacity-0 overflow-hidden'}`}>
            <div className="min-h-0">
              <div className="flex flex-col gap-3">
                {/* Full Content */}
                <p className="text-sm text-slate-600 leading-relaxed">
                    {notification.content}
                </p>

                {/* AI Replies Area */}
                {(notification.category === 'work' || notification.category === 'social' || notification.category === 'personal') && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                        <div className="flex items-center justify-between mb-2">
                             <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 uppercase tracking-wide">
                                <Wand2 className="w-3 h-3" />
                                Smart Reply
                             </div>
                             {replies.length === 0 && !loadingReplies && (
                                 <button 
                                    onClick={handleGenerateReplies}
                                    className="text-xs bg-white border border-indigo-200 text-indigo-600 px-2 py-1 rounded hover:bg-indigo-50 transition"
                                 >
                                     Generate
                                 </button>
                             )}
                        </div>
                        
                        {loadingReplies && (
                            <div className="flex justify-center py-2">
                                <Loader2 className="w-5 h-5 animate-spin text-indigo-400" />
                            </div>
                        )}

                        {replies.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {replies.map((reply, idx) => (
                                    <button 
                                        key={idx}
                                        className="text-xs bg-white text-slate-700 px-3 py-2 rounded-lg border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-sm transition flex items-center gap-2 group/btn"
                                    >
                                        {reply}
                                        <Send className="w-3 h-3 opacity-0 group-hover/btn:opacity-100 -translate-x-1 group-hover/btn:translate-x-0 transition-all" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Main Actions */}
                <div className="flex gap-2 mt-1">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-sm hover:shadow-md text-sm font-medium">
                    <Bell className="w-4 h-4" />
                    Open App
                    </button>
                    <button 
                        onClick={(e) => { e.stopPropagation(); onArchive(notification.id); }}
                        className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition"
                        title="Archive"
                    >
                    <Archive className="w-4 h-4" />
                    </button>
                    <button className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition" title="Star">
                    <Star className="w-4 h-4" />
                    </button>
                    <button 
                        onClick={(e) => { e.stopPropagation(); onDelete(notification.id); }}
                        className="px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition"
                        title="Delete"
                    >
                    <Trash2 className="w-4 h-4" />
                    </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationItem;
