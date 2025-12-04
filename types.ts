
export type Priority = 'high' | 'medium' | 'low';

export interface Notification {
  id: number;
  app: string;
  title: string;
  content: string;
  time: string;
  priority: Priority;
  category: 'work' | 'personal' | 'social' | 'health' | 'career';
  read: boolean;
  icon: string;
}

export interface Stats {
  total: number;
  unread: number;
  important: number;
}

export interface ActionItem {
  id: string;
  task: string;
  sourceApp: string;
  priority: 'high' | 'medium';
  completed: boolean;
}
