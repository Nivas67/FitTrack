import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// In-memory Audit Logs store
interface AuditLog {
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

const auditLogs: AuditLog[] = [
  {
    id: 'log-101',
    timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    action: 'MFA_CHALLENGE_SUCCESS',
    category: 'SECURITY',
    severity: 'info',
    user: 'nivasnaidu07@gmail.com',
    ip: '198.51.100.42',
    device: 'Mobile (iOS 17 / iPhone 15 Pro)',
    details: 'Multi-Factor SMS OTP token verified successfully with high trust tier.',
    metadata: { method: 'SMS_OTP', carrier: 'T-Mobile', latencyMs: 142 }
  },
  {
    id: 'log-102',
    timestamp: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
    action: 'OAUTH2_TOKEN_ISSUED',
    category: 'AUTH',
    severity: 'info',
    user: 'nivasnaidu07@gmail.com',
    ip: '198.51.100.42',
    device: 'Mobile (iOS 17 / iPhone 15 Pro)',
    details: 'OAuth2 Bearer Token generated for client [FitTrack-SDK-v1] with scopes: read:telemetry, write:workouts.',
    metadata: { clientId: 'fittrack_app_9921', grantType: 'authorization_code', ttl: 3600 }
  },
  {
    id: 'log-103',
    timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
    action: 'WORKOUT_COMPLETED',
    category: 'WORKOUT',
    severity: 'info',
    user: 'nivasnaidu07@gmail.com',
    ip: '198.51.100.42',
    device: 'Apple Watch Ultra 2 (BLE Sync)',
    details: 'Lower Body Power session synced. Duration: 52m 18s, Volume: 12.4k lbs, New PR: Deadlift 185kg.',
    metadata: { workoutId: 'wk-2023-1024', setsCount: 17, avgHeartRate: 146 }
  },
  {
    id: 'log-104',
    timestamp: new Date(Date.now() - 1000 * 60 * 1).toISOString(),
    action: 'API_KEY_VALIDATED',
    category: 'API',
    severity: 'info',
    user: 'nivasnaidu07@gmail.com',
    ip: '34.120.45.19',
    device: 'Custom Server API Client / cURL',
    details: 'Third-party integration accessed GET /api/v1/telemetry. Rate limit: 998/1000 remaining.',
    metadata: { keyPrefix: 'ft_live_sec_...', endpoint: '/api/v1/telemetry' }
  }
];

// Lazy initialize Gemini API client
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development'
    });
  });

  // Custom API Integration: Live Telemetry
  app.get('/api/v1/telemetry', (req, res) => {
    const authHeader = req.headers.authorization;
    const apiKey = req.headers['x-api-key'] || req.query.api_key;

    // Log this API activity to the audit trail
    auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'API_GET_TELEMETRY',
      category: 'API',
      severity: 'info',
      user: typeof apiKey === 'string' ? `API_KEY_${apiKey.slice(0, 8)}...` : 'nivasnaidu07@gmail.com',
      ip: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
      device: req.headers['user-agent'] || 'API-Client/1.0',
      details: 'Real-time telemetry stream sampled via Custom API integration.'
    });

    const now = Date.now();
    const liveBpm = 135 + Math.floor(Math.sin(now / 5000) * 18);
    const liveWatts = 240 + Math.floor(Math.cos(now / 4000) * 35);

    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      athlete: {
        id: 'ath_9901',
        name: 'Alex Vance',
        currentWeightLbs: 184.2,
        recoveryScore: 87,
        readinessStatus: 'Prime Condition'
      },
      liveMetrics: {
        heartRateBpm: liveBpm,
        powerOutputWatts: liveWatts,
        zone: liveBpm > 145 ? 'Peak' : liveBpm > 125 ? 'Cardio' : 'Aerobic',
        activeCaloriesBurned: 486,
        hrvMs: 82,
        restingHrBpm: 48,
        centralNervousRecovery: 0.94
      },
      sessionTelemetry: {
        currentExercise: 'Barbell Bench Press',
        targetWeightKg: 82.5,
        targetReps: 8,
        rpeEstimate: 7.5,
        volumeLiftedKg: 7850
      },
      rateLimit: {
        limit: 1000,
        remaining: 994,
        resetInSeconds: 3200
      }
    });
  });

  // Custom API Integration: Real-time Analytics & Streaming Summary
  app.get('/api/v1/analytics/realtime', (req, res) => {
    res.json({
      success: true,
      period: 'realtime_30m',
      timestamp: new Date().toISOString(),
      telemetryStream: Array.from({ length: 15 }).map((_, i) => {
        const t = new Date(Date.now() - (14 - i) * 60 * 1000);
        return {
          time: t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          hr: 120 + Math.floor(Math.sin(i / 2) * 35) + Math.floor(Math.random() * 8),
          watts: 200 + Math.floor(Math.cos(i / 2) * 60) + Math.floor(Math.random() * 15),
          cadenceRpm: 85 + Math.floor(Math.sin(i / 3) * 12)
        };
      }),
      heartRateZones: {
        zone1Warmup: { minutes: 5, pct: 10 },
        zone2FatBurn: { minutes: 12, pct: 23 },
        zone3Aerobic: { minutes: 18, pct: 35 },
        zone4Cardio: { minutes: 12, pct: 23 },
        zone5Peak: { minutes: 5, pct: 9 }
      },
      muscleEngagement: {
        chest: 0.45,
        shoulders: 0.35,
        triceps: 0.20
      },
      totalVolumeLiftedLbs: 12400,
      volumeChangePct: 8.4
    });
  });

  // Custom API Integration: OAuth2 Token Simulator Endpoint
  app.post('/api/v1/oauth/token', (req, res) => {
    const { grant_type, client_id, client_secret, code, scope } = req.body || {};

    const accessToken = `ft_tok_live_${Math.random().toString(36).substring(2)}${Date.now().toString(36)}`;
    const refreshToken = `ft_ref_${Math.random().toString(36).substring(2)}`;

    auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'OAUTH2_TOKEN_EXCHANGE',
      category: 'AUTH',
      severity: 'info',
      user: 'nivasnaidu07@gmail.com',
      ip: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
      device: req.headers['user-agent'] || 'OAuth2 Client',
      details: `OAuth2 Token Grant [${grant_type || 'authorization_code'}] issued for client ID: ${client_id || 'fittrack-default-client'}.`,
      metadata: { scope: scope || 'read:telemetry write:workouts read:nutrition', grant_type }
    });

    res.json({
      access_token: accessToken,
      token_type: 'Bearer',
      expires_in: 3600,
      refresh_token: refreshToken,
      scope: scope || 'read:telemetry write:workouts read:nutrition',
      user: {
        id: 'usr_88201',
        email: 'nivasnaidu07@gmail.com',
        mfa_verified: true
      }
    });
  });

  // Custom API: Audit Logs Query & Ingestion
  app.get('/api/v1/audit/logs', (req, res) => {
    const { category, severity, search, limit = '50' } = req.query;
    let filtered = [...auditLogs];

    if (category && category !== 'ALL') {
      filtered = filtered.filter((l) => l.category === category);
    }
    if (severity && severity !== 'ALL') {
      filtered = filtered.filter((l) => l.severity === severity);
    }
    if (search && typeof search === 'string') {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (l) =>
          l.action.toLowerCase().includes(q) ||
          l.details.toLowerCase().includes(q) ||
          l.user.toLowerCase().includes(q)
      );
    }

    res.json({
      success: true,
      total: filtered.length,
      logs: filtered.slice(0, parseInt(limit as string, 10))
    });
  });

  app.post('/api/v1/audit/logs', (req, res) => {
    const { action, category = 'SYSTEM', severity = 'info', details, metadata } = req.body || {};
    const newLog: AuditLog = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      action: action || 'CUSTOM_EVENT',
      category: category,
      severity: severity,
      user: 'nivasnaidu07@gmail.com',
      ip: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
      device: req.headers['user-agent'] || 'FitTrack Web Client',
      details: details || 'Activity recorded via audit logger',
      metadata: metadata || {}
    };
    auditLogs.unshift(newLog);
    // Keep max 200 in memory
    if (auditLogs.length > 200) auditLogs.pop();

    res.json({ success: true, log: newLog });
  });

  // AI FitTrack Coach Chat Endpoint (Gemini API with athletic OS system prompt)
  app.post('/api/coach/chat', async (req, res) => {
    const { message, history, athleteContext } = req.body || {};

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    try {
      const ai = getAIClient();
      if (ai) {
        const systemPrompt = `You are FitTrack Coach, an elite AI strength & conditioning performance coach embedded in the FitTrack Liquid Performance athletic OS.
Current athlete state:
- Current Weight: ${athleteContext?.currentWeight || '184.2 lbs'}
- Recovery Score: ${athleteContext?.recoveryScore || '87% (Prime Condition)'}
- Central Nervous System Recovery: 94%
- Sleep: 8h 12m (Quality: 91% Excellent)
- Resting Heart Rate: 48 bpm, HRV: 82 ms
- Today's workout scheduled: Barbell Bench Press (Last session completed 80kg x 8 sets at RPE 7.5; Target today: 82.5kg x 8)
- Calories remaining: 504 / 2650 kcal (Protein: 158g/190g)

Guidelines:
1. Provide precise, authoritative, concise athletic coaching with technical biomechanics and telemetry awareness.
2. Formulate answers using numbers, RPE, velocity, recovery readiness, and progressive overload rules.
3. Keep answers compact (2-4 concise paragraphs), highlighting key metrics like load, sets, reps, and recovery indicators in bold or structured blocks.
4. When relevant, cite the athlete's exact telemetry data (HRV, Sleep, CNS recovery, bench history).`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: [
            {
              role: 'user',
              parts: [{ text: `${systemPrompt}\n\nUser Question: ${message}` }]
            }
          ]
        });

        const reply = response.text || 'Telemetry synchronized. Continue your scheduled routine.';

        // Log AI coaching interaction in audit trail
        auditLogs.unshift({
          id: `log-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: 'AI_COACH_INTERACTION',
          category: 'SYSTEM',
          severity: 'info',
          user: 'nivasnaidu07@gmail.com',
          ip: (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1',
          device: req.headers['user-agent'] || 'FitTrack Coach Client',
          details: `Athlete queried FitTrack Coach: "${message.slice(0, 60)}..."`,
          metadata: { queryLength: message.length }
        });

        return res.json({
          reply,
          telemetry: {
            recovery: '94%',
            sleep: '8h 12m',
            recommendedWeight: '82.5kg',
            rpeTarget: '7.5'
          }
        });
      }
    } catch (err: unknown) {
      console.warn('Gemini API query fallback triggered:', err instanceof Error ? err.message : String(err));
    }

    // Fallback high-fidelity responses tailored to common athletic prompts
    let reply = `Based on your recent telemetry, yes. You completed 80kg x 8 for all sets during your last macrocycle, holding a stable RPE of 7.5.

Your central nervous system recovery is optimal today (94%). Try 82.5kg for your working sets. Maintain strict eccentric control.`;

    const lower = message.toLowerCase();
    if (lower.includes('calorie') || lower.includes('adjust my calories') || lower.includes('nutrition')) {
      reply = `You have consumed **2,146 / 2,650 kcal** today with **504 kcal remaining**.

Your macro breakdown:
- **Protein**: 158g / 190g (83% met — 32g remaining)
- **Carbs**: 241g / 310g (77% met)
- **Fat**: 62g / 78g (79% met)

Recommended post-session refuel: 30g whey isolate with 40g cluster dextrin or oats to support glycogen replenishment.`;
    } else if (lower.includes('recovery') || lower.includes('why is my recovery')) {
      reply = `Your **Recovery Score is 87% (Prime Condition)**. 

- **Sleep Duration**: 8h 12m (Deep sleep: 1h 45m)
- **HRV (Heart Rate Variability)**: 82 ms (+6ms above 30-day baseline)
- **Resting HR**: 48 bpm

Your autonomic nervous system indicates high parasympathetic tone. You are cleared for maximal training strain today without volume dampening.`;
    } else if (lower.includes('exercise') || lower.includes('suggest an alternate') || lower.includes('alternate')) {
      reply = `For **Barbell Bench Press**, high-recruitment alternatives preserving chest hypertrophy vector:
1. **Dumbbell Flat Press**: 38kg/hand x 8-10 reps (Allows deeper shoulder glenohumeral extension).
2. **Incline Smith Machine Press (30°)**: 75kg x 8 reps (Higher upper clavicular pectoral focus).
3. **Converging Chest Press Machine**: Pin 85kg for strict eccentric tempo (3-1-1).`;
    }

    return res.json({
      reply,
      telemetry: {
        recovery: '94%',
        sleep: '8h 12m',
        recommendedWeight: '82.5kg',
        rpeTarget: '7.5'
      }
    });
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FitTrack server running on http://localhost:${PORT}`);
  });
}

startServer();
