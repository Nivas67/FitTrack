import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const OnboardingFlow: React.FC = () => {
  const { setCurrentScreen, user, setUser, logAuditAction } = useApp();
  const [step, setStep] = useState(1);
  const [selectedGoal, setSelectedGoal] = useState<string>(user.goal || 'build_muscle');
  const [selectedExp, setSelectedExp] = useState<'beginner' | 'intermediate' | 'advanced'>(
    user.experienceLevel || 'advanced'
  );
  const [targetWeight, setTargetWeight] = useState(user.targetWeightLbs || 178);

  const goalOptions = [
    {
      id: 'build_muscle',
      title: 'Build Muscle',
      desc: 'Focus on hypertrophy and strength gains.',
      icon: 'fitness_center'
    },
    {
      id: 'lose_fat',
      title: 'Lose Fat',
      desc: 'Prioritize calorie deficit and cardiovascular endurance.',
      icon: 'local_fire_department'
    },
    {
      id: 'get_stronger',
      title: 'Get Stronger',
      desc: 'Maximize power output and 1RM lifts.',
      icon: 'weight'
    },
    {
      id: 'athletic_perf',
      title: 'Improve Athletic Performance',
      desc: 'Enhance speed, agility, and overall functional fitness.',
      icon: 'sprint'
    },
    {
      id: 'maintain',
      title: 'Maintain Fitness',
      desc: 'Keep active and sustain your current physical condition.',
      icon: 'monitor_heart'
    }
  ];

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else {
      setUser((prev) => ({
        ...prev,
        goal: selectedGoal as any,
        experienceLevel: selectedExp,
        targetWeightLbs: targetWeight
      }));
      logAuditAction(
        'ONBOARDING_COMPLETED',
        'SYSTEM',
        'info',
        `Athlete customized training goals: ${selectedGoal}, Exp: ${selectedExp}, Target: ${targetWeight} lbs`
      );
      setCurrentScreen('train');
    }
  };

  return (
    <div className="min-h-screen bg-[#0d150e] text-[#dbe5d8] flex flex-col justify-between pt-16 pb-28 px-4 sm:px-8 max-w-2xl mx-auto relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#232c24] via-[#0d150e] to-[#081009] opacity-80 pointer-events-none" />

      <main className="relative z-10 flex-1 flex flex-col justify-center">
        {step === 1 && (
          <div>
            <header className="mb-6 sm:mb-8">
              <p className="text-xs uppercase font-bold tracking-widest text-[#39ff88] mb-2">
                Step 1 of 3
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#dbe5d8] tracking-tight">
                What are you training for?
              </h1>
              <p className="text-sm text-[#bacbb9] mt-1">
                Select your primary goal to personalize your experience.
              </p>
            </header>

            <div className="flex flex-col gap-3">
              {goalOptions.map((opt) => {
                const isActive = selectedGoal === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setSelectedGoal(opt.id)}
                    className={`rounded-2xl p-4 sm:p-5 flex items-start gap-4 text-left transition-all duration-200 active:scale-[0.98] ${
                      isActive
                        ? 'bg-white/12 border-2 border-[#39ff88] shadow-[inset_0_0_20px_rgba(57,255,136,0.2)]'
                        : 'glass-panel hover:bg-white/10'
                    }`}
                  >
                    <div
                      className={`p-2.5 rounded-xl shrink-0 ${
                        isActive
                          ? 'bg-[#39ff88]/20 text-[#39ff88]'
                          : 'bg-white/10 text-[#dbe5d8]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[24px]">
                        {opt.icon}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#dbe5d8] mb-0.5">
                        {opt.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#bacbb9]/80 leading-relaxed">
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <header className="mb-6 sm:mb-8">
              <p className="text-xs uppercase font-bold tracking-widest text-[#39ff88] mb-2">
                Step 2 of 3
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#dbe5d8] tracking-tight">
                Training Experience & Targets
              </h1>
              <p className="text-sm text-[#bacbb9] mt-1">
                Configure your baseline athletic parameters.
              </p>
            </header>

            <div className="space-y-6">
              {/* Experience tier */}
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-3">
                  Experience Level
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['beginner', 'intermediate', 'advanced'] as const).map((tier) => (
                    <button
                      key={tier}
                      onClick={() => setSelectedExp(tier)}
                      className={`p-4 rounded-2xl capitalize text-sm font-semibold transition-all ${
                        selectedExp === tier
                          ? 'bg-[#39ff88]/20 border border-[#39ff88] text-[#39ff88]'
                          : 'glass-panel text-[#bacbb9] hover:bg-white/10'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Weight Slider / Stepper */}
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs uppercase font-bold tracking-widest text-[#bacbb9]">
                    Target Weight
                  </label>
                  <span className="text-xl font-bold text-[#39ff88]">
                    {targetWeight} <span className="text-xs text-[#bacbb9]">lbs</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="120"
                  max="260"
                  step="1"
                  value={targetWeight}
                  onChange={(e) => setTargetWeight(Number(e.target.value))}
                  className="w-full accent-[#39ff88] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#bacbb9]/60 mt-1">
                  <span>120 lbs</span>
                  <span>Current: 184.2 lbs</span>
                  <span>260 lbs</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <header className="mb-6 sm:mb-8">
              <p className="text-xs uppercase font-bold tracking-widest text-[#39ff88] mb-2">
                Step 3 of 3
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#dbe5d8] tracking-tight">
                Biometric & Telemetry Sync
              </h1>
              <p className="text-sm text-[#bacbb9] mt-1">
                Connect external sensor streams and wearable telemetry.
              </p>
            </header>

            <div className="space-y-4">
              <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#00e3fd]/10 flex items-center justify-center text-[#00e3fd]">
                    <span className="material-symbols-outlined">watch</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#dbe5d8]">Apple Watch / WHOOP</h4>
                    <p className="text-xs text-[#bacbb9]">Live heart rate & HRV telemetry</p>
                  </div>
                </div>
                <span className="text-xs text-[#39ff88] font-bold">Connected</span>
              </div>

              <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#39ff88]/10 flex items-center justify-center text-[#39ff88]">
                    <span className="material-symbols-outlined">security</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#dbe5d8]">OAuth2 Audit Encryption</h4>
                    <p className="text-xs text-[#bacbb9]">Continuous cryptographic tamper logs</p>
                  </div>
                </div>
                <span className="text-xs text-[#39ff88] font-bold">Enabled</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Persistent Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 sm:p-6 bg-[#0d150e]/95 backdrop-blur-md border-t border-white/10 z-40 max-w-2xl mx-auto">
        <button
          onClick={handleNext}
          className="w-full h-14 bg-[#39ff88] text-[#003918] font-bold text-lg rounded-full flex items-center justify-center gap-2 hover:bg-[#63ff95] active:scale-98 transition-all shadow-[0_0_20px_rgba(57,255,136,0.3)]"
        >
          <span>{step === 3 ? 'Launch FitTrack OS' : 'Next'}</span>
          <span className="material-symbols-outlined text-[22px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};
