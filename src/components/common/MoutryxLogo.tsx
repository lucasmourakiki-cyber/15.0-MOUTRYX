import React from 'react';
import moutryxOfficialLogo from '../../assets/images/moutryx_official_logo_1787452104677.jpg';
import moutryxSymbolIcon from '../../assets/images/moutryx_symbol_icon_1787452117866.jpg';
import moutryxHeroBanner from '../../assets/images/moutryx_hero_banner_1787452187690.jpg';

interface MoutryxLogoProps {
  variant?: 'icon' | 'horizontal' | 'full' | 'stacked' | 'banner' | 'official' | 'compact';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showSubtitle?: boolean;
  showTagline?: boolean;
  showPills?: boolean;
  className?: string;
  onClick?: () => void;
}

export const MoutryxLogo: React.FC<MoutryxLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  showSubtitle = true,
  showTagline = false,
  showPills = false,
  className = '',
  onClick,
}) => {
  const sizeMap = {
    xs: {
      icon: 'w-6 h-6',
      official: 'w-20 h-20',
      title: 'text-xs tracking-wider',
      sub: 'text-[7px] tracking-widest',
      tagline: 'text-[6px] tracking-wider',
      banner: 'h-12',
    },
    sm: {
      icon: 'w-8 h-8',
      official: 'w-28 h-28',
      title: 'text-sm tracking-wider',
      sub: 'text-[8px] tracking-widest',
      tagline: 'text-[7px] tracking-wider',
      banner: 'h-16',
    },
    md: {
      icon: 'w-10 h-10',
      official: 'w-36 h-36',
      title: 'text-base tracking-wider',
      sub: 'text-[9px] tracking-widest',
      tagline: 'text-[8px] tracking-wider',
      banner: 'h-24',
    },
    lg: {
      icon: 'w-14 h-14',
      official: 'w-48 h-48',
      title: 'text-xl tracking-wider',
      sub: 'text-[11px] tracking-widest',
      tagline: 'text-[9px] tracking-wider',
      banner: 'h-36',
    },
    xl: {
      icon: 'w-20 h-20',
      official: 'w-60 h-60',
      title: 'text-2xl tracking-widest',
      sub: 'text-xs tracking-[0.25em]',
      tagline: 'text-[10px] tracking-wider',
      banner: 'h-48',
    },
    '2xl': {
      icon: 'w-28 h-28',
      official: 'w-72 h-72',
      title: 'text-3xl tracking-widest',
      sub: 'text-sm tracking-[0.25em]',
      tagline: 'text-xs tracking-wider',
      banner: 'h-60',
    },
  };

  const currentSize = sizeMap[size];

  // Full Official 3D Logo Card (Direct reproduction of the uploaded branding)
  if (variant === 'official' || variant === 'full') {
    return (
      <div
        onClick={onClick}
        className={`relative overflow-hidden rounded-2xl border border-emerald-500/30 shadow-2xl bg-black flex items-center justify-center group ${className} ${
          onClick ? 'cursor-pointer hover:border-emerald-400/70 hover:shadow-emerald-950/50 transition-all' : ''
        }`}
      >
        <img
          src={moutryxOfficialLogo}
          alt="MOUTRYX - Gestão Inteligente Que Transformam"
          className={`${currentSize.official} object-contain rounded-xl`}
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // Stacked Layout (Ideal for Login screens and splash headers)
  if (variant === 'stacked') {
    return (
      <div
        onClick={onClick}
        className={`flex flex-col items-center justify-center text-center group select-none ${className} ${
          onClick ? 'cursor-pointer' : ''
        }`}
      >
        <div className="relative mb-3.5">
          <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-[#5F8F4E]/30 to-emerald-400/20 blur-md group-hover:opacity-100 opacity-75 transition-opacity" />
          <img
            src={moutryxOfficialLogo}
            alt="MOUTRYX Official Logo"
            className={`${currentSize.icon ? (size === 'lg' ? 'w-24 h-24' : size === 'xl' ? 'w-32 h-32' : 'w-16 h-16') : 'w-20 h-20'} relative rounded-2xl object-cover shadow-xl border border-emerald-500/50 group-hover:border-emerald-400 transition-all`}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col items-center">
          <div className="flex items-center">
            <span className={`font-black text-white ${currentSize.title} font-sans tracking-widest group-hover:text-emerald-100 transition-colors`}>
              MOUTRY
            </span>
            <span className={`font-black text-[#22c55e] ${currentSize.title} font-sans drop-shadow-[0_0_12px_rgba(34,197,94,0.7)]`}>
              X
            </span>
          </div>
          <p className="text-[10px] sm:text-xs font-bold uppercase text-[#D8C7A3] tracking-[0.25em] mt-1 flex items-center gap-1.5">
            <span className="w-3 h-[1.5px] bg-[#5F8F4E] inline-block rounded-full" />
            GESTÃO INTELIGENTE QUE TRANSFORMAM
            <span className="w-3 h-[1.5px] bg-[#5F8F4E] inline-block rounded-full" />
          </p>
        </div>
      </div>
    );
  }

  // Hero Banner Layout
  if (variant === 'banner') {
    return (
      <div
        onClick={onClick}
        className={`relative overflow-hidden rounded-2xl border border-emerald-500/30 shadow-2xl bg-black ${className} ${
          onClick ? 'cursor-pointer hover:border-emerald-400/60 transition-all' : ''
        }`}
      >
        <img
          src={moutryxHeroBanner}
          alt="MOUTRYX Gestão Aeroagrícola"
          className="w-full h-full object-cover object-center opacity-90"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent p-6 flex flex-col justify-center">
          <div className="flex items-center gap-3.5">
            <img
              src={moutryxSymbolIcon}
              alt="MOUTRYX Emblem"
              className="w-14 h-14 rounded-2xl shadow-xl border border-emerald-400/60 object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-baseline">
                <span className="font-black text-2xl sm:text-3xl text-white tracking-wider font-sans">
                  MOUTRY
                </span>
                <span className="font-black text-2xl sm:text-3xl text-[#22c55e] tracking-wider font-sans drop-shadow-[0_0_14px_rgba(34,197,94,0.7)]">
                  X
                </span>
                <span className="text-[10px] text-slate-400 font-bold ml-1 align-super">®</span>
              </div>
              <div className="text-[10px] sm:text-xs font-black uppercase text-[#D8C7A3] tracking-[0.22em] flex items-center gap-1.5 mt-0.5">
                <span className="w-3.5 h-[2px] bg-emerald-500 rounded-full inline-block" />
                GESTÃO INTELIGENTE QUE TRANSFORMAM
                <span className="w-3.5 h-[2px] bg-emerald-500 rounded-full inline-block" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Pure Icon Variant
  if (variant === 'icon') {
    return (
      <div
        onClick={onClick}
        className={`relative group inline-flex items-center justify-center shrink-0 ${className} ${
          onClick ? 'cursor-pointer' : ''
        }`}
      >
        <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-emerald-500/30 to-[#5F8F4E]/40 blur-xs group-hover:opacity-100 opacity-60 transition-opacity" />
        <img
          src={moutryxSymbolIcon}
          alt="MOUTRYX"
          className={`${currentSize.icon} relative rounded-xl object-cover shadow-md border border-emerald-500/50 group-hover:border-emerald-400 transition-all`}
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // Default: Horizontal Brand Representation
  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 select-none ${className} ${
        onClick ? 'cursor-pointer group' : ''
      }`}
    >
      {/* 3D Metallic & Neon Symbol Icon */}
      <div className="relative shrink-0">
        <div className="absolute -inset-0.5 rounded-xl bg-emerald-500/30 blur-xs group-hover:opacity-100 opacity-70 transition-opacity" />
        <img
          src={moutryxSymbolIcon}
          alt="MOUTRYX Emblem"
          className={`${currentSize.icon} relative rounded-xl object-cover shadow-sm border border-emerald-500/50 group-hover:border-emerald-400 transition-all`}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Typography */}
      <div className="flex flex-col justify-center leading-tight">
        <div className="flex items-center">
          <span className={`font-black text-white ${currentSize.title} font-sans tracking-wide group-hover:text-emerald-100 transition-colors`}>
            MOUTRY
          </span>
          <span className={`font-black text-[#22c55e] ${currentSize.title} font-sans drop-shadow-[0_0_8px_rgba(34,197,94,0.6)]`}>
            X
          </span>
          <span className="text-[9px] text-slate-400 font-bold ml-0.5 -mt-1">®</span>
        </div>

        {showSubtitle && (
          <span className={`font-bold uppercase text-[#D8C7A3] ${currentSize.sub} tracking-[0.2em] mt-0.5`}>
            {showTagline ? 'Gestão Inteligente que Transformam' : 'Gestão Aeroagrícola'}
          </span>
        )}

        {showPills && (
          <div className="flex items-center gap-2 mt-1.5 pt-1 border-t border-emerald-500/20 text-[9px] text-slate-300 font-semibold">
            <span className="text-emerald-400">🛸 DRONES</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400">🌾 OPERAÇÕES</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400">📊 RESULTADOS</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400">🧠 IA</span>
          </div>
        )}
      </div>
    </div>
  );
};

