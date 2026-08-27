import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const WeightProgressView: React.FC = () => {
  const { weights, addWeightLog, user } = useApp();
  const [timeRange, setTimeRange] = useState<'7D' | '1M' | '3M' | '6M' | '1Y'>('1M');
  const [logWeightModalOpen, setLogWeightModalOpen] = useState(false);
  const [inputWeight, setInputWeight] = useState(user.currentWeightLbs || 184.2);
  const [inputNote, setInputNote] = useState('');
  const [hoveredPoint, setHoveredPoint] = useState<{ weight: number; date: string } | null>(null);

  const currentWeight = weights[weights.length - 1]?.weight || 184.2;
  const initialWeight = weights[0]?.weight || 190.0;
  const totalChange = +(currentWeight - initialWeight).toFixed(1);

  const handleSaveWeight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputWeight || isNaN(inputWeight)) return;
    addWeightLog(Number(inputWeight), inputNote || undefined);
    setInputNote('');
    setLogWeightModalOpen(false);
  };

  // Generate SVG Path coordinates for weight graph
  const minWeight = Math.min(...weights.map((w) => w.weight)) - 2;
  const maxWeight = Math.max(...weights.map((w) => w.weight)) + 2;
  const range = maxWeight - minWeight || 1;

  const points = weights.map((w, index) => {
    const x = (index / Math.max(1, weights.length - 1)) * 500;
    const y = 180 - ((w.weight - minWeight) / range) * 140;
    return { x, y, weight: w.weight, date: w.displayDate };
  });

  const svgPath = points.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x},${pt.y}`;
    const prev = points[idx - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx},${prev.y} ${cx},${pt.y} ${pt.x},${pt.y}`;
  }, '');

  const areaPath = `${svgPath} L 500,200 L 0,200 Z`;

  return (
    <div className="pt-20 pb-28 md:pb-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#dbe5d8]">
            Weight Progress
          </h1>
          <p className="text-xs sm:text-sm text-[#bacbb9] mt-0.5">
            Consistent body composition tracking
          </p>
        </div>

        <button
          onClick={() => setLogWeightModalOpen(true)}
          className="h-11 px-5 bg-[#39ff88] text-[#003918] font-bold text-xs rounded-xl flex items-center gap-2 hover:bg-[#63ff95] active:scale-95 transition-all shadow-[0_0_20px_rgba(57,255,136,0.3)] self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>LOG WEIGHT</span>
        </button>
      </div>

      {/* Current Weight Hero Card */}
      <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#bacbb9]">
              Current Weight
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-mono text-4xl sm:text-5xl font-extrabold text-[#dbe5d8]">
                {currentWeight}
              </span>
              <span className="text-sm font-semibold text-[#bacbb9]">LBS</span>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#39ff88]/15 px-3.5 py-1.5 rounded-full border border-[#39ff88]/30 self-start sm:self-auto">
            <span className="material-symbols-outlined text-[#39ff88] text-[20px]">
              trending_down
            </span>
            <span className="text-xs font-bold text-[#39ff88]">
              {totalChange} lbs total change
            </span>
          </div>
        </div>

        {/* Time Range Filter Pills */}
        <div className="flex gap-2 mt-6 overflow-x-auto no-scrollbar pb-1">
          {(['7D', '1M', '3M', '6M', '1Y'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                timeRange === range
                  ? 'bg-white/15 text-[#39ff88] border border-[#39ff88]/40 shadow-[0_0_10px_rgba(57,255,136,0.2)]'
                  : 'glass-panel text-[#bacbb9] hover:bg-white/10'
              }`}
            >
              {range}
            </button>
          ))}
        </div>

        {/* SVG Curve Graph */}
        <div className="relative h-56 w-full mt-6 bg-black/30 rounded-2xl p-4 overflow-hidden border border-white/5">
          {/* Subtle Grid Lines */}
          <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
            <div className="border-b border-dashed border-white/20 w-full" />
            <div className="border-b border-dashed border-white/20 w-full" />
            <div className="border-b border-dashed border-white/20 w-full" />
          </div>

          {/* SVG Smooth Curve */}
          <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
            <defs>
              <linearGradient id="weightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#39ff88" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#39ff88" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Gradient Area */}
            <path d={areaPath} fill="url(#weightGrad)" />

            {/* Stroke line */}
            <path
              d={svgPath}
              fill="none"
              stroke="#39ff88"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="drop-shadow-[0_0_10px_rgba(57,255,136,0.6)]"
            />

            {/* Data Points */}
            {points.map((pt, idx) => (
              <circle
                key={idx}
                cx={pt.x}
                cy={pt.y}
                r="4.5"
                fill="#0d150e"
                stroke="#39ff88"
                strokeWidth="2.5"
                className="cursor-pointer hover:r-6 transition-all"
                onMouseEnter={() => setHoveredPoint({ weight: pt.weight, date: pt.date })}
                onMouseLeave={() => setHoveredPoint(null)}
              />
            ))}
          </svg>

          {/* Hover Tooltip */}
          {hoveredPoint && (
            <div className="absolute top-4 right-4 glass-panel px-3 py-1.5 rounded-xl text-xs font-mono border-[#39ff88]/40 animate-fade-in">
              <span className="text-[#39ff88] font-bold">{hoveredPoint.weight} lbs</span>{' '}
              <span className="text-[#bacbb9]">({hoveredPoint.date})</span>
            </div>
          )}
        </div>

        {/* Target Goals Summary Bento Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div className="glass-panel rounded-2xl p-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#bacbb9]">
              Goal Target
            </span>
            <p className="text-lg font-bold text-[#dbe5d8] mt-1">
              {user.targetWeightLbs || 178.0}{' '}
              <span className="text-xs text-[#bacbb9] font-normal">lbs</span>
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#bacbb9]">
              Weekly Rate
            </span>
            <p className="text-lg font-bold text-[#39ff88] mt-1">-0.7 lbs / wk</p>
          </div>

          <div className="glass-panel rounded-2xl p-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#bacbb9]">
              Est. Completion
            </span>
            <p className="text-lg font-bold text-[#00e3fd] mt-1">Nov 28, 2026</p>
          </div>
        </div>
      </div>

      {/* Recent Weight Logs List */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[#bacbb9]">
          Log History
        </h2>

        <div className="space-y-2">
          {weights
            .slice()
            .reverse()
            .map((item) => (
              <div
                key={item.id}
                className="glass-panel rounded-2xl p-4 flex items-center justify-between hover:bg-white/10 transition-colors"
              >
                <div>
                  <h4 className="text-sm font-semibold text-[#dbe5d8]">{item.displayDate}</h4>
                  {item.note && <p className="text-xs text-[#bacbb9] mt-0.5">{item.note}</p>}
                </div>

                <div className="text-right">
                  <span className="text-base font-bold text-[#dbe5d8] font-mono">
                    {item.weight} <span className="text-xs text-[#bacbb9]">lbs</span>
                  </span>
                  {item.delta !== undefined && (
                    <p
                      className={`text-xs font-semibold ${
                        item.delta <= 0 ? 'text-[#39ff88]' : 'text-[#ffb4ab]'
                      }`}
                    >
                      {item.delta > 0 ? `+${item.delta}` : item.delta} lbs
                    </p>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Log Weight Modal */}
      {logWeightModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setLogWeightModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-[#151e16] border border-white/15 rounded-3xl p-6 z-10">
            <h3 className="text-xl font-bold text-[#dbe5d8] mb-4">Log Today's Weight</h3>

            <form onSubmit={handleSaveWeight} className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-2">
                  Body Weight (lbs)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={inputWeight}
                  onChange={(e) => setInputWeight(Number(e.target.value))}
                  className="w-full h-12 glass-input rounded-xl px-4 text-lg font-bold text-[#39ff88] outline-none"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-2">
                  Notes (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Fasted morning weight, post-workout"
                  value={inputNote}
                  onChange={(e) => setInputNote(e.target.value)}
                  className="w-full h-12 glass-input rounded-xl px-4 text-sm text-[#dbe5d8] outline-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setLogWeightModalOpen(false)}
                  className="w-1/2 h-12 glass-panel rounded-xl text-sm font-semibold text-[#bacbb9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 h-12 bg-[#39ff88] text-[#003918] rounded-xl text-sm font-bold shadow-[0_0_15px_rgba(57,255,136,0.3)]"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
