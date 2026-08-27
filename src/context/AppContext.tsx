import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import {
  ScreenId,
  UserProfile,
  WorkoutSession,
  WeightLog,
  NutritionDay,
  RecoveryData,
  ChatMessage,
  ApiKeyRecord,
  OAuthClient,
  AuditLogItem,
  RealtimeTelemetry
} from '../types';
import {
  initialUser,
  weeklyWorkouts,
  weightHistory,
  todayNutrition,
  currentRecovery,
  initialChatMessages,
  initialApiKeys,
  initialOAuthClients
} from '../data/mockData';

interface AppContextType {
  currentScreen: ScreenId;
  setCurrentScreen: (screen: ScreenId) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  showLoginModal: boolean;
  setShowLoginModal: (val: boolean) => void;
  showMfaModal: boolean;
  setShowMfaModal: (val: boolean) => void;
  
  // Workouts
  workouts: WorkoutSession[];
  selectedWorkout: WorkoutSession;
  setSelectedWorkout: (w: WorkoutSession) => void;
  activeWorkout: WorkoutSession | null;
  startLiveWorkout: (workout: WorkoutSession) => void;
  updateLiveSet: (exerciseId: string, setNumber: number, weight: number, reps: number, completed: boolean) => void;
  addSetToExercise: (exerciseId: string) => void;
  activeExerciseIndex: number;
  setActiveExerciseIndex: (idx: number) => void;
  activeSetNumber: number;
  setActiveSetNumber: (setNum: number) => void;
  workoutElapsedTimeSec: number;
  finishLiveWorkout: () => void;
  
  // Rest Timer
  restTimeRemainingSec: number;
  isRestTimerRunning: boolean;
  startRestTimer: (durationSec?: number) => void;
  pauseRestTimer: () => void;
  resumeRestTimer: () => void;
  skipRestTimer: () => void;
  addRestTime: (seconds: number) => void;

  // Weight & Progress
  weights: WeightLog[];
  addWeightLog: (weight: number, note?: string) => void;

  // Nutrition
  nutrition: NutritionDay;
  addMeal: (meal: Omit<NutritionDay['meals'][0], 'id'>) => void;
  updateNutritionGoals: (cal: number, p: number, c: number, f: number) => void;

  // Recovery
  recovery: RecoveryData;

  // Coach AI Chat
  chatMessages: ChatMessage[];
  sendCoachMessage: (text: string) => Promise<void>;
  isCoachTyping: boolean;

  // Real-time Telemetry
  telemetry: RealtimeTelemetry;

  // Developer API & OAuth
  apiKeys: ApiKeyRecord[];
  generateApiKey: (name: string, scopes: string[]) => void;
  revokeApiKey: (id: string) => void;
  oauthClients: OAuthClient[];
  createOAuthClient: (name: string, redirectUri: string, scopes: string[]) => void;

  // Audit Logs
  auditLogs: AuditLogItem[];
  logAuditAction: (
    action: string,
    category: AuditLogItem['category'],
    severity: AuditLogItem['severity'],
    details: string,
    metadata?: Record<string, unknown>
  ) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [user, setUser] = useState<UserProfile>(initialUser);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [showMfaModal, setShowMfaModal] = useState<boolean>(false);

  // Workouts
  const [workouts, setWorkouts] = useState<WorkoutSession[]>(weeklyWorkouts);
  const [selectedWorkout, setSelectedWorkout] = useState<WorkoutSession>(weeklyWorkouts[3]); // Thu Legs
  const [activeWorkout, setActiveWorkout] = useState<WorkoutSession | null>(weeklyWorkouts[3]);
  const [activeExerciseIndex, setActiveExerciseIndex] = useState<number>(0);
  const [activeSetNumber, setActiveSetNumber] = useState<number>(3);
  const [workoutElapsedTimeSec, setWorkoutElapsedTimeSec] = useState<number>(1968); // ~32:48
  const [isWorkoutTimerActive, setIsWorkoutTimerActive] = useState<boolean>(false);

  // Rest Timer
  const [restTimeRemainingSec, setRestTimeRemainingSec] = useState<number>(92); // 01:32
  const [isRestTimerRunning, setIsRestTimerRunning] = useState<boolean>(false);

