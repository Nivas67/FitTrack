import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { SplashScreen } from './components/Splash/SplashScreen';
import { TopAppBar } from './components/Navigation/TopAppBar';
import { BottomNavBar } from './components/Navigation/BottomNavBar';
import { Sidebar } from './components/Navigation/Sidebar';
import { PhoneLoginModal } from './components/Auth/PhoneLoginModal';
import { OnboardingFlow } from './components/Onboarding/OnboardingFlow';
import { TrainView } from './components/Train/TrainView';
import { LiveWorkoutView } from './components/Train/LiveWorkoutView';
import { RestTimerView } from './components/Train/RestTimerView';
import { WorkoutCompleteView } from './components/Train/WorkoutCompleteView';
import { WorkoutAnalysisView } from './components/Analytics/WorkoutAnalysisView';
import { WeightProgressView } from './components/Progress/WeightProgressView';
import { NutritionView } from './components/Nutrition/NutritionView';
import { RecoveryView } from './components/Recovery/RecoveryView';
import { CoachView } from './components/Coach/CoachView';
import { AnalyticsDashboardView } from './components/Dashboard/AnalyticsDashboardView';
import { ApiIntegrationView } from './components/Developer/ApiIntegrationView';
import { AuditTrailView } from './components/Security/AuditTrailView';
import { SecuritySettingsModal } from './components/Security/SecuritySettingsModal';

const AppContent: React.FC = () => {
  const { currentScreen } = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'onboarding':
        return <OnboardingFlow />;
      case 'train':
        return <TrainView />;
      case 'live_workout':
        return <LiveWorkoutView />;
      case 'rest_timer':
        return <RestTimerView />;
      case 'workout_complete':
        return <WorkoutCompleteView />;
      case 'workout_analysis':
        return <WorkoutAnalysisView />;
      case 'progress':
        return <WeightProgressView />;
      case 'nutrition':
        return <NutritionView />;
      case 'recovery':
        return <RecoveryView />;
      case 'coach':
        return <CoachView />;
      case 'analytics_dashboard':
        return <AnalyticsDashboardView />;
      case 'api_portal':
        return <ApiIntegrationView />;
      case 'audit_trail':
        return <AuditTrailView />;
      case 'security_settings':
        return <SecuritySettingsModal />;
      default:
        return <TrainView />;
    }
  };

  const isFullscreen =
    currentScreen === 'splash' ||
    currentScreen === 'rest_timer' ||
    currentScreen === 'onboarding';

  return (
    <div className="min-h-screen bg-[#0d150e] text-[#dbe5d8] flex flex-col font-sans selection:bg-[#39ff88] selection:text-[#003918]">
      {/* Top Application Bar */}
      <TopAppBar />

      <div className="flex-1 flex">
        {/* Desktop Navigation Sidebar */}
        <Sidebar />

        {/* Dynamic Screen View Container */}
        <main
          className={`flex-1 transition-all duration-300 ${
            !isFullscreen ? 'md:pl-64' : ''
          }`}
        >
          {renderScreen()}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <BottomNavBar />

      {/* Multi-Factor Authentication & Phone Login Modal */}
      <PhoneLoginModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
