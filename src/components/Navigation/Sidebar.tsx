import React from 'react';
import { useApp } from '../../context/AppContext';
import { ScreenId } from '../../types';

export const Sidebar: React.FC = () => {
  const { currentScreen, setCurrentScreen } = useApp();

  // Hide on splash or fullscreen workout modes
  if (
    currentScreen === 'splash' ||
    currentScreen === 'live_workout' ||
    currentScreen === 'rest_timer' ||
    currentScreen === 'onboarding'
  ) {
    return null;
  }

  const primaryItems: { id: ScreenId; label: string; icon: string }[] = [
    { id: 'train', label: 'Workout Planner', icon: 'fitness_center' },
    { id: 'nutrition', label: 'Nutrition & Fuel', icon: 'restaurant' },
    { id: 'coach', label: 'AI FitTrack Coach', icon: 'psychology' },
    { id: 'recovery', label: 'Readiness & Recovery', icon: 'favorite' },
    { id: 'progress', label: 'Weight & Biometrics', icon: 'monitoring' }
  ];

  const secondaryItems: { id: ScreenId; label: string; icon: string; badge?: string }[] = [
    { id: 'analytics_dashboard', label: 'Live Analytics', icon: 'insights', badge: 'Live' },
    { id: 'api_portal', label: 'Custom API / OAuth', icon: 'api', badge: 'v1.0' },
    { id: 'audit_trail', label: 'Security Audit Logs', icon: 'policy' },
    { id: 'security_settings', label: 'OAuth2 & MFA', icon: 'lock_person' }
  ];

  return (
    <aside className="hidden md:flex fixed left-0 top-16 bottom-0 w-64 flex-col justify-between p-4 bg-[#0d150e]/90 dark:bg-[#0d150e]/90 backdrop-blur-xl border-r border-white/12 z-30 overflow-y-auto">
      <div className="space-y-6">
        {/* Core Athletic Tools */}
        <div>
          <p className="px-3 text-[11px] font-semibold text-[#bacbb9]/60 uppercase tracking-widest mb-2">
            Athletic OS
          </p>
          <div className="space-y-1">
            {primaryItems.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentScreen(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left ${
                    isActive
                      ? 'bg-white/10 text-[#39ff88] border border-[#39ff88]/30 shadow-[0_0_15px_rgba(57,255,136,0.12)]'
                      : 'text-[#bacbb9] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      isActive ? 'icon-filled text-[#39ff88]' : 'text-[#bacbb9]'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Enterprise Analytics, API & Security */}
        <div>
          <p className="px-3 text-[11px] font-semibold text-[#bacbb9]/60 uppercase tracking-widest mb-2">
            Platform & Governance
          </p>
          <div className="space-y-1">
            {secondaryItems.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentScreen(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left ${
                    isActive
                      ? 'bg-white/10 text-[#39ff88] border border-[#39ff88]/30 shadow-[0_0_15px_rgba(57,255,136,0.12)]'
                      : 'text-[#bacbb9] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        isActive ? 'icon-filled text-[#39ff88]' : 'text-[#bacbb9]'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[#39ff88]/20 text-[#39ff88]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Live System Telemetry Card */}
      <div className="p-3 rounded-xl glass-panel border border-white/10 mt-4">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#39ff88] animate-pulse" />
            <span className="text-xs font-semibold text-[#dbe5d8]">System Active</span>
          </div>
          <span className="text-[10px] text-[#00e3fd] font-mono">24ms API</span>
        </div>
        <p className="text-[11px] text-[#bacbb9]/70 leading-relaxed">
          OAuth2 JWT Token verified. Audit logging stream synchronized.
        </p>
      </div>
    </aside>
  );
};
