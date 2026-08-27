import {
  UserProfile,
  WorkoutSession,
  WeightLog,
  NutritionDay,
  RecoveryData,
  ChatMessage,
  ApiKeyRecord,
  OAuthClient,
  AuditLogItem
} from '../types';

export const initialUser: UserProfile = {
  id: 'usr_88201',
  name: 'Alex Vance',
  email: 'nivasnaidu07@gmail.com',
  phone: '+1 (555) 382-9012',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSAtoCbFu1H7gvd3_FgT-yS_VNncdU6UmXXacCTS80k-59S_p8sC2rFsZLRCwPjTvuyKFiMIdXVN1-X4Rzxjgaii8Pli5MY5wXbVmWEz21MKSpLh6dGK3IZVfQTz4pnFc86wC9Jg25dpDnIIIH0y46ltxfBvGDU6ayT4HKKKIFrfHUroA3w8ua_i9B1TBnRefadiXVk4Kcvqs1ejJF6ik3cvliJXPqWUtDkwF4E6C-xs88ZRyhXh1g',
  goal: 'build_muscle',
  experienceLevel: 'advanced',
  currentWeightLbs: 184.2,
  targetWeightLbs: 178.0,
  unit: 'lbs',
  mfaEnabled: true,
  mfaMethod: 'sms',
  oauthProviders: ['Google', 'FitTrack SSO', 'Apple']
};

