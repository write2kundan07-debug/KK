
import React from 'react';
import { Mail, MessageCircle, Briefcase, Camera, Activity, Calendar as CalendarIcon, Hash } from 'lucide-react';

interface BrandIconProps {
  app: string;
  className?: string;
}

const BrandIcon: React.FC<BrandIconProps> = ({ app, className = "w-12 h-12" }) => {
  const name = app.toLowerCase();

  // Gmail - Official Colors (Simplified Vector)
  if (name.includes('gmail')) {
    return (
      <div className={`${className} bg-white rounded-xl shadow-sm border border-slate-100 p-2 flex items-center justify-center`}>
        <svg viewBox="0 0 24 24" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 5L12 12L22 5V19H17V10L12 13.5L7 10V19H2V5Z" fill="#EA4335"/>
          <path d="M2 5L12 12L22 5H2Z" fill="#C5221F" opacity="0.2"/>
        </svg>
      </div>
    );
  }

  // WhatsApp - Green Bubble
  if (name.includes('whatsapp')) {
    return (
      <div className={`${className} bg-[#25D366] rounded-xl shadow-sm flex items-center justify-center p-2`}>
        <svg viewBox="0 0 24 24" className="w-full h-full fill-white" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382C17.11 14.382 15.77 13.72 15.51 13.62C15.26 13.51 15.08 13.72 14.9 14.01C14.72 14.3 14.19 14.9 14.03 15.08C13.87 15.26 13.71 15.28 13.35 15.11C13 14.94 11.85 14.56 10.49 13.35C9.44 12.41 8.73 11.26 8.54 10.94C8.36 10.61 8.52 10.45 8.7 10.27C8.86 10.11 9.06 9.85 9.24 9.64C9.42 9.42 9.48 9.26 9.6 9.02C9.72 8.78 9.66 8.57 9.58 8.41C9.5 8.24 8.98 6.96 8.76 6.45C8.55 5.95 8.34 6.02 8.18 6.02C8.03 6.02 7.85 6.02 7.67 6.02C7.49 6.02 7.19 6.09 6.94 6.36C6.69 6.64 6 7.28 6 8.6C6 9.92 6.96 11.2 7.1 11.39C7.24 11.58 9.04 14.35 11.79 15.54C12.44 15.82 12.95 15.99 13.35 16.12C14.02 16.33 14.64 16.3 15.13 16.23C15.68 16.15 16.82 15.54 17.06 14.86C17.3 14.18 17.3 13.6 17.23 13.48C17.16 13.37 16.98 13.33 16.8 13.24H17.472V14.382ZM12.04 2C6.5 2 2 6.5 2 12.04C2 13.81 2.46 15.48 3.27 16.95L2.06 21.41L6.63 20.21C8.03 20.97 9.61 21.39 11.26 21.39H12.04C17.58 21.39 22.08 16.89 22.08 11.35C22.08 5.8 17.58 2 12.04 2Z" />
        </svg>
      </div>
    );
  }

  // LinkedIn - Blue Box
  if (name.includes('linkedin')) {
    return (
      <div className={`${className} bg-[#0077B5] rounded-xl shadow-sm flex items-center justify-center p-2`}>
        <svg viewBox="0 0 24 24" className="w-full h-full fill-white" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 0H5C2.239 0 0 2.239 0 5V19C0 21.761 2.239 24 5 24H19C21.762 24 24 21.761 24 19V5C24 2.239 21.762 0 19 0ZM8 19H5V8H8V19ZM6.5 6.732C5.534 6.732 4.75 5.942 4.75 4.968C4.75 3.994 5.534 3.204 6.5 3.204C7.466 3.204 8.25 3.994 8.25 4.968C8.25 5.942 7.467 6.732 6.5 6.732ZM20 19H17V13.396C17 10.028 13.444 10.385 13.444 13.396V19H10.444V8H13.444V9.64C14.842 7.031 20 6.915 20 12.016V19Z" />
        </svg>
      </div>
    );
  }

  // Instagram - Gradient
  if (name.includes('instagram')) {
    return (
      <div className={`${className} bg-gradient-to-tr from-[#FFDC80] via-[#FD1D1D] to-[#833AB4] rounded-xl shadow-sm flex items-center justify-center p-2`}>
        <svg viewBox="0 0 24 24" className="w-full h-full fill-white" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2.163C15.204 2.163 15.584 2.175 16.85 2.233C18.112 2.291 18.969 2.493 19.721 2.785C20.499 3.088 21.157 3.504 21.812 4.159C22.468 4.814 22.884 5.472 23.187 6.25C23.479 7.002 23.681 7.859 23.739 9.121C23.796 10.388 23.809 10.768 23.809 13.972C23.809 17.176 23.796 17.556 23.739 18.823C23.681 20.085 23.479 20.942 23.187 21.694C22.884 22.472 22.468 23.13 21.812 23.785C21.157 24.441 20.499 24.856 19.721 25.159C18.969 25.451 18.112 25.653 16.85 25.711C15.584 25.768 15.204 25.781 12 25.781C8.796 25.781 8.416 25.768 7.15 25.711C5.888 25.653 5.031 25.451 4.279 25.159C3.501 24.856 2.843 24.441 2.188 23.785C1.532 23.13 1.116 22.472 0.813 21.694C0.521 20.942 0.319 20.085 0.261 18.823C0.204 17.556 0.191 17.176 0.191 13.972C0.191 10.768 0.204 10.388 0.261 9.121C0.319 7.859 0.521 7.002 0.813 6.25C1.116 5.472 1.532 4.814 2.188 4.159C2.843 3.504 3.501 3.088 4.279 2.785C5.031 2.493 5.888 2.291 7.15 2.233C8.416 2.175 8.796 2.163 12 2.163ZM12 0C8.741 0 8.333 0.014 7.053 0.072C5.775 0.131 4.903 0.333 4.14 0.63C3.351 0.936 2.682 1.347 2.016 2.013C1.349 2.679 0.938 3.348 0.632 4.137C0.335 4.9 0.133 5.772 0.074 7.05C0.016 8.33 0 8.738 0 11.997C0 15.256 0.016 15.664 0.074 16.944C0.133 18.222 0.335 19.094 0.632 19.857C0.938 20.646 1.349 21.315 2.016 21.981C2.682 22.647 3.351 23.058 4.14 23.364C4.903 23.661 5.775 23.863 7.053 23.922C8.333 23.98 8.741 23.994 12 23.994C15.259 23.994 15.667 23.98 16.947 23.922C18.225 23.863 19.097 23.661 19.86 23.364C20.649 23.058 21.318 22.647 21.984 21.981C22.651 21.315 23.062 20.646 23.368 19.857C23.665 19.094 23.867 18.222 23.926 16.944C23.984 15.664 24 15.256 24 11.997C24 8.738 23.984 8.33 23.926 7.05C23.867 5.772 23.665 4.9 23.368 4.137C23.062 3.348 22.651 2.679 21.984 2.013C21.318 1.347 20.649 0.936 19.86 0.63C19.097 0.333 18.225 0.131 16.947 0.072C15.667 0.014 15.259 0 12 0Z" transform="scale(0.8) translate(3,3)"/>
          <path d="M12 5.838C8.597 5.838 5.838 8.597 5.838 12C5.838 15.403 8.597 18.162 12 18.162C15.403 18.162 18.162 15.403 18.162 12C18.162 8.597 15.403 5.838 12 5.838ZM12 16C9.791 16 8 14.209 8 12C8 9.791 9.791 8 12 8C14.209 8 16 9.791 16 12C16 14.209 14.209 16 12 16Z" transform="scale(0.8) translate(3,3)"/>
          <circle cx="18.406" cy="5.594" r="1.44" transform="scale(0.8) translate(3,3)"/>
        </svg>
      </div>
    );
  }

  // Slack - Multi color hash
  if (name.includes('slack')) {
    return (
      <div className={`${className} bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center p-2`}>
        <svg viewBox="0 0 24 24" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
           <path fill="#E01E5A" d="M6 15a2.5 2.5 0 1 1-2.5-2.5H6v2.5zM7.5 15a2.5 2.5 0 1 1 2.5-2.5V15h-2.5z"/>
           <path fill="#36C5F0" d="M7.5 6a2.5 2.5 0 1 1 2.5 2.5V6h-2.5zM6 7.5a2.5 2.5 0 1 1-2.5 2.5H6v-2.5z"/>
           <path fill="#2EB67D" d="M17 7.5a2.5 2.5 0 1 1 2.5 2.5H17v-2.5zM15 6a2.5 2.5 0 1 1 2.5 2.5V6h-2.5z"/>
           <path fill="#ECB22E" d="M15 15a2.5 2.5 0 1 1 2.5 2.5V15h-2.5zM17 15a2.5 2.5 0 1 1 2.5 2.5H17v-2.5z"/>
        </svg>
      </div>
    );
  }

  // Calendar
  if (name.includes('calendar')) {
     return (
        <div className={`${className} bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center p-2`}>
             <CalendarIcon className="w-full h-full text-blue-600" strokeWidth={2} />
        </div>
     )
  }

  // Health
  if (name.includes('health')) {
      return (
         <div className={`${className} bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center p-2`}>
              <Activity className="w-full h-full text-red-500" strokeWidth={2.5} />
         </div>
      )
  }

  // Fallback
  return (
    <div className={`${className} bg-slate-100 rounded-xl flex items-center justify-center p-2`}>
       <span className="text-xl font-bold text-slate-400">{app.charAt(0)}</span>
    </div>
  );
};

export default BrandIcon;
