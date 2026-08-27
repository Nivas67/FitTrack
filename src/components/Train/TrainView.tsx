import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WorkoutSession } from '../../types';

export const TrainView: React.FC = () => {
  const {
    workouts,
    selectedWorkout,
    setSelectedWorkout,
    startLiveWorkout,
    setCurrentScreen
  } = useApp();

  const [activeExerciseModal, setActiveExerciseModal] = useState<string | null>(null);

  return (
    <div className="pt-20 pb-28 md:pb-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-6">
      {/* Header Section */}
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#dbe5d8]">
            This Week
          </h2>
          <p className="text-xs text-[#bacbb9] mt-0.5">Microcycle 3 • Progressive Overload</p>
        </div>
        <button
          onClick={() => setCurrentScreen('analytics_dashboard')}
          className="text-xs text-[#39ff88] hover:text-[#63ff95] font-semibold uppercase tracking-wider flex items-center gap-1 transition-colors"
        >
          <span>View Program</span>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        </button>
      </div>

      {/* Weekly Calendar Row (Horizontal Carousel) */}
      <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
        {workouts.map((w) => {
          const isSelected = selectedWorkout.id === w.id;
          const isCompleted = w.status === 'completed';
          const isRest = w.status === 'rest';

          return (
            <button
              key={w.id}
              onClick={() => setSelectedWorkout(w)}
              className={`shrink-0 w-20 h-24 rounded-2xl flex flex-col items-center justify-between py-2.5 px-1.5 transition-all duration-200 text-center relative overflow-hidden ${
                isSelected
                  ? 'bg-white/12 border-2 border-[#39ff88] shadow-[0_0_20px_rgba(57,255,136,0.2)] scale-102'
                  : 'glass-panel hover:bg-white/10 opacity-90'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#39ff88] to-transparent" />
              )}
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#bacbb9]">
                {w.dayOfWeek}
              </span>

              <div className="h-6 flex items-center justify-center">
                {isCompleted ? (
                  <span className="material-symbols-outlined text-[#39ff88] text-[22px] icon-filled">
                    check_circle
                  </span>
                ) : isRest ? (
                  <span className="material-symbols-outlined text-[#bacbb9]/50 text-[20px]">
                    hotel
                  </span>
                ) : (
                  <span className={`text-base font-bold ${isSelected ? 'text-[#39ff88]' : 'text-[#dbe5d8]'}`}>
                    {w.dayOfWeek === 'Thu' ? '24' : '25'}
                  </span>
                )}
              </div>

              <span
                className={`text-[10px] uppercase font-semibold tracking-wider ${
                  isSelected ? 'text-[#39ff88]' : 'text-[#bacbb9]/70'
                }`}
              >
                {w.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Workout Details */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#dbe5d8]">
              {selectedWorkout.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#bacbb9]">
              {selectedWorkout.subtitle}
            </p>
          </div>

          <button
            onClick={() => startLiveWorkout(selectedWorkout)}
            className="h-12 px-6 bg-[#39ff88] text-[#003918] font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-[#63ff95] active:scale-95 transition-all shadow-[0_0_20px_rgba(57,255,136,0.3)] shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">play_arrow</span>
            <span>START WORKOUT</span>
          </button>
        </div>

        {/* Stats Bento Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="glass-panel rounded-2xl p-4 relative overflow-hidden">
            <span className="material-symbols-outlined text-[#39ff88] text-[20px] mb-1">
              timer
            </span>
            <p className="text-[10px] uppercase font-bold tracking-widest text-[#bacbb9]">
              Duration
            </p>
            <p className="text-lg font-bold text-[#dbe5d8] mt-0.5">
              {selectedWorkout.durationMinutes}{' '}
              <span className="text-xs text-[#bacbb9] font-normal">min</span>
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-4 relative overflow-hidden">
            <span className="material-symbols-outlined text-[#39ff88] text-[20px] mb-1">
              fitness_center
            </span>
            <p className="text-[10px] uppercase font-bold tracking-widest text-[#bacbb9]">
              Est. Volume
            </p>
            <p className="text-lg font-bold text-[#dbe5d8] mt-0.5">
              {(selectedWorkout.estimatedVolumeLbs / 1000).toFixed(1)}k{' '}
              <span className="text-xs text-[#bacbb9] font-normal">lbs</span>
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-4 relative overflow-hidden">
            <span className="material-symbols-outlined text-[#00e3fd] text-[20px] mb-1">
              repeat
            </span>
            <p className="text-[10px] uppercase font-bold tracking-widest text-[#bacbb9]">
              Total Sets
            </p>
            <p className="text-lg font-bold text-[#dbe5d8] mt-0.5">
              {selectedWorkout.totalSets || 16}
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-4 relative overflow-hidden">
            <span className="material-symbols-outlined text-[#ffdc84] text-[20px] mb-1">
              local_fire_department
            </span>
            <p className="text-[10px] uppercase font-bold tracking-widest text-[#bacbb9]">
              Intensity
            </p>
            <p className="text-lg font-bold text-[#dbe5d8] mt-0.5">
              {selectedWorkout.intensity}
            </p>
          </div>
        </div>

        {/* Exercises List */}
        <div className="space-y-3 pt-2">
          <h4 className="text-sm font-bold uppercase tracking-widest text-[#bacbb9]">
            Scheduled Exercises
          </h4>

          {selectedWorkout.exercises.length === 0 ? (
            <div className="glass-panel rounded-2xl p-8 text-center text-[#bacbb9]">
              <span className="material-symbols-outlined text-[36px] mb-2 text-[#39ff88]/60">
                spa
              </span>
              <p className="text-sm font-semibold text-[#dbe5d8]">Active Rest & Regeneration</p>
              <p className="text-xs mt-1">Light tissue rolling, hydration & parasympathetic breathing.</p>
            </div>
          ) : (
            selectedWorkout.exercises.map((ex) => (
              <div
                key={ex.id}
                onClick={() => setActiveExerciseModal(ex.id)}
                className="glass-panel rounded-2xl p-3 sm:p-4 flex items-center justify-between hover:bg-white/10 transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  {/* Thumbnail */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-[#151e16] border border-white/10 shrink-0">
                    <img
                      src={ex.thumbnailUrl}
                      alt={ex.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div>
                    <h5 className="text-sm sm:text-base font-semibold text-[#dbe5d8] group-hover:text-[#39ff88] transition-colors">
                      {ex.name}
                    </h5>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-[#bacbb9]">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">repeat</span>
                        {ex.targetSets} Sets
                      </span>
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      <span>{ex.targetReps}</span>
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      <span className="text-[#00e3fd] font-semibold">RPE {ex.rpeTarget}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-[#dbe5d8]">{ex.targetWeight} lbs</p>
                    <p className="text-[10px] text-[#39ff88]">Target Load</p>
                  </div>
                  <span className="material-symbols-outlined text-[#bacbb9]/60 group-hover:text-[#39ff88] transition-colors">
                    chevron_right
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