export const weeklyWorkouts: WorkoutSession[] = [
  {
    id: 'wk-mon',
    name: 'Push Hypertrophy',
    subtitle: 'Chest, Delts & Triceps Focus',
    date: 'Oct 21, 2024',
    dayOfWeek: 'Mon',
    status: 'completed',
    tag: 'Push',
    durationMinutes: 55,
    estimatedVolumeLbs: 11800,
    actualVolumeLbs: 12100,
    activeKcalBurned: 510,
    totalSets: 16,
    intensity: 'High',
    exercises: [
      {
        id: 'ex-1',
        name: 'Barbell Bench Press',
        category: 'Chest',
        targetMuscle: 'Pectoralis Major',
        targetSets: 4,
        targetReps: '8-10',
        targetWeight: 225,
        prevWeight: 220,
        prevReps: 8,
        rpeTarget: 8,
        thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZRz0gtmHpmydRvCqLpCso9aeKPomsRo9B3TolIxre1VtPXoYaMo-KEsPTiXhwzXs2A0nE-pJ8P-UGVwCq7lzqp5T4kkkctaDFnVZ1703Y48OlyyCarge_LZoysypF7EtoA8CxrJQS7bknMujOSLLKnEQdpyZfFJJUgAfNObXmwEHNq-Elm7xexO_pFBt8Ve-lIA6qwOIdhPy7y7cyOcXYXaZaGcGP3zwrQlYfgrMav-6tbHTWlQGt',
        sets: [
          { setNumber: 1, weight: 205, reps: 10, completed: true },
          { setNumber: 2, weight: 225, reps: 8, completed: true },
          { setNumber: 3, weight: 225, reps: 8, completed: true },
          { setNumber: 4, weight: 225, reps: 8, completed: true }
        ]
      }
    ]
  },
  {
    id: 'wk-tue',
    name: 'Pull Power Block',
    subtitle: 'Lats, Rhomboids & Posterior Chain',
    date: 'Oct 22, 2024',
    dayOfWeek: 'Tue',
    status: 'completed',
    tag: 'Pull',
    durationMinutes: 52,
    estimatedVolumeLbs: 13200,
    actualVolumeLbs: 13450,
    activeKcalBurned: 486,
    totalSets: 15,
    intensity: 'Maximal',
    personalRecords: [
      { exercise: 'Deadlift', description: 'New 1RM: 185 kg', value: '185 kg' },
      { exercise: 'Total Volume', description: 'Top 5% this month', value: '7.8k kg' }
    ],
    exercises: [
      {
        id: 'ex-dl',
        name: 'Conventional Deadlift',
        category: 'Back',
        targetMuscle: 'Erector Spinae & Glutes',
        targetSets: 4,
        targetReps: '5',
        targetWeight: 365,
        prevWeight: 355,
        prevReps: 5,
        rpeTarget: 8.5,
        thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKAwhbeycezquqVkA7m1-7LGyKePPfFDs43071MQVK_tMWv7hbtx1VQfTGwisjhQ7ji2JVrgwa54hmFXzLQjuBCJNfeUItD72ML57f2JSPZnW9QL89p65aoHei1-WCQ27mdJBO4x9yJUQ9XQ0qHI8tTnPZqbzzhnHfjFYicPUEW3S-4IUapTpZKMLKVPjkbjaSNdqOHuBzB3Bt17HRp2zZ431ZXHb-ZTkKaJPVzM-NdFyoZx6Dc8Eu',
        sets: [
          { setNumber: 1, weight: 315, reps: 5, completed: true },
          { setNumber: 2, weight: 365, reps: 5, completed: true },
          { setNumber: 3, weight: 385, reps: 3, completed: true }
        ]
      }
    ]
  },
  {
    id: 'wk-wed',
    name: 'Active Recovery & Mobility',
    subtitle: 'Tissue Restoration & Parasympathetic Tone',
    date: 'Oct 23, 2024',
    dayOfWeek: 'Wed',
    status: 'rest',
    tag: 'Rest',
    durationMinutes: 30,
    estimatedVolumeLbs: 0,
    activeKcalBurned: 180,
    totalSets: 0,
    intensity: 'Low',
    exercises: []
  },
  {
    id: 'wk-thu',
    name: 'Lower Body Power',
    subtitle: 'Hypertrophy & Strength Focus',
    date: 'Oct 24, 2024',
    dayOfWeek: 'Thu',
    status: 'active',
    tag: 'Legs',
    durationMinutes: 65,
    estimatedVolumeLbs: 12400,
    actualVolumeLbs: 12400,
    activeKcalBurned: 620,
    totalSets: 17,
    intensity: 'High',
    exercises: [
      {
        id: 'ex-squat',
        name: 'Barbell Back Squat',
        category: 'Quadriceps',
        targetMuscle: 'Quads & Glutes',
        targetSets: 4,
        targetReps: '6-8',
        targetWeight: 315,
        prevWeight: 305,
        prevReps: 8,
        rpeTarget: 8,
        thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZRz0gtmHpmydRvCqLpCso9aeKPomsRo9B3TolIxre1VtPXoYaMo-KEsPTiXhwzXs2A0nE-pJ8P-UGVwCq7lzqp5T4kkkctaDFnVZ1703Y48OlyyCarge_LZoysypF7EtoA8CxrJQS7bknMujOSLLKnEQdpyZfFJJUgAfNObXmwEHNq-Elm7xexO_pFBt8Ve-lIA6qwOIdhPy7y7cyOcXYXaZaGcGP3zwrQlYfgrMav-6tbHTWlQGt',
        sets: [
          { setNumber: 1, weight: 275, reps: 8, completed: true },
          { setNumber: 2, weight: 315, reps: 8, completed: true },
          { setNumber: 3, weight: 315, reps: 7, completed: false, isRpeTarget: 8 },
          { setNumber: 4, weight: 315, reps: 6, completed: false }
        ]
      },
      {
        id: 'ex-rdl',
        name: 'Romanian Deadlift',
        category: 'Hamstrings',
        targetMuscle: 'Hamstrings & Glutes',
        targetSets: 3,
        targetReps: '8-10',
        targetWeight: 225,
        prevWeight: 225,
        prevReps: 10,
        rpeTarget: 7.5,
        thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKAwhbeycezquqVkA7m1-7LGyKePPfFDs43071MQVK_tMWv7hbtx1VQfTGwisjhQ7ji2JVrgwa54hmFXzLQjuBCJNfeUItD72ML57f2JSPZnW9QL89p65aoHei1-WCQ27mdJBO4x9yJUQ9XQ0qHI8tTnPZqbzzhnHfjFYicPUEW3S-4IUapTpZKMLKVPjkbjaSNdqOHuBzB3Bt17HRp2zZ431ZXHb-ZTkKaJPVzM-NdFyoZx6Dc8Eu',
        sets: [
          { setNumber: 1, weight: 205, reps: 10, completed: false },
          { setNumber: 2, weight: 225, reps: 9, completed: false },
          { setNumber: 3, weight: 225, reps: 8, completed: false }
        ]
      },
      {
        id: 'ex-bss',
        name: 'Bulgarian Split Squat',
        category: 'Unilateral Quads',
        targetMuscle: 'Vastus Medialis',
        targetSets: 3,
        targetReps: '10-12 / Leg',
        targetWeight: 60,
        prevWeight: 55,
        prevReps: 12,
        rpeTarget: 8,
        thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZRz0gtmHpmydRvCqLpCso9aeKPomsRo9B3TolIxre1VtPXoYaMo-KEsPTiXhwzXs2A0nE-pJ8P-UGVwCq7lzqp5T4kkkctaDFnVZ1703Y48OlyyCarge_LZoysypF7EtoA8CxrJQS7bknMujOSLLKnEQdpyZfFJJUgAfNObXmwEHNq-Elm7xexO_pFBt8Ve-lIA6qwOIdhPy7y7cyOcXYXaZaGcGP3zwrQlYfgrMav-6tbHTWlQGt',
        sets: [
          { setNumber: 1, weight: 55, reps: 12, completed: false },
          { setNumber: 2, weight: 60, reps: 10, completed: false },
          { setNumber: 3, weight: 60, reps: 10, completed: false }
        ]
      },
      {
        id: 'ex-ext',
        name: 'Leg Extensions',
        category: 'Isolation',
        targetMuscle: 'Rectus Femoris',
        targetSets: 3,
        targetReps: '15 Reps',
        targetWeight: 140,
        prevWeight: 130,
        prevReps: 15,
        rpeTarget: 9.5,
        thumbnailUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKAwhbeycezquqVkA7m1-7LGyKePPfFDs43071MQVK_tMWv7hbtx1VQfTGwisjhQ7ji2JVrgwa54hmFXzLQjuBCJNfeUItD72ML57f2JSPZnW9QL89p65aoHei1-WCQ27mdJBO4x9yJUQ9XQ0qHI8tTnPZqbzzhnHfjFYicPUEW3S-4IUapTpZKMLKVPjkbjaSNdqOHuBzB3Bt17HRp2zZ431ZXHb-ZTkKaJPVzM-NdFyoZx6Dc8Eu',
        sets: [
          { setNumber: 1, weight: 130, reps: 15, completed: false },
          { setNumber: 2, weight: 140, reps: 15, completed: false },
          { setNumber: 3, weight: 140, reps: 14, completed: false }
        ]
      }
    ]
  },
  {
    id: 'wk-fri',
    name: 'Upper Body Velocity',
    subtitle: 'Dynamic Effort & Triceps Acceleration',
    date: 'Oct 25, 2024',
    dayOfWeek: 'Fri',
    status: 'upcoming',
    tag: 'Upper',
    durationMinutes: 50,
    estimatedVolumeLbs: 10900,
    activeKcalBurned: 460,
    totalSets: 14,
    intensity: 'High',
    exercises: []
  },
  {
    id: 'wk-sat',
    name: 'Anaerobic Conditioning',
    subtitle: 'HIIT Sprints & Core Stability',
    date: 'Oct 26, 2024',
    dayOfWeek: 'Sat',
    status: 'upcoming',
    tag: 'Cond',
    durationMinutes: 40,
    estimatedVolumeLbs: 4500,
    activeKcalBurned: 520,
    totalSets: 10,
    intensity: 'Maximal',
    exercises: []
  },
  {
    id: 'wk-sun',
    name: 'Full Restoration Protocol',
    subtitle: 'Thermal contrast, Sauna & Hydration',
    date: 'Oct 27, 2024',
    dayOfWeek: 'Sun',
    status: 'rest',
    tag: 'Rest',
    durationMinutes: 45,
    estimatedVolumeLbs: 0,
    activeKcalBurned: 150,
    totalSets: 0,
    intensity: 'Low',
    exercises: []
  }
];

