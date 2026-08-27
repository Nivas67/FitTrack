import React from 'react';
import { useApp } from '../../context/AppContext';

export const RecoveryView: React.FC = () => {
  const { recovery, setCurrentScreen } = useApp();

  return (
    <div className="pt-20 pb-28 md:pb-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#dbe5d8]">
            Readiness & Recovery
          </h1>
          <p className="text-xs sm:text-sm text-[#bacbb9] mt-0.5">
            Biometric autonomic nervous system telemetry
          </p>
        </div>

        <button
          onClick={() => setCurrentScreen('coach')}
          className="h-11 px-5 glass-panel rounded-xl text-xs font-bold text-[#39ff88] hover:border-[#39ff88]/50 transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">psychology</span>
          <span>Ask AI Coach</span>
        </button>
      </div>

      {/* Hero Recovery Score Card */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        {/* Background glow circle */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-[#39ff88]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          {/* Recovery Score Radial */}
          <div className="col-span-1 md:col-span-4 flex flex-col items-center justify-center">
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  className="text-white/10"
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="42"
                  stroke="currentColor"
                  strokeWidth="7"
                />
                <circle
                  className="text-[#39ff88] drop-shadow-[0_0_15px_rgba(57,255,136,0.6)] transition-all duration-1000"
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="42"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="7"
                  strokeDasharray="264"
                  strokeDashoffset={264 - (recovery.recoveryScore / 100) * 264}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-5xl sm:text-6xl font-extrabold text-[#39ff88]">
                  {recovery.recoveryScore}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#bacbb9] mt-1">
                  % Readiness
                </span>
              </div>
            </div>
          </div>

          {/* AI Condition Summary */}
          <div className="col-span-1 md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 glass-panel px-3.5 py-1.5 rounded-full border-[#39ff88]/40">
              <span className="w-2 h-2 rounded-full bg-[#39ff88] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#39ff88]">
                {recovery.statusText}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#dbe5d8]">
              Optimal for High Intensity Lifting
            </h2>

            <p className="text-sm text-[#bacbb9] leading-relaxed">
              Your autonomic nervous system is functioning at peak capacity. Heart Rate Variability
              (82ms) is 12% above your 30-day baseline, indicating deep parasympathetic recovery and
              minimal systemic inflammation.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <span className="glass-panel px-3 py-1 rounded-xl text-xs text-[#dbe5d8] border-white/10">
                CNS Fatigue: <strong className="text-[#39ff88]">Low (14%)</strong>
              </span>
              <span className="glass-panel px-3 py-1 rounded-xl text-xs text-[#dbe5d8] border-white/10">
                Recovery Trend: <strong className="text-[#00e3fd]">Peak (Day 3)</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Biometric Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Sleep */}
        <div className="glass-panel rounded-2xl p-5 relative overflow-hidden">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#bacbb9]">
              Sleep Quality
            </span>
            <span className="material-symbols-outlined text-[#00e3fd] text-[20px]">
              bedtime
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold text-[#dbe5d8]">
              {recovery.sleepScore}
            </span>
            <span className="text-xs text-[#bacbb9]">/100</span>
          </div>
          <p className="text-xs text-[#00e3fd] font-medium mt-1">
            {recovery.sleepDuration} • 2h 10m Deep
          </p>
        </div>

        {/* HRV */}
        <div className="glass-panel rounded-2xl p-5 relative overflow-hidden">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#bacbb9]">
              HRV Status
            </span>
            <span className="material-symbols-outlined text-[#39ff88] text-[20px]">
              vital_signs
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold text-[#dbe5d8]">
              {recovery.hrvMs}
            </span>
            <span className="text-xs text-[#bacbb9]">ms</span>
          </div>
          <p className="text-xs text-[#39ff88] font-medium mt-1">
            +12% vs 30d Baseline
          </p>
        </div>

        {/* Resting Heart Rate */}
        <div className="glass-panel rounded-2xl p-5 relative overflow-hidden">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#bacbb9]">
              Resting HR
            </span>
            <span className="material-symbols-outlined text-[#ffdc84] text-[20px]">
              favorite
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold text-[#dbe5d8]">
              {recovery.restingHrBpm}
            </span>
            <span className="text-xs text-[#bacbb9]">bpm</span>
          </div>
          <p className="text-xs text-[#ffdc84] font-medium mt-1">
            Optimal Bradychardia
          </p>
        </div>

        {/* Training Load */}
        <div className="glass-panel rounded-2xl p-5 relative overflow-hidden">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#bacbb9]">
              Workload Ratio
            </span>
            <span className="material-symbols-outlined text-[#39ff88] text-[20px]">
              speed
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-extrabold text-[#dbe5d8]">
              {recovery.trainingLoad}
            </span>
            <span className="text-xs text-[#bacbb9]">opt</span>
          </div>
          <p className="text-xs text-[#39ff88] font-medium mt-1">
            Acute:Chronic 1.15
          </p>
        </div>
      </div>
    </div>
  );
};
