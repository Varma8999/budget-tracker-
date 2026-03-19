import React from 'react';

export function Card({ children, title, className = '' }) {
  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden hover:shadow-md transition-all duration-300 ${className}`}>
      {title && (
        <div className="px-6 py-4 border-b border-slate-100/80 bg-slate-50/50">
          <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}