export const weightHistory: WeightLog[] = [
  { id: 'w-1', date: '2024-09-01', displayDate: 'Sep 1', weight: 188.0 },
  { id: 'w-2', date: '2024-09-08', displayDate: 'Sep 8', weight: 187.4, delta: -0.6 },
  { id: 'w-3', date: '2024-09-15', displayDate: 'Sep 15', weight: 187.0, delta: -0.4 },
  { id: 'w-4', date: '2024-09-22', displayDate: 'Sep 22', weight: 186.8, delta: -0.2 },
  { id: 'w-5', date: '2024-10-01', displayDate: 'Oct 1', weight: 185.9, delta: -0.9 },
  { id: 'w-6', date: '2024-10-08', displayDate: 'Oct 8', weight: 185.6, delta: -0.3 },
  { id: 'w-7', date: '2024-10-15', displayDate: 'Oct 15', weight: 185.2, delta: -0.4 },
  { id: 'w-8', date: '2024-10-18', displayDate: 'Oct 18, 7:15 AM', weight: 185.1, delta: -0.1 },
  { id: 'w-9', date: '2024-10-20', displayDate: 'Oct 20, 8:00 AM', weight: 184.8, delta: -0.3 },
  { id: 'w-10', date: '2024-10-24', displayDate: 'Today, 7:30 AM', weight: 184.2, delta: -0.6 }
];

