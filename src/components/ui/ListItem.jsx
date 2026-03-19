import React from 'react';

export function ListItem({ title, subtitle, amount, status, amountColor = 'text-slate-900', className = '' }) {
  return (
    <div className={`flex justify-between items-center py-3 border-b border-slate-100 last:border-0 ${className}`}>
      <div>
        <p className="font-medium text-slate-800">{title}</p>
        {(subtitle || status) && (
          <p className="text-xs text-slate-500 mt-1 flex gap-2 items-center">
            {subtitle}
            {status && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase ${status.colorClass}`}>
                {status.label}
              </span>
            )}
          </p>
        )}
      </div>
      <div className={`font-semibold ${amountColor}`}>
        {amount}
      </div>
    </div>
  );
}
