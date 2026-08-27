import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';

export const AnalyticsDashboardView: React.FC = () => {
  const { telemetry, logAuditAction, setCurrentScreen } = useApp();
  const [liveStream, setLiveStream] = useState<any[]>([]);
  const [selectedMetric, setSelectedMetric] = useState<'watts' | 'hr' | 'volume'>('watts');

  useEffect(() => {
    // Generate initial live telemetry curve
    const initial = Array.from({ length: 12 }, (_, i) => ({
      time: `${i * 5}s`,
      watts: 230 + Math.floor(Math.sin(i) * 35),
      hr: 135 + Math.floor(Math.cos(i) * 15),
      burn: (8.5 + Math.sin(i) * 1.5).toFixed(1)
    }));
    setLiveStream(initial);

    const interval = setInterval(() => {
      setLiveStream((prev) => {
        const nextTime = `${(prev.length + 1) * 5}s`;
        const nextItem = {
          time: nextTime,
          watts: 235 + Math.floor(Math.sin(Date.now() / 2000) * 35),
          hr: 138 + Math.floor(Math.cos(Date.now() / 3000) * 14),
          burn: (9.0 + Math.sin(Date.now() / 2500) * 1.2).toFixed(1)
        };
        return [...prev.slice(1), nextItem];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleExportData = (format: 'CSV' | 'JSON') => {
    const dataStr =
      format === 'JSON'
        ? JSON.stringify(liveStream, null, 2)
        : 'Time,Watts,HeartRate,KcalBurnRate\n' +
          liveStream.map((r) => `${r.time},${r.watts},${r.hr},${r.burn}`).join('\n');

    const blob = new Blob([dataStr], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fittrack_telemetry_export.${format.toLowerCase()}`;
    link.click();

    logAuditAction(
      'TELEMETRY_EXPORTED',
      'API',
      'info',
      `Exported live telemetry dataset in ${format} format.`
    );
  };

  return (
    <div className="pt-20 pb-28 md:pb-12 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#39ff88] animate-ping" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#39ff88]">
              Live Telemetry Ingress
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#dbe5d8]">
            Real-Time Analytics Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-[#bacbb9] mt-0.5">
            Streaming biomechanical and cardiovascular performance metrics
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 self-start sm:self-auto">
          <button
            onClick={() => handleExportData('CSV')}
            className="h-10 px-3.5 glass-panel rounded-xl text-xs font-semibold text-[#dbe5d8] hover:bg-white/10 flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>CSV Export</span>
          </button>
          <button
            onClick={() => handleExportData('JSON')}
            className="h-10 px-3.5 glass-panel rounded-xl text-xs font-semibold text-[#dbe5d8] hover:bg-white/10 flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">code</span>
            <span>JSON</span>
          </button>
          <button
            onClick={() => setCurrentScreen('api_portal')}
            className="h-10 px-4 bg-[#39ff88] text-[#003918] rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-[#63ff95] transition-all shadow-[0_0_15px_rgba(57,255,136,0.3)]"
          >
            <span className="material-symbols-outlined text-[16px]">api</span>
            <span>API Docs & Keys</span>
          </button>
        </div>
      </div>

      {/* Live Ingress Telemetry 4-Stat Ticker */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Heart Rate */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#bacbb9]">
              Heart Rate
            </span>
            <span className="material-symbols-outlined text-[#39ff88] text-[20px] animate-pulse">
              favorite
            </span>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#39ff88] tabular-nums">
              {telemetry.heartRate}
            </span>
            <span className="text-xs text-[#bacbb9]">BPM</span>
          </div>
          <p className="text-[11px] text-[#39ff88] mt-1 font-medium">Zone 3 • Aerobic Threshold</p>
        </div>

        {/* Power Output */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#bacbb9]">
              Power Output
            </span>
            <span className="material-symbols-outlined text-[#00e3fd] text-[20px]">
              bolt
            </span>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#00e3fd] tabular-nums">
              {telemetry.watts}
            </span>
            <span className="text-xs text-[#bacbb9]">Watts</span>
          </div>
          <p className="text-[11px] text-[#00e3fd] mt-1 font-medium">3.4 W/kg Workload</p>
        </div>

        {/* Cadence */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#bacbb9]">
              Cadence / Tempo
            </span>
            <span className="material-symbols-outlined text-[#ffdc84] text-[20px]">
              cadence
            </span>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#ffdc84] tabular-nums">
              {telemetry.rpm}
            </span>
            <span className="text-xs text-[#bacbb9]">RPM</span>
          </div>
          <p className="text-[11px] text-[#ffdc84] mt-1 font-medium">Target Range (85-95)</p>
        </div>

        {/* Metabolic Burn Rate */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex justify-between items-start">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#bacbb9]">
              Calorie Burn Rate
            </span>
            <span className="material-symbols-outlined text-[#ffb4ab] text-[20px]">
              local_fire_department
            </span>
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#ffb4ab] tabular-nums">
              {telemetry.kcalBurnRate}
            </span>
            <span className="text-xs text-[#bacbb9]">kcal/min</span>
          </div>
          <p className="text-[11px] text-[#ffb4ab] mt-1 font-medium">High Oxidative Phase</p>
        </div>
      </div>

      {/* Real-time Streaming Waveform Card */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#dbe5d8]">
              Live Real-Time Telemetry Stream
            </h2>
            <p className="text-xs text-[#bacbb9]">Streaming 5Hz sensor package over WebSocket / REST</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setSelectedMetric('watts')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                selectedMetric === 'watts'
                  ? 'bg-[#00e3fd]/20 text-[#00e3fd] border border-[#00e3fd]/40'
                  : 'glass-panel text-[#bacbb9]'
              }`}
            >
              Watts (Power)
            </button>
            <button
              onClick={() => setSelectedMetric('hr')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                selectedMetric === 'hr'
                  ? 'bg-[#39ff88]/20 text-[#39ff88] border border-[#39ff88]/40'
                  : 'glass-panel text-[#bacbb9]'
              }`}
            >
              Heart Rate
            </button>
          </div>
        </div>

        {/* Live Bar Visualizer */}
        <div className="h-64 bg-black/40 rounded-2xl p-4 flex items-end justify-between gap-2 border border-white/5 relative overflow-hidden">
          <div className="absolute top-3 left-4 text-xs font-mono text-[#bacbb9]/60">
            Ingress Endpoint: <span className="text-[#39ff88]">/api/v1/telemetry</span> (HTTPS/TLS)
          </div>

          {liveStream.map((item, index) => {
            const heightVal =
              selectedMetric === 'watts'
                ? `${((item.watts - 180) / 120) * 100}%`
                : `${((item.hr - 100) / 80) * 100}%`;

            return (
              <div key={index} className="flex-1 flex flex-col items-center h-full justify-end group">
                <div
                  className={`w-full rounded-t-lg transition-all duration-300 ${
                    selectedMetric === 'watts'
                      ? 'bg-[#00e3fd] shadow-[0_0_12px_rgba(0,227,253,0.4)]'
                      : 'bg-[#39ff88] shadow-[0_0_12px_rgba(57,255,136,0.4)]'
                  }`}
                  style={{ height: heightVal }}
                />
                <span className="text-[9px] text-[#bacbb9]/60 mt-1 font-mono">{item.time}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weekly Muscle Volume Balance Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Muscle Group Distribution */}
        <div className="glass-panel rounded-3xl p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#dbe5d8]">Weekly Volume Distribution</h2>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#dbe5d8] font-semibold">Legs (Quads / Hamstrings)</span>
                <span className="text-[#39ff88] font-mono font-bold">42.5k lbs (38%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10">
                <div className="h-full bg-[#39ff88] rounded-full w-[38%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#dbe5d8] font-semibold">Chest & Anterior Deltoids</span>
                <span className="text-[#00e3fd] font-mono font-bold">32.1k lbs (28%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10">
                <div className="h-full bg-[#00e3fd] rounded-full w-[28%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#dbe5d8] font-semibold">Back & Posterior Chain</span>
                <span className="text-[#ffdc84] font-mono font-bold">26.8k lbs (24%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10">
                <div className="h-full bg-[#ffdc84] rounded-full w-[24%]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#dbe5d8] font-semibold">Arms & Core</span>
                <span className="text-[#ffb4ab] font-mono font-bold">11.2k lbs (10%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10">
                <div className="h-full bg-[#ffb4ab] rounded-full w-[10%]" />
              </div>
            </div>
          </div>
        </div>

        {/* API Integration Fast Card */}
        <div className="glass-panel rounded-3xl p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#00e3fd]">
              Developer Webhook
            </span>
            <h2 className="text-lg font-bold text-[#dbe5d8] mt-1">
              Connect External Telemetry Ingestion
            </h2>
            <p className="text-xs text-[#bacbb9] mt-1 leading-relaxed">
              Export real-time training events directly into your Garmin, Apple Health, or custom
              backend via FitTrack REST / OAuth2 endpoints.
            </p>
          </div>

          <div className="bg-black/30 rounded-xl p-3 border border-white/10 font-mono text-xs text-[#39ff88] overflow-x-auto">
            curl -H "Authorization: Bearer $FITTRACK_TOKEN" https://app.fittrack.io/api/v1/telemetry
          </div>

          <button
            onClick={() => setCurrentScreen('api_portal')}
            className="w-full py-3 glass-panel-active rounded-xl text-xs font-bold text-[#39ff88] flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
          >
            <span>Open API Gateway Hub</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
