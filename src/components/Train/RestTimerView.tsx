import React from 'react';
import { useApp } from '../../context/AppContext';

export const RestTimerView: React.FC = () => {
  const {
    restTimeRemainingSec,
    isRestTimerRunning,
    pauseRestTimer,
    resumeRestTimer,
    skipRestTimer,
    addRestTime,
    activeWorkout,
    activeExerciseIndex,
    activeSetNumber,
    setCurrentScreen
  } = useApp();

  const currentExercise =
    activeWorkout?.exercises[activeExerciseIndex] || {
      name: 'Barbell Bench Press',
      targetWeight: 225,
      targetReps: '8-10',
      targetSets: 4
    };

  const totalDuration = 92; // baseline 92 seconds
  const strokeDashoffset = Math.max(0, 289 - (restTimeRemainingSec / totalDuration) * 289);

  const formatRestTimer = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="min-h-screen bg-[#0d150e] text-[#dbe5d8] flex flex-col justify-between pt-6 pb-12 px-4 sm:px-6 max-w-lg mx-auto relative overflow-hidden select-none">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_rgba(57,255,136,0.08)_0%,_transparent_75%)] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center h-14">
        <button
          onClick={skipRestTimer}
          className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#bacbb9] hover:text-white"
        >
          <span className="material-symbols-outlined text-[24px]">keyboard_arrow_down</span>
        </button>

        <span className="text-[11px] font-bold uppercase tracking-widest text-[#bacbb9]">
          Workout in Progress
        </span>

        <div className="w-10" />
      </header>

      {/* Main Rest Timer Display */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center my-4">
        {/* Context Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#dbe5d8] mb-2">
            Recover
          </h1>
          <div className="inline-flex items-center gap-2 glass-panel px-4 py-1.5 rounded-full border-[#39ff88]/30">
            <span className="material-symbols-outlined text-[#39ff88] text-sm">fitness_center</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#dbe5d8]">
              Next: {currentExercise.name}
            </span>
          </div>
        </div>

        {/* Circular Breathing Ring */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center mb-8">
          {/* Background Track */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 100 100">
            <circle
              className="text-white/10"
              cx="50"
              cy="50"
              fill="transparent"
              r="46"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>

          {/* Active Animated Progress Arc */}
          <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none drop-shadow-[0_0_16px_rgba(57,255,136,0.6)]" viewBox="0 0 100 100">
            <circle
              className="text-[#39ff88] transition-all duration-1000"
              cx="50"
              cy="50"
              fill="transparent"
              r="46"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="4"
              strokeDasharray="289"
              strokeDashoffset={strokeDashoffset}
            />
          </svg>

          {/* Center Timer Display */}
          <div className="z-10 flex flex-col items-center justify-center rounded-full w-52 h-52 sm:w-56 sm:h-56 glass-panel bg-[#151e16]/60 border border-white/15">
            <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tight text-[#39ff88] tabular-nums drop-shadow-[0_0_12px_rgba(57,255,136,0.4)]">
              {formatRestTimer(restTimeRemainingSec)}
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#bacbb9] mt-1">
              Remaining
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 w-full mb-8">
          {/* +30s Button */}
          <button
            onClick={() => addRestTime(30)}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full glass-panel flex items-center justify-center text-[#dbe5d8] hover:text-[#39ff88] active:scale-95 transition-all text-xs font-bold"
            title="Add 30 seconds"
          >
            +30s
          </button>

          {/* Pause / Resume Button */}
          <button
            onClick={isRestTimerRunning ? pauseRestTimer : resumeRestTimer}
            className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#39ff88] text-[#003918] flex items-center justify-center shadow-[0_0_30px_rgba(57,255,136,0.4)] hover:scale-105 active:scale-95 transition-all"
            title={isRestTimerRunning ? 'Pause Timer' : 'Resume Timer'}
          >
            <span className="material-symbols-outlined text-[36px] icon-filled">
              {isRestTimerRunning ? 'pause' : 'play_arrow'}
            </span>
          </button>

          {/* Skip Button */}
          <button
            onClick={skipRestTimer}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full glass-panel flex items-center justify-center text-[#dbe5d8] hover:text-[#39ff88] active:scale-95 transition-all"
            title="Skip Rest"
          >
            <span className="material-symbols-outlined text-[24px]">skip_next</span>
          </button>
        </div>

        {/* Next Set Target Data Bento Card */}
        <div className="w-full glass-panel rounded-2xl p-4 sm:p-5">
          <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-3 text-xs">
            <span className="font-bold uppercase tracking-widest text-[#bacbb9]">Target Data</span>
            <span className="text-[#00e3fd] font-semibold">
              Set {activeSetNumber} of {currentExercise.targetSets || 4}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-black/30 rounded-xl p-3 text-center border border-white/5">
              <span className="text-[11px] uppercase font-bold tracking-widest text-[#bacbb9]">
                Weight
              </span>
              <div className="flex items-baseline justify-center gap-1 mt-0.5">
                <span className="text-2xl font-bold text-[#dbe5d8]">
                  {currentExercise.targetWeight || 225}
                </span>
                <span className="text-xs text-[#bacbb9]">lbs</span>
              </div>
            </div>

            <div className="bg-black/30 rounded-xl p-3 text-center border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#39ff88]" />
              <span className="text-[11px] uppercase font-bold tracking-widest text-[#bacbb9]">
                Reps
              </span>
              <div className="mt-0.5">
                <span className="text-2xl font-bold text-[#39ff88]">
                  {currentExercise.targetReps || '8-10'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
