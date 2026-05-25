
import React, { useState } from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface Props {
  lang: Language;
}

const IdentityCard: React.FC<Props> = ({ lang }) => {
  const t = translations[lang];
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('0009-0007-7571-3178');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-md relative overflow-hidden group" dir={t.dir}>
      <div className="absolute top-0 right-0 rtl:right-auto rtl:left-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <i className="fa-solid fa-shield-halved text-8xl text-blue-500"></i>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6 rtl:flex-row-reverse">
          <h2 className="text-xl font-bold text-slate-800 uppercase tracking-wider">{t.specsTitle}</h2>
          <span className="bg-blue-50 text-blue-600 text-[10px] px-2 py-1 rounded border border-blue-200 font-bold">V2.6-PRO</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className={`flex flex-col ${t.dir === 'rtl' ? 'border-r-2 pr-4' : 'border-l-2 pl-4'} border-blue-500`}>
              <span className="text-[10px] font-mono text-slate-400 uppercase">{t.modIdentity}</span>
              <span className="text-lg font-bold text-slate-800">GEMINI CORE 2.6 PRO</span>
            </div>
            <div className={`flex flex-col ${t.dir === 'rtl' ? 'border-r-2 pr-4' : 'border-l-2 pl-4'} border-blue-500`}>
              <span className="text-[10px] font-mono text-slate-400 uppercase">{t.leadArchitect}</span>
              <span className="text-lg font-bold text-slate-800">Zoubirou Mohammed Ilyes</span>
            </div>
            <div className={`flex flex-col ${t.dir === 'rtl' ? 'border-r-2 pr-4' : 'border-l-2 pl-4'} border-blue-500`}>
              <span className="text-[10px] font-mono text-slate-400 uppercase">{t.orcidId}</span>
              <div className="flex items-center justify-between">
                <span className="text-lg font-mono font-bold text-blue-600">0009-0007-7571-3178</span>
                <button 
                  onClick={handleCopy}
                  className="text-[10px] bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded transition-colors text-slate-600"
                >
                  <i className={`fa-solid ${copied ? 'fa-check text-emerald-500' : 'fa-copy'} mr-1`}></i>
                  {copied ? t.copied : t.copy}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
            <div className="font-bold text-xs mb-3 text-slate-500 uppercase tracking-widest flex items-center rtl:flex-row-reverse">
              <i className={`${t.dir === 'rtl' ? 'ml-2' : 'mr-2'} fa-solid fa-certificate text-blue-500`}></i>
              {t.certStatus}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs rtl:flex-row-reverse">
                <span className="text-slate-500">{t.integrityCheck}</span>
                <span className="text-emerald-600 font-bold">{t.passed}</span>
              </div>
              <div className="flex justify-between items-center text-xs rtl:flex-row-reverse">
                <span className="text-slate-500">{t.cicdPipeline}</span>
                <span className="text-emerald-600 font-bold">{t.active}</span>
              </div>
              <div className="flex justify-between items-center text-xs rtl:flex-row-reverse">
                <span className="text-slate-500">{t.auditReadiness}</span>
                <span className="text-blue-600 font-bold uppercase">{t.readyInspection}</span>
              </div>
              <div className={`mt-4 pt-3 border-t border-slate-200 text-[10px] italic text-slate-400 ${t.dir === 'rtl' ? 'text-right' : ''}`}>
                "Noyau Cognitif Souverain: {t.complianceQuote}"
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdentityCard;
