export type ScreenId =
  | 'splash'
  | 'onboarding'
  | 'home'
  | 'train'
  | 'live_workout'
  | 'rest_timer'
  | 'workout_complete'
  | 'workout_analysis'
  | 'progress'
  | 'nutrition'
  | 'recovery'
  | 'coach'
  | 'analytics_dashboard'
  | 'api_portal'
  | 'audit_trail'
  | 'security_settings';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  goal: 'build_muscle' | 'lose_fat' | 'get_stronger' | 'athletic_perf' | 'maintain';
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  currentWeightLbs: number;
  targetWeightLbs: number;
  unit: 'lbs' | 'kg';
  mfaEnabled: boolean;
  mfaMethod: 'sms' | 'totp' | 'hardware';
  oauthProviders: string[];
}

export interface SetRecord {
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
  isRpeTarget?: number;
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  targetMuscle: string;
  sets: SetRecord[];
  targetSets: number;
  targetReps: string;
  targetWeight: number;
  prevWeight: number;
  prevReps: number;
  rpeTarget: number;
  thumbnailUrl: string;
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  name: string;
  subtitle: string;
  date: string;
  dayOfWeek: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  status: 'completed' | 'active' | 'upcoming' | 'rest';
  tag: string;
  durationMinutes: number;
  estimatedVolumeLbs: number;
  actualVolumeLbs?: number;
  activeKcalBurned: number;
  totalSets: number;
  intensity: 'Low' | 'Moderate' | 'High' | 'Maximal';
  exercises: Exercise[];
  personalRecords?: {
    exercise: string;
    description: string;
    value: string;
  }[];
}

export interface WeightLog {
  id: string;
  date: string;
  displayDate: string;
  weight: number;
  delta?: number;
  note?: string;
}

export interface MealLog {
  id: string;
  name: string;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack' | 'Post-Workout';
  time: string;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  imageUrl?: string;
}

export interface NutritionDay {
  date: string;
  caloriesCurrent: number;
  caloriesGoal: number;
  proteinCurrent: number;
  proteinGoal: number;
  carbsCurrent: number;
  carbsGoal: number;
  fatCurrent: number;
  fatGoal: number;
  meals: MealLog[];
}

export interface RecoveryData {
  recoveryScore: number;
  statusText: string;
  recommendationTitle: string;
  recommendationBody: string;
  sleepScore: number;
  sleepDuration: string;
  sleepQuality: string;
  hrvMs: number;
  hrvBaselineMs: number;
  restingHrBpm: number;
  trainingLoad: number;
  cnsRecoveryPct: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
  dataCluster?: {
    recovery?: string;
    sleep?: string;
    suggestedWeight?: string;
    rpe?: string;
  };
}

export interface ApiKeyRecord {
  id: string;
  name: string;
  prefix: string;
  secretMasked: string;
  createdAt: string;
  lastUsedAt: string;
  scopes: string[];
  status: 'active' | 'revoked';
}

export interface OAuthClient {
  clientId: string;
  clientName: string;
  redirectUris: string[];
  grantTypes: string[];
  scopes: string[];
  createdAt: string;
  lastActive: string;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  action: string;
  category: 'AUTH' | 'WORKOUT' | 'API' | 'SECURITY' | 'NUTRITION' | 'SYSTEM';
  severity: 'info' | 'warning' | 'critical';
  user: string;
  ip: string;
  device: string;
  details: string;
  metadata?: Record<string, unknown>;
}

export interface RealtimeTelemetry {
  heartRate: number;
  watts: number;
  rpm: number;
  kcalBurnRate: number;
  activeTimeSec: number;
  currentSetIndex: number;
}