  // Weights & Progress
  const [weights, setWeights] = useState<WeightLog[]>(weightHistory);

  // Nutrition
  const [nutrition, setNutrition] = useState<NutritionDay>(todayNutrition);

  // Recovery
  const [recovery] = useState<RecoveryData>(currentRecovery);

  // Chat
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [isCoachTyping, setIsCoachTyping] = useState<boolean>(false);

  // Developer & OAuth
  const [apiKeys, setApiKeys] = useState<ApiKeyRecord[]>(initialApiKeys);
  const [oauthClients, setOauthClients] = useState<OAuthClient[]>(initialOAuthClients);

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([
    {
      id: 'log-init-1',
      timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      action: 'MFA_CHALLENGE_VERIFIED',
      category: 'SECURITY',
      severity: 'info',
      user: 'nivasnaidu07@gmail.com',
      ip: '198.51.100.42',
      device: 'FitTrack Athletic OS / iOS 17.5',
      details: 'Two-factor biometric & SMS token validated successfully.'
    },
    {
      id: 'log-init-2',
      timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
      action: 'TELEMETRY_STREAM_SYNC',
      category: 'WORKOUT',
      severity: 'info',
      user: 'nivasnaidu07@gmail.com',
      ip: '198.51.100.42',
      device: 'Apple Watch Ultra (BLE Direct)',
      details: 'Synchronized live HR stream (138 bpm avg, HRV 82ms).'
    }
  ]);

  // Real-time telemetry simulation
  const [telemetry, setTelemetry] = useState<RealtimeTelemetry>({
    heartRate: 142,
    watts: 255,
    rpm: 88,
    kcalBurnRate: 9.4,
    activeTimeSec: 1968,
    currentSetIndex: 3
  });

