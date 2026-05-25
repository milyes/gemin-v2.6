
import React, { useState, useRef, useEffect } from 'react';
import { GeminiService } from '../services/gemini';
import { ChatMessage, Language, Model } from '../types';
import { translations } from '../translations';

interface Props {
  lang: Language;
  activeModel: Model;
  setActiveModel: (model: Model) => void;
}

const ChatInterface: React.FC<Props> = ({ lang, activeModel, setActiveModel }) => {
  const t = translations[lang];
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const gemini = useRef(new GeminiService());

  useEffect(() => {
    setMessages([{ 
      role: 'model', 
      text: t.welcomeMsg, 
      timestamp: Date.now() 
    }]);
  }, [lang, t.welcomeMsg]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await gemini.current.askExpert(input, lang, activeModel);
    const aiMsg: ChatMessage = { role: 'model', text: response, timestamp: Date.now() };
    
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl flex flex-col h-[500px] shadow-md overflow-hidden" dir={t.dir}>
      <div className={`p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 ${t.dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest flex items-center">
          <i className={`${t.dir === 'rtl' ? 'ml-2' : 'mr-2'} fa-solid fa-robot text-blue-600`}></i>
          <span>{t.chatTitle}</span><span className="text-slate-400 font-mono normal-case ml-2">({activeModel})</span>
        </h3>
        <div className="flex items-center space-x-2 rtl:space-x-reverse bg-slate-100 p-1 rounded-md border border-slate-200">
          <button 
            onClick={() => setActiveModel('GEMINI')}
            className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase transition-colors ${activeModel === 'GEMINI' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-200'}`}>
            Gemini
          </button>
          <button 
            onClick={() => setActiveModel('IA22_LOGIC')}
            className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase transition-colors ${activeModel === 'IA22_LOGIC' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:bg-slate-200'}`}>
            IA22_LOGIC
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-sm">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-xl relative group transition-all duration-300 ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white shadow-sm' 
                : `bg-slate-100 text-slate-700 border border-slate-200 ai-message-entrance ${t.dir === 'rtl' ? 'border-r-4 border-r-blue-500' : 'border-l-4 border-l-blue-500'}`
            }`}>
              {msg.role === 'model' && (
                <button 
                  onClick={() => handleCopy(msg.text)}
                  className={`absolute top-2 ${t.dir === 'rtl' ? 'left-2' : 'right-2'} opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white p-1.5 rounded-md shadow-sm text-slate-500`}
                >
                  <i className="fa-solid fa-copy text-[10px]"></i>
                </button>
              )}
              
              <div className="flex items-center justify-between mb-1">
                <div className={`text-[10px] uppercase font-bold tracking-tighter flex items-center ${msg.role === 'user' ? 'opacity-80' : 'opacity-40 text-slate-800'} ${t.dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
                  {msg.role === 'user' ? (
                    t.auditor
                  ) : (
                    <>
                      <span className={`relative flex h-1.5 w-1.5 ${t.dir === 'rtl' ? 'ml-1.5' : 'mr-1.5'}`}>
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-600"></span>
                      </span>
                      Core Expert
                    </>
                  )}
                  <span className="mx-1">•</span>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              
              <p className={`whitespace-pre-wrap leading-relaxed relative z-10 ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}>{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className={`bg-slate-50 p-3 rounded-lg border border-slate-100 animate-pulse ${t.dir === 'rtl' ? 'border-r-4 border-r-blue-200' : 'border-l-4 border-l-blue-200'}`}>
              <span className="text-[10px] opacity-60 uppercase tracking-tighter font-bold text-slate-700">{t.thinking}</span>
              <div className="flex space-x-2 mt-1 rtl:space-x-reverse">
                <div className="h-1 w-1 bg-blue-600 rounded-full animate-bounce"></div>
                <div className="h-1 w-1 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="h-1 w-1 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-50/50 border-t border-slate-200">
        <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 focus-within:ring-2 ring-blue-500/10 transition-all">
          <input
            type="text"
            className="flex-1 bg-transparent border-none outline-none text-xs px-3 py-2 text-slate-700 placeholder:text-slate-400"
            placeholder={t.chatPlaceholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-30 shadow-sm"
          >
            <i className={`fa-solid ${t.dir === 'rtl' ? 'fa-paper-plane rotate-180' : 'fa-paper-plane'}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
