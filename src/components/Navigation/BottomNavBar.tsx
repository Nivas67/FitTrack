import React from 'react';
import { useApp } from '../../context/AppContext';
import { ScreenId } from '../../types';

export const BottomNavBar: React.FC = () => {
  const { currentScreen, setCurrentScreen } = useApp();

  // Hide on splash, live workout (focus mode), or rest timer
  if (
    currentScreen === 'splash' ||
    currentScreen === 'live_workout' ||
    currentScreen === 'rest_timer' ||
    currentScreen === 'onboarding'
  ) {
    return null;
  }

  const tabs: {
    id: ScreenId;
    label: string;
    icon: string;
    filledIcon?: string;
  }[] = [
    { id: 'train', label: 'Train', icon: 'fitness_center' },
    { id: 'nutrition', label: 'Nutrition', icon: 'restaurant' },
    { id: 'coach', label: 'Coach', icon: 'psychology' },
    { id: 'recovery', label: 'Recovery', icon: 'favorite' },
    { id: 'progress', label: 'Progress', icon: 'monitoring' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full z-40 bg-[#0d150e]/85 dark:bg-[#0d150e]/85 backdrop-blur-xl border-t border-white/12 px-2 py-2 pb-safe md:hidden rounded-t-2xl shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const isActive = currentScreen === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentScreen(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 relative transition-all duration-200 active:scale-90 ${
                isActive
                  ? 'text-[#39ff88] scale-105'
                  : 'text-[#bacbb9]/60 hover:text-[#dbe5d8]'
              }`}
            >
              {/* Active Indicator pip */}
              {isActive && (
                <div className="absolute -top-2 w-1.5 h-1.5 bg-[#39ff88] rounded-full shadow-[0_0_8px_#39ff88]" />
              )}
              <span
                className={`material-symbols-outlined text-[24px] ${
                  isActive ? 'icon-filled drop-shadow-[0_0_8px_rgba(57,255,136,0.5)]' : ''
                }`}
              >
                {tab.icon}
              </span>
              <span className="text-[10px] font-semibold tracking-wider mt-0.5">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