  // Audit logging utility
  const logAuditAction = useCallback(
    (
      action: string,
      category: AuditLogItem['category'],
      severity: AuditLogItem['severity'],
      details: string,
      metadata?: Record<string, unknown>
    ) => {
      const newLog: AuditLogItem = {
        id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: new Date().toISOString(),
        action,
        category,
        severity,
        user: user.email,
        ip: '198.51.100.42',
        device: 'FitTrack Web OS / Chrome',
        details,
        metadata
      };

      setAuditLogs((prev) => [newLog, ...prev.slice(0, 100)]);

      // Forward to backend API asynchronously
      fetch('/api/v1/audit/logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLog)
      }).catch(() => {
        // Silently ignore offline errors
      });
    },
    [user.email]
  );

  // Theme toggle
  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      }
      logAuditAction('THEME_TOGGLED', 'SYSTEM', 'info', `Switched theme to ${next ? 'Dark' : 'Light'} Mode.`);
      return next;
    });
  };

  // Workout timer ticker
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isWorkoutTimerActive && currentScreen === 'live_workout') {
      interval = setInterval(() => {
        setWorkoutElapsedTimeSec((prev) => prev + 1);
        setTelemetry((prev) => ({
          ...prev,
          activeTimeSec: prev.activeTimeSec + 1,
          heartRate: 135 + Math.floor(Math.sin(Date.now() / 3000) * 15),
          watts: 240 + Math.floor(Math.cos(Date.now() / 4000) * 30)
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isWorkoutTimerActive, currentScreen]);

  // Rest timer ticker
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRestTimerRunning && restTimeRemainingSec > 0) {
      interval = setInterval(() => {
        setRestTimeRemainingSec((prev) => {
          if (prev <= 1) {
            setIsRestTimerRunning(false);
            logAuditAction('REST_TIMER_EXPIRED', 'WORKOUT', 'info', 'Rest interval completed. Returning to live set.');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRestTimerRunning, restTimeRemainingSec, logAuditAction]);

  // Workout Controls
  const startLiveWorkout = (workout: WorkoutSession) => {
    setActiveWorkout(workout);
    setSelectedWorkout(workout);
    setActiveExerciseIndex(0);
    setActiveSetNumber(1);
    setWorkoutElapsedTimeSec(0);
    setIsWorkoutTimerActive(true);
    setCurrentScreen('live_workout');
    logAuditAction('WORKOUT_STARTED', 'WORKOUT', 'info', `Initiated live workout session: ${workout.name}`);
  };

  const updateLiveSet = (
    exerciseId: string,
    setNumber: number,
    weight: number,
    reps: number,
    completed: boolean
  ) => {
    if (!activeWorkout) return;

    const updated = {
      ...activeWorkout,
      exercises: activeWorkout.exercises.map((ex) => {
        if (ex.id !== exerciseId) return ex;
        return {
          ...ex,
          sets: ex.sets.map((s) => (s.setNumber === setNumber ? { ...s, weight, reps, completed } : s))
        };
      })
    };

    setActiveWorkout(updated);
    logAuditAction(
      completed ? 'SET_COMPLETED' : 'SET_UPDATED',
      'WORKOUT',
      'info',
      `Set ${setNumber} on ${exerciseId}: ${weight}kg x ${reps} reps (${completed ? 'Completed' : 'Modified'})`
    );
  };

  const addSetToExercise = (exerciseId: string) => {
    if (!activeWorkout) return;
    const updated = {
      ...activeWorkout,
      exercises: activeWorkout.exercises.map((ex) => {
        if (ex.id !== exerciseId) return ex;
        const nextNum = ex.sets.length + 1;
        const lastSet = ex.sets[ex.sets.length - 1] || { weight: 82.5, reps: 8 };
        return {
          ...ex,
          sets: [...ex.sets, { setNumber: nextNum, weight: lastSet.weight, reps: lastSet.reps, completed: false }]
        };
      })
    };
    setActiveWorkout(updated);
  };

  const startRestTimer = (durationSec = 92) => {
    setRestTimeRemainingSec(durationSec);
    setIsRestTimerRunning(true);
    setCurrentScreen('rest_timer');
  };

  const pauseRestTimer = () => setIsRestTimerRunning(false);
  const resumeRestTimer = () => setIsRestTimerRunning(true);
  const skipRestTimer = () => {
    setIsRestTimerRunning(false);
    setCurrentScreen('live_workout');
  };
  const addRestTime = (seconds: number) => {
    setRestTimeRemainingSec((prev) => prev + seconds);
  };

  const finishLiveWorkout = () => {
    setIsWorkoutTimerActive(false);
    logAuditAction('WORKOUT_FINALIZED', 'WORKOUT', 'info', `Session finalized. Total time: ${Math.floor(workoutElapsedTimeSec / 60)}m.`);
    setCurrentScreen('workout_complete');
  };

  // Weight Logging
  const addWeightLog = (weight: number, note?: string) => {
    const lastWeight = weights[weights.length - 1]?.weight || 184.2;
    const delta = +(weight - lastWeight).toFixed(1);
    const newLog: WeightLog = {
      id: `w-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      displayDate: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      weight,
      delta,
      note
    };
    setWeights((prev) => [...prev, newLog]);
    setUser((prev) => ({ ...prev, currentWeightLbs: weight }));
    logAuditAction('WEIGHT_LOGGED', 'NUTRITION', 'info', `Logged body weight: ${weight} lbs (Δ ${delta > 0 ? '+' : ''}${delta} lbs)`);
  };

  // Nutrition
  const addMeal = (mealData: Omit<NutritionDay['meals'][0], 'id'>) => {
    const newMeal = {
      ...mealData,
      id: `meal-${Date.now()}`
    };
    setNutrition((prev) => ({
      ...prev,
      caloriesCurrent: prev.caloriesCurrent + newMeal.calories,
      proteinCurrent: prev.proteinCurrent + newMeal.proteinGrams,
      carbsCurrent: prev.carbsCurrent + newMeal.carbsGrams,
      fatCurrent: prev.fatCurrent + newMeal.fatGrams,
      meals: [newMeal, ...prev.meals]
    }));
    logAuditAction('MEAL_LOGGED', 'NUTRITION', 'info', `Logged meal: ${newMeal.name} (${newMeal.calories} kcal)`);
  };

  const updateNutritionGoals = (cal: number, p: number, c: number, f: number) => {
    setNutrition((prev) => ({
      ...prev,
      caloriesGoal: cal,
      proteinGoal: p,
      carbsGoal: c,
      fatGoal: f
    }));
    logAuditAction('NUTRITION_GOALS_UPDATED', 'NUTRITION', 'info', `Macro targets updated: ${cal} kcal (P: ${p}g, C: ${c}g, F: ${f}g)`);
  };

  // Coach AI Message
  const sendCoachMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsCoachTyping(true);

    try {
      const res = await fetch('/api/coach/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          athleteContext: {
            currentWeight: `${user.currentWeightLbs} lbs`,
            recoveryScore: `${recovery.recoveryScore}% (${recovery.statusText})`,
            sleepDuration: recovery.sleepDuration,
            hrv: `${recovery.hrvMs} ms`
          }
        })
      });
      const data = await res.json();
      const aiMsg: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'coach',
        text: data.reply || 'Telemetry received.',
        timestamp: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
        dataCluster: data.telemetry
      };
      setChatMessages((prev) => [...prev, aiMsg]);
    } catch {
      // Fallback message
      const fallbackMsg: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'coach',
        text: `Based on your telemetry, your central nervous recovery is optimal (94%). Maintain progressive overload with strict tempo.`,
        timestamp: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
        dataCluster: {
          recovery: '94%',
          sleep: '8h 12m',
          suggestedWeight: '82.5kg',
          rpe: '7.5'
        }
      };
      setChatMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsCoachTyping(false);
    }
  };

  // API Key Management
  const generateApiKey = (name: string, scopes: string[]) => {
    const randomHex = Math.random().toString(36).substring(2, 12);
    const newKey: ApiKeyRecord = {
      id: `key-${Date.now()}`,
      name,
      prefix: `ft_live_${randomHex.slice(0, 4)}...`,
      secretMasked: `ft_sec_live_${randomHex}${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      lastUsedAt: 'Never',
      scopes,
      status: 'active'
    };
    setApiKeys((prev) => [newKey, ...prev]);
    logAuditAction('API_KEY_GENERATED', 'API', 'info', `Created API key [${name}] with scopes: ${scopes.join(', ')}`);
  };

  const revokeApiKey = (id: string) => {
    setApiKeys((prev) => prev.map((k) => (k.id === id ? { ...k, status: 'revoked' } : k)));
    logAuditAction('API_KEY_REVOKED', 'API', 'warning', `Revoked access token credentials for key ID ${id}`);
  };

  const createOAuthClient = (name: string, redirectUri: string, scopes: string[]) => {
    const newClient: OAuthClient = {
      clientId: `fittrack_app_${Math.random().toString(36).substring(2, 8)}`,
      clientName: name,
      redirectUris: [redirectUri],
      grantTypes: ['authorization_code', 'refresh_token'],
      scopes,
      createdAt: new Date().toISOString().split('T')[0],
      lastActive: 'Just now'
    };
    setOauthClients((prev) => [newClient, ...prev]);
    logAuditAction('OAUTH_CLIENT_REGISTERED', 'AUTH', 'info', `Registered third-party OAuth2 client: ${name}`);
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        isDarkMode,
        toggleTheme,
        user,
        setUser,
        isAuthenticated,
        setIsAuthenticated,
        showLoginModal,
        setShowLoginModal,
        showMfaModal,
        setShowMfaModal,

        workouts,
        selectedWorkout,
        setSelectedWorkout,
        activeWorkout,
        startLiveWorkout,
        updateLiveSet,
        addSetToExercise,
        activeExerciseIndex,
        setActiveExerciseIndex,
        activeSetNumber,
        setActiveSetNumber,
        workoutElapsedTimeSec,
        finishLiveWorkout,

        restTimeRemainingSec,
        isRestTimerRunning,
        startRestTimer,
        pauseRestTimer,
        resumeRestTimer,
        skipRestTimer,
        addRestTime,

        weights,
        addWeightLog,

        nutrition,
        addMeal,
        updateNutritionGoals,

        recovery,

        chatMessages,
        sendCoachMessage,
        isCoachTyping,

        telemetry,

        apiKeys,
        generateApiKey,
        revokeApiKey,
        oauthClients,
        createOAuthClient,

        auditLogs,
        logAuditAction
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
