import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const WorkoutAnalysisView: React.FC = () => {
  const { setCurrentScreen } = useApp();
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  const zones = [
    { label: 'Zone 1 (Warmup)', time: '10m', height: '30%', isPeak: false },
    { label: 'Zone 2 (Fat Burn)', time: '25m', height: '55%', isPeak: false },
    { label: 'Zone 3 (Aerobic)', time: '45m', height: '88%', isPeak: true },
    { label: 'Zone 4 (Cardio)', time: '30m', height: '65%', isPeak: true },
    { label: 'Zone 5 (Peak)', time: '15m', height: '45%', isPeak: false },
    { label: 'Cooldown', time: '5m', height: '22%', isPeak: false }
  ];

  return (
    <div className="pt-20 pb-28 md:pb-12 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
      {/* Header Section */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <button
            onClick={() => setCurrentScreen('train')}
            className="flex items-center gap-1 text-xs text-[#bacbb9] hover:text-[#39ff88] transition-colors mb-2"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            <span>Back to Workouts</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#dbe5d8]">
            Workout Analysis
          </h1>
          <p className="text-xs sm:text-sm text-[#bacbb9] mt-0.5">
            Push Day Overview • Oct 14, 2023
          </p>
        </div>

        <div className="glass-panel rounded-2xl px-4 py-2 flex items-center gap-2 border-[#39ff88]/30 self-start sm:self-auto">
          <span className="material-symbols-outlined text-[#39ff88] text-[20px]">
            trending_up
          </span>
          <span className="text-xs font-bold text-[#39ff88] uppercase tracking-wider">
            Volume +8.4%
          </span>
        </div>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Heart Rate Zones Bar Chart */}
        <div className="col-span-1 md:col-span-8 glass-panel rounded-3xl p-5 sm:p-6 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#dbe5d8]">
                Heart Rate Zones
              </h2>
              <p className="text-xs text-[#bacbb9]">Time spent in target physiological zones</p>
            </div>

            <div className="flex items-center gap-4 text-xs font-medium text-[#bacbb9]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#39ff88]" />
                <span>Peak</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00e3fd]" />
                <span>Cardio</span>
              </div>
            </div>
          </div>

          {/* Interactive CSS Bar Chart */}
          <div className="relative h-64 w-full mt-auto bg-black/30 rounded-2xl overflow-hidden border border-white/5 p-4 flex flex-col justify-end">
            <div className="absolute inset-0 bg-gradient-to-t from-[#39ff88]/10 to-transparent pointer-events-none" />

            <div className="relative z-10 w-full h-full flex items-end justify-between gap-3 sm:gap-4 px-2">
              {zones.map((z, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredZone(`${z.label}: ${z.time}`)}
                  onMouseLeave={() => setHoveredZone(null)}
                  className="w-full flex flex-col items-center group cursor-pointer relative"
                  style={{ height: z.height }}
                >
                  {/* Tooltip */}
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-[#151e16] text-[#39ff88] text-[11px] font-bold px-2 py-0.5 rounded-md border border-white/15 transition-opacity whitespace-nowrap shadow-lg">
                    {z.time}
                  </div>

                  <div
                    className={`w-full h-full rounded-t-lg transition-all duration-300 ${
                      z.isPeak
                        ? 'bg-[#39ff88] shadow-[0_0_15px_rgba(57,255,136,0.4)] group-hover:bg-[#63ff95]'
                        : 'bg-[#00e3fd]/60 group-hover:bg-[#00e3fd]'
                    }`}
                  />
                  <span className="text-[10px] text-[#bacbb9]/70 mt-2 font-mono hidden sm:inline-block">
                    Z{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {hoveredZone && (
            <p className="text-xs text-[#39ff88] font-mono mt-3 text-center animate-fade-in">
              {hoveredZone}
            </p>
          )}
        </div>

        {/* Total Volume Stat Card */}
        <div className="col-span-1 md:col-span-4 glass-panel rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#dbe5d8]">Total Volume</h3>
            <p className="text-xs text-[#bacbb9]">Load lifted this session</p>
          </div>

          <div className="flex flex-col items-center justify-center my-8">
            <span className="font-mono text-5xl sm:text-6xl font-extrabold text-[#39ff88] drop-shadow-[0_0_20px_rgba(57,255,136,0.4)]">
              12.4k
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-[#bacbb9] mt-2">
              LBS
            </span>
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-between items-center text-xs">
            <span className="text-[#bacbb9]">vs Previous Session</span>
            <span className="font-bold text-[#39ff88] bg-[#39ff88]/15 px-2.5 py-1 rounded-lg border border-[#39ff88]/20">
              +8.4%
            </span>
          </div>
        </div>

        {/* Exercise Breakdown List */}
        <div className="col-span-1 md:col-span-8 glass-panel rounded-3xl p-5 sm:p-6">
          <h2 className="text-lg sm:text-xl font-bold text-[#dbe5d8] mb-4">
            Exercise Breakdown
          </h2>

          <div className="space-y-3">
            {/* Ex 1 */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#151e16] flex items-center justify-center border border-white/10 text-[#dbe5d8]">
                  <span className="material-symbols-outlined">fitness_center</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#dbe5d8]">Barbell Bench Press</h4>
                  <p className="text-xs text-[#bacbb9]">4 sets • 8-10 reps</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-base font-bold text-[#dbe5d8]">225 lbs</p>
                <p className="text-xs text-[#39ff88] font-medium flex items-center justify-end gap-0.5">
                  <span className="material-symbols-outlined text-[14px]">arrow_upward</span> 5 lbs
                </p>
              </div>
            </div>

            {/* Ex 2 */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#151e16] flex items-center justify-center border border-white/10 text-[#dbe5d8]">
                  <span className="material-symbols-outlined">fitness_center</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#dbe5d8]">Incline Dumbbell Press</h4>
                  <p className="text-xs text-[#bacbb9]">3 sets • 10-12 reps</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-base font-bold text-[#dbe5d8]">85 lbs</p>
                <p className="text-xs text-[#bacbb9] font-medium flex items-center justify-end gap-0.5">
                  <span className="material-symbols-outlined text-[14px]">horizontal_rule</span> Maintained
                </p>
              </div>
            </div>

            {/* Ex 3 */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#151e16] flex items-center justify-center border border-white/10 text-[#dbe5d8]">
                  <span className="material-symbols-outlined">fitness_center</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#dbe5d8]">Overhead Tricep Extension</h4>
                  <p className="text-xs text-[#bacbb9]">3 sets • 12-15 reps</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-base font-bold text-[#dbe5d8]">60 lbs</p>
                <p className="text-xs text-[#39ff88] font-medium flex items-center justify-end gap-0.5">
                  <span className="material-symbols-outlined text-[14px]">arrow_upward</span> 2 reps
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Muscle Engagement Heatmap Card */}
        <div className="col-span-1 md:col-span-4 glass-panel rounded-3xl p-5 sm:p-6 flex flex-col">
          <h2 className="text-lg sm:text-xl font-bold text-[#dbe5d8] mb-4">
            Muscle Engagement
          </h2>

          <div className="flex-1 relative flex items-center justify-center rounded-2xl bg-black/40 border border-white/5 overflow-hidden min-h-[260px]">
            {/* Holographic Torso Vector Graphic */}
            <div
              className="w-full h-full min-h-[220px] bg-contain bg-center bg-no-repeat opacity-85 mix-blend-screen"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCsytDVd2l_jlf15Zhpk9nIxvlFsVB2X4-L73wZ2INRuz5_ZA26BxmrKzFgB7PCF_d2_Eikz_njZuCDUqVNFFaIoytM92IhDfsxDp8fNJrajByd8A0nuFm1ebYX5DO_AJU8nCT266oaaAcpp5h9FrH1syOpnxSlmsgOOQGUXRYH1i3RqF8qYci_aXt_r4l2XBSujpXzMdcuslzYH_yd85l7mys8ZDyExszd3_vkHAkIfhhraDrOve6N')`
              }}
            />

            {/* Engagement Percentages overlay */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              <span className="glass-panel px-2.5 py-1 rounded-lg text-xs font-bold text-[#39ff88] border-[#39ff88]/40 shadow-[0_0_10px_rgba(57,255,136,0.2)]">
                Chest 45%
              </span>
              <span className="glass-panel px-2.5 py-1 rounded-lg text-xs font-bold text-[#39ff88]/80">
                Shoulders 35%
              </span>
              <span className="glass-panel px-2.5 py-1 rounded-lg text-xs font-bold text-[#39ff88]/60">
                Triceps 20%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
