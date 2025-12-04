import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Bell, Zap, Star } from 'lucide-react';
import { Notification } from '../types';

interface StatsBarProps {
  notifications: Notification[];
}

const StatsBar: React.FC<StatsBarProps> = ({ notifications }) => {
  const stats = {
    total: notifications.length,
    unread: notifications.filter(n => !n.read).length,
    important: notifications.filter(n => n.priority === 'high').length
  };

  const data = [
    { name: 'Work', count: notifications.filter(n => n.category === 'work').length, color: '#4f46e5' },
    { name: 'Social', count: notifications.filter(n => n.category === 'social').length, color: '#ec4899' },
    { name: 'Personal', count: notifications.filter(n => n.category === 'personal').length, color: '#10b981' },
    { name: 'Other', count: notifications.filter(n => !['work', 'social', 'personal'].includes(n.category)).length, color: '#64748b' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
      {/* Quick Stats Cards */}
      <div className="lg:col-span-2 grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:border-indigo-200 transition-colors">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-indigo-50 rounded-lg">
              <Bell className="w-4 h-4 text-indigo-600" />
            </div>
            <span className="text-sm font-medium text-slate-500">Total</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.total}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:border-yellow-200 transition-colors">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-yellow-50 rounded-lg">
              <Zap className="w-4 h-4 text-yellow-600" />
            </div>
            <span className="text-sm font-medium text-slate-500">Unread</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.unread}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:border-red-200 transition-colors">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-red-50 rounded-lg">
              <Star className="w-4 h-4 text-red-600" />
            </div>
            <span className="text-sm font-medium text-slate-500">Important</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.important}</p>
        </div>
      </div>

      {/* Mini Chart */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 hidden lg:block">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Activity by Category</p>
        <div className="h-16 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" hide />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{fill: 'transparent'}}
              />
              <Bar dataKey="count" radius={[4, 4, 4, 4]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StatsBar;