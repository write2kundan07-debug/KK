import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import NotificationItem from './components/NotificationItem';
import AISummary from './components/AISummary';
import ActionBoard from './components/ActionBoard';
import ProfileCard from './components/ProfileCard';
import SmartSuggestions from './components/SmartSuggestions';
import VoiceAssistant from './components/VoiceAssistant';
import { Notification, ActionItem } from './types';
import { analyzePriority, generateActionItems } from './services/geminiService';
import { Bell, CheckCircle2 } from 'lucide-react';

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    app: 'Gmail',
    title: 'Project Kickoff Meeting',
    content: 'The team standup has been rescheduled to 10:00 AM EST. Please review the attached agenda beforehand.',
    time: '2m ago',
    priority: 'high',
    category: 'work',
    read: false,
    icon: ''
  },
  {
    id: 2,
    app: 'WhatsApp',
    title: 'Mom',
    content: 'Are you coming over for dinner this weekend? Dad is making his famous lasagna.',
    time: '5m ago',
    priority: 'medium',
    category: 'personal',
    read: false,
    icon: ''
  },
  {
    id: 3,
    app: 'LinkedIn',
    title: 'Job Alert: Senior React Engineer',
    content: 'A new position matching your profile has just been posted by Google. Early applicants get priority.',
    time: '1h ago',
    priority: 'medium',
    category: 'career',
    read: true,
    icon: ''
  },
  {
    id: 4,
    app: 'Instagram',
    title: 'Sarah_92 liked your story',
    content: 'Sarah_92 and 45 others liked your story from the hiking trip.',
    time: '2h ago',
    priority: 'low',
    category: 'social',
    read: true,
    icon: ''
  },
  {
    id: 5,
    app: 'Health',
    title: 'Time to move!',
    content: 'You have been sitting for 2 hours. Time to stand up and stretch for 5 minutes.',
    time: '3h ago',
    priority: 'high',
    category: 'health',
    read: false,
    icon: ''
  },
  {
    id: 6,
    app: 'Slack',
    title: '#design-system mention',
    content: '@Alex can you take a look at the new button component specs? Needs approval.',
    time: '4h ago',
    priority: 'high',
    category: 'work',
    read: true,
    icon: ''
  }
];

