
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import IdentityCard from './components/IdentityCard';
import IntegrityFlow from './components/IntegrityFlow';
import AuditDashboard from './components/AuditDashboard';
import ChatInterface from './components/ChatInterface';
import SecurityProtocols from './components/SecurityProtocols';
import { Language, AuditArtifact, Model } from './types';
import { translations } from './translations';

const INITIAL_ARTIFACTS: AuditArtifact[] = [
  { 
    name: 'verification_result.json', 
    role: 'Final Compliance Proof', 
    format: 'JSON', 
    status: 'VERIFIED',
    hash: 'e3b0c442...7852b855'
  },
  { name: 'GitHub Action Log', role: 'Calculation Trace', format: 'LOG', status: 'VERIFIED' },
  { name: 'METADATA.json', role: 'Cryptographic Reference', format: 'JSON', status: 'VERIFIED' },
  { name: 'Doc Integrity Pack', role: 'GEMINI_CORE_2.6_PRO_DOCS.zip', format: 'LOG', status: 'VERIFIED' },
  { name: 'IA22 Shield Policy', role: 'Security Ruleset', format: 'TEXT', status: 'VERIFIED' },
  { name: 'Legacy weights.bin', role: 'Historical Weights', format: 'TEXT', status: 'PENDING' }
];

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('EN');
  const [sessionCopied, setSessionCopied] = useState(false);
    const [artifacts, setArtifacts] = useState<AuditArtifact[]>(INITIAL_ARTIFACTS);
  const [activeModel, setActiveModel] = useState<Model>('GEMINI');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const t = translations[lang] as any;

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  const handleGlobalCopy = () => {
    navigator.clipboard.writeText(`Gemini Core 2.6 Pro Audit Session - ${new Date().toISOString()}`);
    setSessionCopied(true);
    setTimeout(() => setSessionCopied(false), 2000);
  };

  const handleGlobalDownload = () => {
    // Generate JSON file containing basic session information
    const sessionData = {
      system_name: "GEMINI CORE 2.6 PRO",
      kernel_status: "NOMINAL",
      liaison_id: "LIAISON-ACTIVE-0927",
      timestamp: new Date().toISOString(),
      architect: "Zoubirou Mohammed Ilyes",
      integrity_signature: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      artifacts_count: artifacts.length
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(sessionData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `kernel_data_export_${Date.now()}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleGlobalUpload = () => {
    fileInputRef.current?.click();
  };

  const onAddArtifact = (file: File) => {
    const newArt: AuditArtifact = {
      name: file.name,
      role: 'Imported System Artifact',
      format: file.name.split('.').pop()?.toUpperCase() as any || 'TEXT',
      status: 'PENDING'
    };
    setArtifacts(prev => [newArt, ...prev]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onAddArtifact(file);
      e.target.value = '';
    }
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-blue-500/10 transition-colors duration-500 bg-[#f8fafc]">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        onChange={handleFileChange}
      />
      
      <Header lang={lang} setLang={setLang} />
      
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        {/* System Controls Bar */}
        <div className="bg-white border border-blue-100 p-2 rounded-2xl flex flex-wrap gap-4 items-center shadow-lg">
          <div className="flex items-center space-x-3 rtl:space-x-reverse px-4 border-r rtl:border-r-0 rtl:border-l border-slate-100">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-blue-500/20 shadow-lg">
              <i className="fa-solid fa-terminal"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.systemControls}</span>
              <span className="text-xs font-black text-slate-800 uppercase tracking-tight">Active Liaison</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 flex-1 px-2">
            <button 
              onClick={handleGlobalCopy}
              className={`flex-1 min-w-[140px] flex items-center justify-center space-x-2 rtl:space-x-reverse py-3 px-4 rounded-xl font-bold text-xs uppercase transition-all transform active:scale-95 ${
                sessionCopied ? 'bg-emerald-500 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <i className={`fa-solid ${sessionCopied ? 'fa-check' : 'fa-copy'}`}></i>
              <span>{sessionCopied ? t.copied : t.copySession}</span>
            </button>
            <button 
              onClick={handleGlobalUpload}
              className="flex-1 min-w-[140px] flex items-center justify-center space-x-2 rtl:space-x-reverse py-3 px-4 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 font-bold text-xs uppercase border border-blue-100 transition-all transform active:scale-95"
            >
              <i className="fa-solid fa-cloud-arrow-up"></i>
              <span>{t.importData}</span>
            </button>
            <button 
              onClick={handleGlobalDownload}
              className="flex-1 min-w-[140px] flex items-center justify-center space-x-2 rtl:space-x-reverse py-3 px-4 rounded-xl bg-blue-600 text-white hover:bg-blue-700 font-bold text-xs uppercase shadow-md shadow-blue-500/20 transition-all transform active:scale-95"
            >
              <i className="fa-solid fa-file-export"></i>
              <span>{t.exportData}</span>
            </button>
          </div>
        </div>

        {/* Intro Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <div className={`inline-flex items-center space-x-2 rtl:space-x-reverse bg-blue-50 border border-blue-200 px-3 py-1 rounded-full`}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                </span>
                <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest">{t.online}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-800">
                {t.mainHeading} <span className="text-blue-600">Gemini Core 2.6 Pro</span>
              </h2>
              <p className="text-slate-500 max-w-2xl leading-relaxed text-lg">
                {t.mainDesc}
              </p>
            </div>
            
            <IdentityCard lang={lang} />
          </div>
          
          <div className="space-y-8">
             <IntegrityFlow lang={lang} />
             <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl">
                <h4 className="font-bold text-lg mb-2 uppercase tracking-tight">{t.pubNotice}</h4>
                <p className="text-sm opacity-90 leading-relaxed mb-6">
                  {t.pubDesc}
                </p>
                <div className={`flex items-center space-x-3 rtl:space-x-reverse text-[10px] font-mono bg-white/10 p-3 rounded-xl backdrop-blur-sm`}>
                  <i className="fa-solid fa-fingerprint text-2xl"></i>
                  <div className={t.dir === 'rtl' ? 'text-right' : 'text-left'}>
                    <div className="opacity-70 font-bold uppercase">{t.orcidVerified}</div>
                    <div className="font-black text-xs">Zoubirou M. I.</div>
                  </div>
                </div>
             </div>
          </div>
        </section>

        {/* Security & Protocols Section */}
        <section className="bg-slate-50/50 p-8 rounded-3xl border border-slate-200/50">
          <SecurityProtocols lang={lang} />
        </section>

        {/* Audit Details */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-stretch">
          <AuditDashboard 
            lang={lang} 
            artifacts={artifacts} 
            setArtifacts={setArtifacts}
          />
          <ChatInterface 
            lang={lang} 
            activeModel={activeModel} 
            setActiveModel={setActiveModel} 
          />
        </section>

        {/* Footer info */}
        <footer className="pt-12 border-t border-slate-200 text-center space-y-4">
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-[0.2em]">
            {t.officialDoc}
          </p>
          <p className="text-[9px] font-semibold italic text-slate-400 max-w-2xl mx-auto leading-loose">
            {t.footerQuote}
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
