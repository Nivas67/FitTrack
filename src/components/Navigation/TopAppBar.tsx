import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ScreenId } from '../../types';

export const TopAppBar: React.FC = () => {
  const {
    currentScreen,
    setCurrentScreen,
    isDarkMode,
    toggleTheme,
    user,
    setShowLoginModal,
    telemetry
  } = useApp();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  // Do not show full header on splash screen or active fullscreen modes
  if (currentScreen === 'splash' || currentScreen === 'rest_timer') {
    return null;
  }

  const navLinks: { id: ScreenId; label: string }[] = [
    { id: 'train', label: 'Train' },
    { id: 'nutrition', label: 'Nutrition' },
    { id: 'coach', label: 'Coach' },
    { id: 'recovery', label: 'Recovery' },
    { id: 'progress', label: 'Progress' },
    { id: 'analytics_dashboard', label: 'Analytics' },
    { id: 'api_portal', label: 'Custom API' },
    { id: 'audit_trail', label: 'Audit Trail' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-40 h-16 bg-[#0d150e]/80 dark:bg-[#0d150e]/80 backdrop-blur-xl border-b border-white/12 px-4 sm:px-6 flex items-center justify-between transition-all duration-300">
      {/* Left Brand / Menu toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setProfileDropdownOpen((prev) => !prev)}
          className="flex items-center justify-center p-2 rounded-full text-[#bacbb9] hover:text-[#39ff88] hover:bg-white/5 transition-colors"
          title="Toggle Navigation Menu"
        >
          <span className="material-symbols-outlined text-[24px]">menu</span>
        </button>

        <button
          onClick={() => setCurrentScreen('train')}
          className="flex flex-col text-left group"
        >
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-xl sm:text-2xl tracking-tighter text-[#39ff88] group-hover:drop-shadow-[0_0_10px_rgba(57,255,136,0.6)] transition-all">
              FITTRACK
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#00e3fd] font-semibold px-1.5 py-0.5 rounded bg-[#00e3fd]/10 border border-[#00e3fd]/20 hidden sm:inline-block">
              OS v2.4
            </span>
          </div>
        </button>
      </div>

      {/* Desktop Main Navigation Links */}
      <nav className="hidden lg:flex items-center gap-1">
        {navLinks.map((link) => {
          const isActive = currentScreen === link.id;
          return (
            <button
              key={link.id}
              onClick={() => setCurrentScreen(link.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'bg-white/10 text-[#39ff88] border border-[#39ff88]/30 shadow-[0_0_10px_rgba(57,255,136,0.15)]'
                  : 'text-[#bacbb9] hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </nav>

      {/* Right Controls: Live Telemetry pill, Theme toggle, Profile avatar */}
      <div className="flex items-center gap-2.5">
        {/* Live HR indicator */}
        <div
          onClick={() => setCurrentScreen('analytics_dashboard')}
          className="hidden sm:flex items-center gap-1.5 glass-panel px-3 py-1 rounded-full cursor-pointer hover:border-[#39ff88]/40 transition-all"
          title="Live Heart Rate Telemetry"
        >
          <span className="w-2 h-2 rounded-full bg-[#39ff88] animate-ping" />
          <span className="text-xs font-bold text-[#39ff88] tabular-nums">
            {telemetry.heartRate}
          </span>
          <span className="text-[10px] text-[#bacbb9] uppercase">BPM</span>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full glass-panel text-[#bacbb9] hover:text-[#39ff88] hover:bg-white/10 transition-colors"
          title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`}
        >
          <span className="material-symbols-outlined text-[20px]">
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        {/* User Profile Avatar with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileDropdownOpen((prev) => !prev)}
            className="w-9 h-9 rounded-full overflow-hidden border border-white/20 hover:border-[#39ff88] transition-all duration-200 active:scale-95 flex items-center justify-center bg-[#151e16]"
          >
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </button>

          {/* Profile Popover / Dropdown Menu */}
          {profileDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setProfileDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-64 glass-panel-elevated rounded-2xl p-3 z-50 shadow-2xl border border-white/15 animate-[fadeIn_0.2s_ease-out]">
                {/* User Bio */}
                <div className="px-3 py-2 border-b border-white/10 mb-2">
                  <p className="font-semibold text-sm text-[#dbe5d8]">{user.name}</p>
                  <p className="text-xs text-[#bacbb9] truncate">{user.email}</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#39ff88]" />
                    <span className="text-[10px] text-[#39ff88] uppercase tracking-wider font-semibold">
                      MFA Protected (OAuth2)
                    </span>
                  </div>
                </div>

                {/* Quick Navigation Items for Mobile & Desktop */}
                <div className="space-y-1">
                  <button
                    onClick={() => {
                      setCurrentScreen('analytics_dashboard');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-[#dbe5d8] hover:bg-white/10 transition-colors text-left"
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#00e3fd]">
                      insights
                    </span>
                    Real-time Analytics Dashboard
                  </button>

                  <button
                    onClick={() => {
                      setCurrentScreen('api_portal');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-[#dbe5d8] hover:bg-white/10 transition-colors text-left"
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#39ff88]">
                      api
                    </span>
                    Custom API & OAuth2 Integrations
                  </button>

                  <button
                    onClick={() => {
                      setCurrentScreen('audit_trail');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-[#dbe5d8] hover:bg-white/10 transition-colors text-left"
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#ffdc84]">
                      security_update_good
                    </span>
                    Activity Audit Trail Logs
                  </button>

                  <button
                    onClick={() => {
                      setCurrentScreen('security_settings');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-[#dbe5d8] hover:bg-white/10 transition-colors text-left"
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#bacbb9]">
                      lock_person
                    </span>
                    Security & MFA Settings
                  </button>

                  <button
                    onClick={() => {
                      setCurrentScreen('onboarding');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-[#dbe5d8] hover:bg-white/10 transition-colors text-left"
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#bacbb9]">
                      tune
                    </span>
                    Adjust Goals & Profile
                  </button>

                  <div className="pt-2 border-t border-white/10 mt-1">
                    <button
                      onClick={() => {
                        setShowLoginModal(true);
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-[#ffb4ab] hover:bg-[#93000a]/20 transition-colors text-left font-semibold"
                    >
                      <span>Switch Account / Phone OTP</span>
                      <span className="material-symbols-outlined text-[16px]">
                        login
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