export const todayNutrition: NutritionDay = {
  date: 'Wednesday, Oct 25',
  caloriesCurrent: 2146,
  caloriesGoal: 2650,
  proteinCurrent: 158,
  proteinGoal: 190,
  carbsCurrent: 241,
  carbsGoal: 310,
  fatCurrent: 62,
  fatGoal: 78,
  meals: [
    {
      id: 'meal-1',
      name: 'Overnight Oats & Chia',
      mealType: 'Breakfast',
      time: '7:00 AM',
      calories: 450,
      proteinGrams: 28,
      carbsGrams: 64,
      fatGrams: 10,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCO2aOUji8MI7bUuwj26AfTLxZx8Ip9z7F407YU-nXKX-EX3Rndjup7zxj_jqMUI9RWcXRpQIzXiRD4uEa9fPCI1Jh_Dre0EVk2mRlFp1Yca8OjGnyIuOso-gdyq0kZKzKynC-lgwz-vW4FK5SCOhel_ey9OI0ws9d4xHr-FZMEUu5T7czomVO8I14xoE1ga0-3SCYVfhmP0SHuSqo13zVr5RsX2yTmrbyQGS5ml1rHSHI6geYRqUNR'
    },
    {
      id: 'meal-2',
      name: 'Whey Protein Isolate Shake',
      mealType: 'Snack',
      time: '10:15 AM',
      calories: 220,
      proteinGrams: 42,
      carbsGrams: 6,
      fatGrams: 3
    },
    {
      id: 'meal-3',
      name: 'Grilled Chicken & Quinoa Bowl',
      mealType: 'Lunch',
      time: '1:30 PM',
      calories: 640,
      proteinGrams: 58,
      carbsGrams: 72,
      fatGrams: 16,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRCHUWyn1EhMU4_AHnt_pmbgv7kS26n_L68ivPYicdSTHYvQMjzvPcJjLssgTVm2gYddv-r43jtRvUeAXG2BTaaYpbDfgbLWGR17ShpjgUlL_4C_phphhkviq2rMmMoAvH7wGlwzrvCLv-E8YxotSh1CMhi_dQHJ9fNuuc0GqfRB3XSDjnWCzXD-p5mbbvWacFdjCyd0Idf8jsN1b7l44KjW_rUOrAPEU-j9fZWg3Dg293--3qmrPW'
    },
    {
      id: 'meal-4',
      name: 'Grass-fed Sirloin with Sweet Potato',
      mealType: 'Dinner',
      time: '6:45 PM',
      calories: 836,
      proteinGrams: 30,
      carbsGrams: 99,
      fatGrams: 33
    }
  ]
};

export const currentRecovery: RecoveryData = {
  recoveryScore: 87,
  statusText: 'PRIME CONDITION',
  recommendationTitle: 'Train normally.',
  recommendationBody: 'Your sleep and HRV are baseline. You are fully recovered to tackle today’s scheduled training load without restriction.',
  sleepScore: 91,
  sleepDuration: '8h 12m',
  sleepQuality: 'Excellent',
  hrvMs: 82,
  hrvBaselineMs: 76,
  restingHrBpm: 48,
  trainingLoad: 84,
  cnsRecoveryPct: 94
};

export const initialChatMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'user',
    text: 'Should I increase my bench weight today?',
    timestamp: 'Today, 08:42 AM'
  },
  {
    id: 'msg-2',
    sender: 'coach',
    text: 'Based on your recent telemetry, yes. You completed 80kg x 8 for all sets during your last macrocycle, holding a stable RPE of 7.5.',
    timestamp: 'Today, 08:42 AM',
    dataCluster: {
      recovery: '94%',
      sleep: '8h 12m',
      suggestedWeight: '82.5kg',
      rpe: '7.5'
    }
  }
];

export const initialApiKeys: ApiKeyRecord[] = [
  {
    id: 'key-1',
    name: 'Production Apple Health Bridge',
    prefix: 'ft_live_7x9...',
    secretMasked: 'ft_sec_live_9201984029102938491823901',
    createdAt: '2024-09-12',
    lastUsedAt: '2 minutes ago',
    scopes: ['read:telemetry', 'write:workouts', 'read:recovery'],
    status: 'active'
  },
  {
    id: 'key-2',
    name: 'Garmin Telemetry Webhook Streamer',
    prefix: 'ft_live_4a1...',
    secretMasked: 'ft_sec_live_4490184019283748291039485',
    createdAt: '2024-10-01',
    lastUsedAt: '14 minutes ago',
    scopes: ['read:telemetry', 'write:telemetry'],
    status: 'active'
  }
];

export const initialOAuthClients: OAuthClient[] = [
  {
    clientId: 'fittrack_strava_sync_01',
    clientName: 'Strava Velocity & Segment Sync',
    redirectUris: ['https://strava.com/oauth/callback/fittrack'],
    grantTypes: ['authorization_code', 'refresh_token'],
    scopes: ['read:telemetry', 'write:workouts'],
    createdAt: '2024-08-14',
    lastActive: '5 mins ago'
  },
  {
    clientId: 'fittrack_whoop_biometrics',
    clientName: 'WHOOP Strain & Recovery Bridge',
    redirectUris: ['https://api.whoop.com/oauth/fittrack-receiver'],
    grantTypes: ['authorization_code'],
    scopes: ['read:recovery', 'read:telemetry'],
    createdAt: '2024-09-20',
    lastActive: '1 hour ago'
  }
];
