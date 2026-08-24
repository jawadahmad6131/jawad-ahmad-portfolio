import React from 'react';

interface PhoneMockupProps {
  children: React.ReactNode;
  variant?: 'iphone' | 'android' | 'compact';
  titleBar?: string;
  accentGlow?: boolean;
  className?: string;
  onScreenClick?: () => void;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  children,
  variant = 'iphone',
  titleBar,
  accentGlow = false,
  className = '',
  onScreenClick
}) => {
  return (
    <div
      className={`relative mx-auto transition-transform duration-300 ${
        accentGlow ? 'drop-shadow-[0_20px_50px_rgba(14,165,233,0.18)]' : 'drop-shadow-2xl'
      } ${className}`}
    >
      {/* Outer Titanium Chassis Frame */}
      <div className="relative rounded-[42px] p-[10px] bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_25px_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
        
        {/* Inner Bezel */}
        <div className="relative rounded-[34px] overflow-hidden bg-slate-950 border border-slate-800 flex flex-col h-full w-full select-none">
          
          {/* Dynamic Island / Speaker Notch */}
          <div className="relative z-30 pt-2 px-6 pb-1 bg-slate-950/90 backdrop-blur-md flex items-center justify-between text-[11px] font-medium text-slate-400 border-b border-slate-900/60">
            <span>9:41</span>
            
            {/* Dynamic Island Pill */}
            <div className="w-24 h-4 bg-black rounded-full flex items-center justify-center gap-1.5 px-2 shadow-inner border border-slate-800/80">
              <div className="w-2 h-2 rounded-full bg-slate-900 border border-slate-700/60" />
              <div className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            </div>

            <div className="flex items-center gap-1.5 text-slate-300">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.28 19.58 10.59 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9z"/>
              </svg>
              <div className="w-4 h-2 rounded-xs border border-slate-400 p-[1px] flex items-center">
                <div className="h-full w-full bg-emerald-400 rounded-xs" />
              </div>
            </div>
          </div>

          {/* Optional Title / Header Strip inside the Phone */}
          {titleBar && (
            <div className="bg-slate-900/90 backdrop-blur-sm border-b border-slate-800/60 px-4 py-2 flex items-center justify-between text-xs font-semibold text-slate-200">
              <span className="truncate">{titleBar}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20 font-mono">
                Flutter 3.x
              </span>
            </div>
          )}

          {/* Screen Content Container */}
          <div 
            onClick={onScreenClick}
            className={`relative flex-1 overflow-y-auto overflow-x-hidden bg-slate-950 text-slate-100 ${
              onScreenClick ? 'cursor-pointer' : ''
            }`}
          >
            {children}
          </div>

          {/* Home Bar Gesture Indicator */}
          <div className="pt-1.5 pb-2 bg-slate-950 flex justify-center items-center border-t border-slate-900/60">
            <div className="w-32 h-1 bg-slate-600/60 rounded-full" />
          </div>

        </div>
      </div>

      {/* Side Volume and Power Buttons Graphic Accent */}
      <div className="absolute -left-[12px] top-24 w-[3px] h-9 bg-slate-700 rounded-l-md border-l border-slate-500/40" />
      <div className="absolute -left-[12px] top-36 w-[3px] h-12 bg-slate-700 rounded-l-md border-l border-slate-500/40" />
      <div className="absolute -right-[12px] top-28 w-[3px] h-14 bg-slate-700 rounded-r-md border-r border-slate-500/40" />
    </div>
  );
};
