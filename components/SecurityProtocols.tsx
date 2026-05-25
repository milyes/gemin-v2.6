
import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface Props {
  lang: Language;
}

const SecurityProtocols: React.FC<Props> = ({ lang }) => {
  const t = translations[lang] as any;

  const shieldConfig = `shield_core:
  version: "2.6.1"
  mode: "STRICT_BLOCKING"

input_filters:
  - name: "prompt_injection_detector"
    algorithm: "VectorSimilarity"
    threshold: 0.85
    action: "DROP"`;

  const workflowSpec = `name: Sovereign Build & Secure
jobs:
  security_audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: SAST Scan (Bandit)
        run: bandit -r app/`;

  return (
    <div className="space-y-6" dir={t.dir}>
      <h3 className="text-xl font-bold text-slate-800 uppercase tracking-wider flex items-center">
        <i className={`${t.dir === 'rtl' ? 'ml-2' : 'mr-2'} fa-solid fa-user-shield text-blue-600`}></i>
        {t.securityProtocols}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3 rtl:flex-row-reverse">
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{t.shieldConfig}</span>
            <i className="fa-solid fa-code text-slate-300"></i>
          </div>
          <pre className="text-[10px] font-mono bg-slate-50 p-3 rounded-lg border border-slate-100 overflow-x-auto text-slate-700 leading-relaxed">
            {shieldConfig}
          </pre>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3 rtl:flex-row-reverse">
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{t.workflowSpec}</span>
            <i className="fa-solid fa-gears text-slate-300"></i>
          </div>
          <pre className="text-[10px] font-mono bg-slate-50 p-3 rounded-lg border border-slate-100 overflow-x-auto text-slate-700 leading-relaxed">
            {workflowSpec}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default SecurityProtocols;
