import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';

export const CoachView: React.FC = () => {
  const { chatMessages, sendCoachMessage, isCoachTyping } = useApp();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'Adjust my calories for rest day',
    'Why is my recovery at 87%?',
    'Suggest an alternative to Barbell Bench',
    'Analyze my progressive overload'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isCoachTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isCoachTyping) return;
    const msg = inputText.trim();
    setInputText('');
    await sendCoachMessage(msg);
  };

  const handlePromptClick = (prompt: string) => {
    setInputText(prompt);
  };

  return (
    <div className="pt-20 pb-28 md:pb-12 px-4 sm:px-6 max-w-4xl mx-auto flex flex-col h-[calc(100vh-5rem)]">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#39ff88]/15 border border-[#39ff88]/30 flex items-center justify-center text-[#39ff88]">
            <span className="material-symbols-outlined text-[24px]">psychology</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#dbe5d8]">FitTrack AI Coach</h1>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-[#39ff88] animate-pulse" />
              <span className="text-[11px] text-[#39ff88] font-medium">
                Biometric Grounding Active (Gemini 2.5)
              </span>
            </div>
          </div>
        </div>

        <div className="text-right hidden sm:block">
          <span className="text-xs text-[#bacbb9]">Readiness Grounding</span>
          <p className="text-xs font-mono font-bold text-[#39ff88]">87% • Optimal</p>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">
        {chatMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-3xl p-4 sm:p-5 ${
                  isUser
                    ? 'bg-[#39ff88] text-[#003918] rounded-tr-sm shadow-[0_0_20px_rgba(57,255,136,0.2)] font-medium'
                    : 'glass-panel rounded-tl-sm text-[#dbe5d8] border border-white/10'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                {/* Telemetry Data Cluster if present */}
                {msg.dataCluster && (
                  <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
                    {Object.entries(msg.dataCluster).map(([key, val]) => (
                      <div
                        key={key}
                        className="bg-black/30 rounded-xl p-2 text-center border border-white/5"
                      >
                        <span className="text-[9px] uppercase tracking-wider text-[#bacbb9] block">
                          {key}
                        </span>
                        <span className="text-xs font-mono font-bold text-[#39ff88]">{val}</span>
                      </div>
                    ))}
                  </div>
                )}

                <span
                  className={`text-[10px] block mt-2 ${
                    isUser ? 'text-[#003918]/70 text-right' : 'text-[#bacbb9]/60'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isCoachTyping && (
          <div className="flex items-center gap-2 glass-panel p-3.5 rounded-2xl w-fit">
            <span className="w-2 h-2 rounded-full bg-[#39ff88] animate-bounce" />
            <span className="w-2 h-2 rounded-full bg-[#39ff88] animate-bounce [animation-delay:0.2s]" />
            <span className="w-2 h-2 rounded-full bg-[#39ff88] animate-bounce [animation-delay:0.4s]" />
            <span className="text-xs text-[#bacbb9] ml-2 font-mono">Analyzing training telemetry...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts Quick Row */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-2 shrink-0">
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handlePromptClick(prompt)}
            className="px-3 py-1.5 rounded-full glass-panel text-xs text-[#bacbb9] hover:text-[#39ff88] hover:border-[#39ff88]/30 transition-all whitespace-nowrap shrink-0"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Message Input Box */}
      <form onSubmit={handleSend} className="shrink-0 pt-2">
        <div className="glass-panel-elevated rounded-2xl p-2 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask your coach anything about workouts, recovery, or macros..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-sm text-[#dbe5d8] placeholder:text-white/30 px-3"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isCoachTyping}
            className="w-10 h-10 rounded-xl bg-[#39ff88] text-[#003918] flex items-center justify-center hover:bg-[#63ff95] active:scale-95 transition-all disabled:opacity-40 shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">send</span>
          </button>
        </div>
      </form>
    </div>
  );
};
