import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';

export const SplashScreen: React.FC = () => {
  const { setCurrentScreen } = useApp();
  const [faded, setFaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFaded(true);
      setTimeout(() => {
        setCurrentScreen('train');
      }, 700);
    }, 3200);

    return () => clearTimeout(timer);
  }, [setCurrentScreen]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d150e] text-[#dbe5d8] transition-opacity duration-700 select-none overflow-hidden ${
        faded ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background radial ambient glow */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-[#39ff88]/10 blur-[120px] pointer-events-none" />

      {/* Center Logo with Progress Ring */}
      <div className="relative w-36 h-36 flex items-center justify-center animate-[scaleUp_1s_ease-out_forwards]">
        {/* SVG Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-[0_0_15px_rgba(57,255,136,0.5)]" viewBox="0 0 100 100">
          <circle
            className="text-[#2e372e]/40"
            cx="50"
            cy="50"
            fill="transparent"
            r="45"
            stroke="currentColor"
            strokeWidth="3.5"
          />
          <circle
            className="text-[#39ff88]"
            cx="50"
            cy="50"
            fill="transparent"
            r="45"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="4"
            strokeDasharray="283"
            strokeDashoffset="0"
            style={{
              animation: 'dashAnimation 2.2s ease-in-out forwards'
            }}
          />
        </svg>

        {/* Center Dumbbell Icon */}
        <div className="relative z-10 w-16 h-16 rounded-full bg-[#39ff88]/10 flex items-center justify-center border border-[#39ff88]/30 shadow-[0_0_20px_rgba(57,255,136,0.3)]">
          <span className="material-symbols-outlined text-[#39ff88] text-[36px] icon-filled">
            fitness_center
          </span>
        </div>
      </div>

      {/* Brand Headline */}
      <h1 className="mt-8 font-bold text-4xl sm:text-5xl tracking-tighter text-[#39ff88] drop-shadow-[0_0_20px_rgba(57,255,136,0.4)] animate-[fadeIn_1.2s_ease-out_forwards]">
        FITTRACK
      </h1>
      <p className="mt-2 text-base sm:text-lg text-[#bacbb9]/80 font-medium tracking-wide animate-[fadeIn_1.5s_ease-out_forwards]">
        Liquid Performance
      </p>

      {/* Skip button */}
      <button
        onClick={() => setCurrentScreen('train')}
        className="mt-12 px-6 py-2 rounded-full glass-panel text-xs text-[#bacbb9] hover:text-[#39ff88] hover:border-[#39ff88]/40 transition-all uppercase tracking-widest active:scale-95"
      >
        Enter Athletic OS →
      </button>

      <style>{`
        @keyframes dashAnimation {
          0% { stroke-dashoffset: 283; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes scaleUp {
          0% { transform: scale(0.85); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