const App = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedNotifId, setSelectedNotifId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  
  // New State for Meta Features
  const [focusMode, setFocusMode] = useState(false);
  const [focusTimeLeft, setFocusTimeLeft] = useState<number | null>(null); // Seconds
  const [actionItems, setActionItems] = useState<ActionItem[]>([]);
  const [loadingActions, setLoadingActions] = useState(false);

  // Focus Timer Logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (focusMode && focusTimeLeft !== null && focusTimeLeft > 0) {
      interval = setInterval(() => {
        setFocusTimeLeft((prev) => {
          if (prev && prev <= 1) {
            setFocusMode(false); // Auto exit when timer hits 0
            return null;
          }
          return prev ? prev - 1 : null;
        });
      }, 1000);
    } else if (!focusMode) {
      setFocusTimeLeft(null);
    }
    return () => clearInterval(interval);
  }, [focusMode, focusTimeLeft]);

  const startFocusSession = (minutes: number | null) => {
    setFocusMode(true);
    if (minutes) {
      setFocusTimeLeft(minutes * 60);
    } else {
      setFocusTimeLeft(null); // Infinite
    }
  };

  const endFocusSession = () => {
    setFocusMode(false);
    setFocusTimeLeft(null);
  };

  // Initial Action Extraction
  useEffect(() => {
    const fetchActions = async () => {
      setLoadingActions(true);
      const items = await generateActionItems(notifications);
      setActionItems(items);
      setLoadingActions(false);
    };
    fetchActions();
  }, []); 

  // Simulate an incoming notification
  useEffect(() => {
    const timer = setTimeout(async () => {
      const newNotif: Notification = {
        id: Date.now(),
        app: 'Calendar',
        title: 'Meeting in 10 minutes',
        content: 'Sync with Product Team starts soon.',
        time: 'Just now',
        priority: 'medium', // Default
        category: 'work',
        read: false,
        icon: ''
      };

      // AI Analysis
      const aiPriority = await analyzePriority(newNotif.title, newNotif.content);
      newNotif.priority = aiPriority;

      setNotifications(prev => [newNotif, ...prev]);
      
      // If high priority, maybe add an action item dynamically?
      if (aiPriority === 'high') {
         setActionItems(prev => [{
             id: `auto-${Date.now()}`,
             task: `Attend ${newNotif.app} meeting: ${newNotif.title}`,
             sourceApp: newNotif.app,
             priority: 'high',
             completed: false
         }, ...prev]);
      }
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    if (selectedNotifId === id) setSelectedNotifId(null);
  };

  const handleArchive = (id: number) => {
    handleDelete(id);
  };

  const toggleActionItem = (id: string) => {
    setActionItems(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  // Filter Logic: If Focus Mode is ON, hide Low priority and Social stuff
  const filteredNotifications = notifications.filter(n => {
    if (focusMode) {
      if (n.priority === 'low' || n.category === 'social') return false;
    }
    
    if (activeTab === 'unread') return !n.read;
    if (activeTab === 'important') return n.priority === 'high';
    if (searchQuery) return n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              n.app.toLowerCase().includes(searchQuery.toLowerCase());
    return true;
  });

  return (
    <div className={`min-h-screen font-sans pb-20 transition-colors duration-500 ${focusMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        focusMode={focusMode}
        startFocusSession={startFocusSession}
        endFocusSession={endFocusSession}
        focusTimeLeft={focusTimeLeft}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        
        {/* Layout Grid: Changes based on Focus Mode and Screen Size */}
        <div className={`grid grid-cols-1 ${focusMode ? 'lg:grid-cols-12' : 'lg:grid-cols-3'} gap-6`}>
          
          {/* Main Feed Column */}
          <div className={`${focusMode ? 'lg:col-span-8' : 'lg:col-span-2'} space-y-6`}>
            {/* Top Stats - Hide in Focus Mode to reduce noise, or keep minimal */}
            {!focusMode && <StatsBar notifications={notifications} />}

            {/* AI Summary Section */}
            <AISummary notifications={notifications.filter(n => !n.read)} />

            {/* Tabs */}
            <div className={`flex items-center gap-2 mb-4 border-b pb-1 sticky top-[88px] z-10 pt-2 transition-colors ${focusMode ? 'bg-slate-900/95 border-slate-700' : 'bg-slate-50/95 border-slate-200'}`}>
              {['all', 'unread', 'important'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-200 text-sm ${
                    activeTab === tab
                      ? (focusMode ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900' : 'bg-slate-900 text-white shadow-lg shadow-slate-200')
                      : (focusMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-800 hover:bg-white')
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
              <div className={`ml-auto text-xs font-medium hidden sm:block ${focusMode ? 'text-slate-500' : 'text-slate-400'}`}>
                Showing {filteredNotifications.length} notifications
              </div>
            </div>

            {/* List */}
            <div className="space-y-3">
              {filteredNotifications.length === 0 ? (
                <div className={`flex flex-col items-center justify-center py-20 rounded-2xl border border-dashed ${focusMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-300'}`}>
                  <div className={`p-4 rounded-full mb-4 ${focusMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                    <Bell className={`w-8 h-8 ${focusMode ? 'text-slate-500' : 'text-slate-300'}`} />
                  </div>
                  <h3 className={`text-lg font-semibold ${focusMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {focusMode ? 'Focus Zone Clear' : 'All caught up!'}
                  </h3>
                  <p className={`text-sm ${focusMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    {focusMode ? 'No high-priority notifications interrupting your flow.' : 'No notifications to display in this view.'}
                  </p>
                </div>
              ) : (
                filteredNotifications.map(notif => (
                  <NotificationItem 
                    key={notif.id} 
                    notification={notif}
                    isSelected={selectedNotifId === notif.id}
                    onSelect={() => setSelectedNotifId(selectedNotifId === notif.id ? null : notif.id)}
                    onDelete={handleDelete}
                    onArchive={handleArchive}
                  />
                ))
              )}
            </div>
          </div>

          {/* Right Sidebar: Smart Suggestions & Action Board */}
          <div className={`${focusMode ? 'lg:col-span-4' : 'lg:col-span-1'} space-y-6`}>
            
            {/* User Profile */}
            <ProfileCard focusMode={focusMode} focusTimeLeft={focusTimeLeft} />

            {/* The Meta Feature: Action Board */}
            <ActionBoard 
              actions={actionItems} 
              onToggleAction={toggleActionItem} 
              loading={loadingActions} 
              focusMode={focusMode}
            />

            {/* Smart Suggestions (Hide in Focus Mode to keep it clean, or keep it?) */}
            {!focusMode && <SmartSuggestions />}
            
            {focusMode && (
              <div className="p-6 rounded-2xl bg-slate-800 border border-slate-700 text-center animate-in fade-in duration-500">
                 <CheckCircle2 className="w-12 h-12 text-indigo-500 mx-auto mb-3 opacity-50" />
                 <h4 className="text-white font-semibold">Focus Mode Active</h4>
                 <p className="text-slate-400 text-sm mt-2">
                   {focusTimeLeft 
                     ? "Timer active. Social notifications are muted." 
                     : "Social notifications and low-priority alerts are hidden."
                   }
                 </p>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Voice Assistant Overlay */}
      <VoiceAssistant notifications={notifications} />
    </div>
  );
};

export default App;