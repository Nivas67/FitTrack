import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const LiveWorkoutView: React.FC = () => {
  const {
    activeWorkout,
    updateLiveSet,
    addSetToExercise,
    activeExerciseIndex,
    setActiveExerciseIndex,
    activeSetNumber,
    setActiveSetNumber,
    workoutElapsedTimeSec,
    startRestTimer,
    finishLiveWorkout,
    setCurrentScreen
  } = useApp();

  const [swapExerciseModalOpen, setSwapExerciseModalOpen] = useState(false);

  if (!activeWorkout || activeWorkout.exercises.length === 0) {
    return (
      <div className="pt-24 px-4 text-center">
        <p className="text-sm text-[#bacbb9]">No workout in progress.</p>
        <button
          onClick={() => setCurrentScreen('train')}
          className="mt-4 px-6 py-2 bg-[#39ff88] text-[#003918] rounded-xl font-bold text-sm"
        >
          Return to Planner
        </button>
      </div>
    );
  }

  const currentExercise = activeWorkout.exercises[activeExerciseIndex] || activeWorkout.exercises[0];

  const formatTimer = (totalSec: number) => {
    const m = Math.floor(totalSec / 60).toString().padStart(2, '0');
    const s = (totalSec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleAdjustWeight = (setNum: number, delta: number) => {
    const curSet = currentExercise.sets.find((s) => s.setNumber === setNum);
    if (!curSet) return;
    const newWeight = Math.max(0, +(curSet.weight + delta).toFixed(1));
    updateLiveSet(currentExercise.id, setNum, newWeight, curSet.reps, curSet.completed);
  };

  const handleAdjustReps = (setNum: number, delta: number) => {
    const curSet = currentExercise.sets.find((s) => s.setNumber === setNum);
    if (!curSet) return;
    const newReps = Math.max(1, curSet.reps + delta);
    updateLiveSet(currentExercise.id, setNum, curSet.weight, newReps, curSet.completed);
  };

  const handleCompleteCurrentSet = () => {
    const curSet = currentExercise.sets.find((s) => s.setNumber === activeSetNumber);
    if (curSet) {
      updateLiveSet(currentExercise.id, activeSetNumber, curSet.weight, curSet.reps, true);
    }
    // Advance active set number or exercise
    if (activeSetNumber < currentExercise.sets.length) {
      setActiveSetNumber(activeSetNumber + 1);
    }
    // Launch Rest Timer (01:32)
    startRestTimer(92);
  };

  return (
    <div className="min-h-screen bg-[#0d150e] text-[#dbe5d8] flex flex-col justify-between pt-6 pb-28 px-4 sm:px-6 max-w-2xl mx-auto relative overflow-hidden">
      {/* Background ambient radial */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(57,255,136,0.06)_0%,_transparent_70%)] pointer-events-none" />

      {/* Header Canvas */}
      <header className="relative z-10 pt-4 pb-3 flex justify-between items-end border-b border-white/10">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#39ff88]">
            Live Workout
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#dbe5d8]">
            {activeWorkout.name.toUpperCase()}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-[#dbe5d8]">
              {formatTimer(workoutElapsedTimeSec)}
            </span>
          </div>

          <button
            onClick={finishLiveWorkout}
            className="px-3 py-1.5 rounded-lg glass-panel text-xs text-[#ffb4ab] hover:bg-[#93000a]/30 transition-all font-semibold uppercase tracking-wider"
          >
            End
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 overflow-y-auto py-4 space-y-6">
        {/* Exercise Header & Context */}
        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-xl sm:text-2xl font-bold text-[#dbe5d8]">
              {currentExercise.name}
            </h3>
            <button
              onClick={() => setSwapExerciseModalOpen(true)}
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#bacbb9] hover:text-white hover:border-[#39ff88]/40 transition-colors"
              title="Swap Exercise"
            >
              <span className="material-symbols-outlined text-[20px]">swap_horiz</span>
            </button>
          </div>

          {/* History / Target Context Pills */}
          <div className="flex flex-wrap gap-2">
            <div className="glass-panel rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-xs text-[#bacbb9]">
              <span className="material-symbols-outlined text-[16px] text-[#bacbb9]">history</span>
              <span>Prev: {currentExercise.prevWeight || 80}kg x {currentExercise.prevReps || 8}</span>
            </div>

            <div className="glass-panel rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-xs text-[#39ff88] border-[#39ff88]/30">
              <span className="material-symbols-outlined text-[16px]">track_changes</span>
              <span>Target: {currentExercise.targetWeight || 82.5}kg x 8 (RPE {currentExercise.rpeTarget || 8})</span>
            </div>
          </div>
        </section>

        {/* Sets Tracker Grid */}
        <section className="space-y-2">
          {/* Header Row */}
          <div className="grid grid-cols-[36px_1fr_1fr_48px] gap-3 px-3 py-1.5 border-b border-white/10 text-xs font-semibold text-[#bacbb9] text-center">
            <div>Set</div>
            <div>kg</div>
            <div>Reps</div>
            <div className="flex justify-center">
              <span className="material-symbols-outlined text-[16px]">check</span>
            </div>
          </div>

          {/* Sets List */}
          {currentExercise.sets.map((set) => {
            const isActive = set.setNumber === activeSetNumber && !set.completed;
            const isCompleted = set.completed;

            if (isActive) {
              return (
                <div
                  key={set.setNumber}
                  className="glass-panel-active rounded-2xl grid grid-cols-[36px_1fr_1fr_48px] gap-3 p-3.5 items-center relative overflow-hidden my-2 shadow-[0_0_20px_rgba(57,255,136,0.15)]"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#39ff88]" />
                  <div className="text-xl font-bold text-[#39ff88] text-center">
                    {set.setNumber}
                  </div>

                  {/* Weight Controls */}
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      onClick={() => handleAdjustWeight(set.setNumber, -2.5)}
                      className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-[#dbe5d8] active:scale-90 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[18px]">remove</span>
                    </button>
                    <div className="glass-input rounded-xl w-16 h-11 flex items-center justify-center">
                      <span className="text-base font-bold text-[#dbe5d8] tabular-nums">
                        {set.weight}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAdjustWeight(set.setNumber, 2.5)}
                      className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-[#dbe5d8] active:scale-90 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[18px]">add</span>
                    </button>
                  </div>

                  {/* Reps Controls */}
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      onClick={() => handleAdjustReps(set.setNumber, -1)}
                      className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-[#dbe5d8] active:scale-90 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[18px]">remove</span>
                    </button>
                    <div className="glass-input rounded-xl w-14 h-11 flex items-center justify-center">
                      <span className="text-base font-bold text-[#dbe5d8] tabular-nums">
                        {set.reps}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAdjustReps(set.setNumber, 1)}
                      className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-[#dbe5d8] active:scale-90 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[18px]">add</span>
                    </button>
                  </div>

                  {/* Status Indicator */}
                  <div className="flex justify-center">
                    <div className="w-8 h-8 rounded-full border-2 border-[#39ff88]/60 border-dashed animate-[spin_4s_linear_infinite]" />
                  </div>
                </div>
              );
            }

            return (
              <div
                key={set.setNumber}
                onClick={() => setActiveSetNumber(set.setNumber)}
                className={`glass-panel rounded-xl grid grid-cols-[36px_1fr_1fr_48px] gap-3 p-3.5 items-center transition-all cursor-pointer ${
                  isCompleted ? 'opacity-60' : 'opacity-85 hover:bg-white/10'
                }`}
              >
                <div className="text-base font-bold text-[#bacbb9] text-center">
                  {set.setNumber}
                </div>
                <div className={`text-base font-semibold text-center ${isCompleted ? 'line-through text-[#bacbb9]' : 'text-[#dbe5d8]'}`}>
                  {set.weight}
                </div>
                <div className={`text-base font-semibold text-center ${isCompleted ? 'line-through text-[#bacbb9]' : 'text-[#dbe5d8]'}`}>
                  {set.reps}
                </div>
                <div className="flex justify-center">
                  {isCompleted ? (
                    <div className="w-8 h-8 rounded-full bg-[#39ff88]/20 flex items-center justify-center text-[#39ff88]">
                      <span className="material-symbols-outlined text-[20px] icon-filled">
                        check_circle
                      </span>
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full border border-white/20" />
                  )}
                </div>
              </div>
            );
          })}

          {/* Add Set Button */}
          <button
            onClick={() => addSetToExercise(currentExercise.id)}
            className="w-full py-3 flex items-center justify-center gap-2 text-xs font-semibold text-[#bacbb9] hover:text-[#39ff88] transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>Add Set</span>
          </button>
        </section>
      </main>

      {/* Fixed Bottom Action Area */}
      <div className="fixed bottom-0 left-0 right-0 p-4 sm:p-6 bg-[#0d150e]/95 backdrop-blur-xl border-t border-white/10 z-40 max-w-2xl mx-auto">
        <button
          onClick={handleCompleteCurrentSet}
          className="w-full h-14 bg-[#39ff88] text-[#003918] font-bold text-base sm:text-lg rounded-2xl shadow-[0_0_25px_rgba(57,255,136,0.35)] hover:bg-[#63ff95] active:scale-98 transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[22px] icon-filled">done_all</span>
          <span>COMPLETE SET</span>
        </button>
      </div>

      {/* Swap Exercise Modal */}
      {swapExerciseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setSwapExerciseModalOpen(false)} />
          <div className="relative w-full max-w-md glass-panel-elevated rounded-3xl p-6 z-10">
            <h3 className="text-xl font-bold text-[#dbe5d8] mb-4">Select Exercise</h3>
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {activeWorkout.exercises.map((ex, idx) => (
                <button
                  key={ex.id}
                  onClick={() => {
                    setActiveExerciseIndex(idx);
                    setActiveSetNumber(1);
                    setSwapExerciseModalOpen(false);
                  }}
                  className={`w-full p-3 rounded-xl flex items-center justify-between text-left text-sm ${
                    idx === activeExerciseIndex
                      ? 'bg-[#39ff88]/20 border border-[#39ff88] text-[#39ff88]'
                      : 'glass-panel text-[#dbe5d8] hover:bg-white/10'
                  }`}
                >
                  <span className="font-semibold">{ex.name}</span>
                  <span className="text-xs text-[#bacbb9]">{ex.targetSets} Sets</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
