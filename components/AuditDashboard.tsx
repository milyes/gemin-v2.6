
import React, { useState, useRef } from 'react';
import { AuditArtifact, Language } from '../types';
import { translations } from '../translations';

type FilterStatus = 'ALL' | 'VERIFIED' | 'PENDING' | 'FAILED';

interface Props {
  lang: Language;
  artifacts: AuditArtifact[];
  setArtifacts: React.Dispatch<React.SetStateAction<AuditArtifact[]>>;
}

const AuditDashboard: React.FC<Props> = ({ lang, artifacts, setArtifacts }) => {
  const [filter, setFilter] = useState<FilterStatus>('ALL');
  const [showConfirm, setShowConfirm] = useState(false);
  const [copyingManifest, setCopyingManifest] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const t = translations[lang] as any;

  const filteredArtifacts = filter === 'ALL' 
    ? artifacts 
    : artifacts.filter(art => art.status === filter);

  const statusColors = {
    VERIFIED: 'text-emerald-600',
    PENDING: 'text-amber-600',
    FAILED: 'text-rose-600'
  };

  const statusDots = {
    VERIFIED: 'bg-emerald-500',
    PENDING: 'bg-amber-500',
    FAILED: 'bg-rose-500'
  };

  const handleFilterSelection = (status: FilterStatus) => {
    if (status === 'ALL' && filter !== 'ALL') {
      setShowConfirm(true);
    } else {
      setFilter(status);
    }
  };

  const confirmReset = () => {
    setFilter('ALL');
    setShowConfirm(false);
  };

  const handleDownloadAll = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(artifacts, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "gemini_core_audit_manifest.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleCopyManifest = () => {
    navigator.clipboard.writeText(JSON.stringify(artifacts, null, 2));
    setCopyingManifest(true);
    setTimeout(() => setCopyingManifest(false), 2000);
  };

  const handleDownloadItem = (art: AuditArtifact) => {
    const dataStr = "data:text/plain;charset=utf-8," + encodeURIComponent(`Artifact: ${art.name}\nRole: ${art.role}\nStatus: ${art.status}\nHash: ${art.hash || 'N/A'}`);
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", art.name);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleCopyItem = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newArt: AuditArtifact = {
        name: file.name,
        role: 'Uploaded via Dashboard',
        format: file.name.split('.').pop()?.toUpperCase() as any || 'TEXT',
        status: 'PENDING'
      };
      setArtifacts(prev => [newArt, ...prev]);
      e.target.value = '';
    }
  };

  const filterOptions: { id: FilterStatus; label: string }[] = [
    { id: 'ALL', label: t.filterAll },
    { id: 'VERIFIED', label: t.filterVerified },
    { id: 'PENDING', label: t.filterPending },
    { id: 'FAILED', label: t.filterFailed },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 relative shadow-md h-full flex flex-col" dir={t.dir}>
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        onChange={handleFileChange}
      />
      
      {showConfirm && (
        <div className="absolute inset-0 z-20 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center p-6 text-center">
          <div className="max-w-xs space-y-4">
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto border border-blue-200">
              <i className="fa-solid fa-triangle-exclamation text-blue-600"></i>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-slate-800 uppercase tracking-wider text-sm">{t.confirmTitle}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{t.confirmDesc}</p>
            </div>
            <div className="flex space-x-3 rtl:space-x-reverse">
              <button 
                onClick={confirmReset}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold py-2 rounded transition-colors uppercase tracking-widest"
              >
                {t.confirmBtn}
              </button>
              <button 
                onClick={() => setShowConfirm(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-bold py-2 rounded transition-colors uppercase tracking-widest border border-slate-200"
              >
                {t.cancelBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 rtl:flex-row-reverse">
        <h3 className="text-lg font-bold text-slate-800 uppercase tracking-wider flex items-center">
          <i className={`${t.dir === 'rtl' ? 'ml-2' : 'mr-2'} fa-solid fa-clipboard-check text-blue-600`}></i>
          {t.auditTitle}
        </h3>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={handleCopyManifest}
            className={`text-[10px] px-3 py-1.5 rounded border transition-all font-bold uppercase flex items-center shadow-sm ${
              copyingManifest ? 'bg-emerald-50 border-emerald-300 text-emerald-600' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <i className={`fa-solid ${copyingManifest ? 'fa-check' : 'fa-copy'} mr-1.5 rtl:ml-1.5`}></i>
            {copyingManifest ? t.copied : t.copyManifest}
          </button>
          <button 
            onClick={handleUploadClick}
            className="text-[10px] bg-white hover:bg-slate-50 text-blue-600 px-3 py-1.5 rounded border border-blue-200 transition-all font-bold uppercase flex items-center shadow-sm"
          >
            <i className="fa-solid fa-upload mr-1.5 rtl:ml-1.5"></i>
            {t.upload}
          </button>
          <button 
            onClick={handleDownloadAll}
            className="text-[10px] bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded shadow-md transition-all font-bold uppercase flex items-center"
          >
            <i className="fa-solid fa-download mr-1.5 rtl:ml-1.5"></i>
            {t.download}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6 rtl:flex-row-reverse">
        {filterOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => handleFilterSelection(opt.id)}
            className={`px-3 py-1 rounded text-[10px] font-bold uppercase transition-all border ${
              filter === opt.id
                ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm'
                : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400 hover:text-slate-800'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto flex-1">
        <table className={`w-full text-left ${t.dir === 'rtl' ? 'text-right' : 'text-left'} font-mono text-xs`}>
          <thead>
            <tr className="border-b border-slate-100 text-slate-400">
              <th className="pb-3 font-bold uppercase">{t.colArtifact}</th>
              <th className="pb-3 font-bold uppercase hidden md:table-cell">{t.colRole}</th>
              <th className="pb-3 font-bold uppercase">{t.colFormat}</th>
              <th className="pb-3 font-bold uppercase text-center">{t.colStatus}</th>
              <th className={`pb-3 font-bold uppercase ${t.dir === 'rtl' ? 'text-left' : 'text-right'}`}>{t.actions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredArtifacts.length > 0 ? (
              filteredArtifacts.map((art, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="py-4 text-blue-600 font-bold">{art.name}</td>
                  <td className="py-4 text-slate-500 opacity-80 hidden md:table-cell">{art.role}</td>
                  <td className="py-4">
                    <span className="bg-slate-100 px-2 py-0.5 rounded text-[10px] text-slate-600 font-bold">{art.format}</span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse">
                      <span className={`h-2 w-2 rounded-full ${statusDots[art.status]}`}></span>
                      <span className={`font-bold text-[10px] ${statusColors[art.status]}`}>
                        {art.status === 'VERIFIED' ? t.filterVerified : art.status === 'PENDING' ? t.filterPending : t.filterFailed}
                      </span>
                    </div>
                  </td>
                  <td className={`py-4 ${t.dir === 'rtl' ? 'text-left' : 'text-right'}`}>
                    <div className={`flex items-center ${t.dir === 'rtl' ? 'justify-start' : 'justify-end'} gap-2 opacity-0 group-hover:opacity-100 transition-opacity`}>
                       <button 
                        onClick={() => handleCopyItem(art.name)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                        title={t.copy}
                       >
                         <i className="fa-solid fa-copy"></i>
                       </button>
                       <button 
                        onClick={() => handleDownloadItem(art)}
                        className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
                        title={t.download}
                       >
                         <i className="fa-solid fa-download"></i>
                       </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-10 text-center text-slate-400 italic">
                  {t.noArtifacts}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-3 bg-slate-50 rounded border border-slate-200">
          <div className="text-[10px] text-slate-400 mb-1">{t.itemsShown}</div>
          <div className="text-xl font-bold font-mono text-slate-800">{filteredArtifacts.length.toString().padStart(2, '0')}</div>
        </div>
        <div className="p-3 bg-slate-50 rounded border border-slate-200">
          <div className="text-[10px] text-slate-400 mb-1">{t.verifyDelay}</div>
          <div className="text-xl font-bold font-mono text-blue-600">12ms</div>
        </div>
        <div className="p-3 bg-slate-50 rounded border border-slate-200">
          <div className="text-[10px] text-slate-400 mb-1">{t.securityScore}</div>
          <div className="text-xl font-bold font-mono text-emerald-600">99.9%</div>
        </div>
      </div>
    </div>
  );
};

export default AuditDashboard;
