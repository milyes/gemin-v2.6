
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface HeaderProps {
  lang: Language;
  setLang: (l: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ lang, setLang }) => {
  const t = translations[lang];
  
  return (
    <nav className="border-b border-blue-500/10 bg-white/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 shadow-sm" dir={t.dir}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
            <i className="fa-solid fa-microchip text-white text-sm"></i>
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tighter text-blue-600">{t.title}</h1>
            <p className="text-[10px] font-mono opacity-60 text-slate-500 uppercase tracking-widest">{t.subtitle}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-6 rtl:space-x-reverse">
          <div className="flex bg-slate-100 rounded-lg p-1 space-x-1 rtl:space-x-reverse">
            {(['EN', 'FR', 'AR'] as Language[]).map(l => (
              <button 
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${
                  lang === l ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          
          <div className="hidden md:flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono">
            <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-slate-600 font-semibold">{t.verifiedStatus}</span>
          </div>
          <div className="text-[10px] text-right rtl:text-left font-mono hidden sm:block">
            <div className="opacity-50 text-slate-500">{t.pubDate}</div>
            <div className="font-bold text-slate-700">2025-09-27</div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
