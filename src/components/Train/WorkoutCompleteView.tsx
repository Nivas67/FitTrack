import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';

export const WorkoutCompleteView: React.FC = () => {
  const { setCurrentScreen, activeWorkout } = useApp();

  useEffect(() => {
    // Launch celebratory confetti
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#39ff88', '#00e3fd', '#ffdc84']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#39ff88', '#00e3fd', '#ffdc84']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <div className="min-h-screen bg-[#0d150e] text-[#dbe5d8] flex flex-col justify-between pt-12 pb-8 px-4 sm:px-8 max-w-xl mx-auto relative overflow-hidden">
      {/* Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,_rgba(57,255,136,0.15)_0%,_rgba(13,21,14,1)_60%)] pointer-events-none" />

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center">
        {/* Animated Success Check Icon */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#39ff88]/15 border-2 border-[#39ff88] flex items-center justify-center mb-6 shadow-[0_0_35px_rgba(57,255,136,0.5)] animate-[scaleUp_0.8s_ease-out]">
          <span className="material-symbols-outlined text-[#39ff88] text-[48px] sm:text-[54px] icon-filled">
            check_circle
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#39ff88] tracking-tight mb-1">
          Workout Complete
        </h1>
        <p className="text-sm sm:text-base text-[#bacbb9] mb-8 font-medium">
          {activeWorkout?.name || 'Hypertrophy Block A'} • {activeWorkout?.subtitle || 'Pull Day'}
        </p>

        {/* Primary Metrics Grid (3 columns) */}
        <div className="w-full grid grid-cols-3 gap-3 mb-8">
          <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#bacbb9] mb-1">
              Duration
            </span>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-[#dbe5d8]">
              52<span className="text-sm sm:text-base text-[#bacbb9]">:18</span>
            </span>
          </div>

          <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#bacbb9] mb-1">
              Kcal
            </span>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-[#dbe5d8]">
              486
            </span>
          </div>

          <div className="glass-panel rounded-2xl p-4 flex flex-col items-center justify-center">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#bacbb9] mb-1">
              Volume
            </span>
            <span className="font-mono text-2xl sm:text-3xl font-bold text-[#dbe5d8]">
              7.8<span className="text-sm text-[#bacbb9]">k</span>
            </span>
            <span className="text-[9px] uppercase tracking-wider text-[#bacbb9] mt-0.5">
              kg Total
            </span>
          </div>
        </div>

        {/* Personal Records Cards (Gold Accent) */}
        <div className="w-full mb-8 text-left">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#bacbb9] mb-3 pl-1">
            Personal Records
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* PR 1 */}
            <div className="glass-panel-elevated rounded-2xl p-4 flex items-center gap-3.5 relative overflow-hidden">
              <div className="w-11 h-11 rounded-xl bg-[#ffdc84]/15 border border-[#ffdc84]/30 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[#ffdc84] text-[24px] icon-filled">
                  emoji_events
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-[#dbe5d8]">Deadlift</p>
                <p className="text-xs text-[#ffdc84] font-semibold mt-0.5">
                  New 1RM: 185 kg
                </p>
              </div>
            </div>

            {/* PR 2 */}
            <div className="glass-panel-elevated rounded-2xl p-4 flex items-center gap-3.5 relative overflow-hidden">
              <div className="w-11 h-11 rounded-xl bg-[#ffdc84]/15 border border-[#ffdc84]/30 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[#ffdc84] text-[24px] icon-filled">
                  trending_up
                </span>
              </div>
              <div>
                <p className="text-sm font-bold text-[#dbe5d8]">Total Volume</p>
                <p className="text-xs text-[#ffdc84] font-semibold mt-0.5">
                  Top 5% this month
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Action Buttons */}
      <div className="relative z-10 w-full space-y-3">
        <button
          onClick={() => setCurrentScreen('train')}
          className="w-full h-14 bg-[#39ff88] text-[#003918] font-bold text-base rounded-full hover:bg-[#63ff95] active:scale-98 transition-all shadow-[0_0_20px_rgba(57,255,136,0.3)]"
        >
          Done
        </button>

        <button
          onClick={() => setCurrentScreen('workout_analysis')}
          className="w-full h-14 glass-panel text-[#dbe5d8] font-semibold text-base rounded-full hover:bg-white/10 active:scale-98 transition-all"
        >
          View Analysis
        </button>
      </div>
    </div>
  );
};
