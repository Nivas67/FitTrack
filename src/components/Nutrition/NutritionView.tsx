import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const NutritionView: React.FC = () => {
  const { nutrition, addMeal, updateNutritionGoals } = useApp();
  const [addMealModalOpen, setAddMealModalOpen] = useState(false);
  const [adjustGoalsModalOpen, setAdjustGoalsModalOpen] = useState(false);

  // New Meal Form State
  const [mealName, setMealName] = useState('');
  const [mealCalories, setMealCalories] = useState(450);
  const [mealProtein, setMealProtein] = useState(35);
  const [mealCarbs, setMealCarbs] = useState(40);
  const [mealFat, setMealFat] = useState(12);
  const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('lunch');

  // Adjust Goals State
  const [goalCal, setGoalCal] = useState(nutrition.caloriesGoal);
  const [goalP, setGoalP] = useState(nutrition.proteinGoal);
  const [goalC, setGoalC] = useState(nutrition.carbsGoal);
  const [goalF, setGoalF] = useState(nutrition.fatGoal);

  const caloriesRemaining = Math.max(0, nutrition.caloriesGoal - nutrition.caloriesCurrent);
  const caloriePercent = Math.min(100, Math.round((nutrition.caloriesCurrent / nutrition.caloriesGoal) * 100));

  const handleSaveMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName.trim()) return;

    addMeal({
      name: mealName,
      mealType,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      calories: Number(mealCalories),
      proteinGrams: Number(mealProtein),
      carbsGrams: Number(mealCarbs),
      fatGrams: Number(mealFat),
      imageUrl:
        mealType === 'breakfast'
          ? 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300&q=80'
          : mealType === 'snack'
          ? 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=300&q=80'
          : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&q=80'
    });

    setMealName('');
    setAddMealModalOpen(false);
  };

  const handleSaveGoals = (e: React.FormEvent) => {
    e.preventDefault();
    updateNutritionGoals(Number(goalCal), Number(goalP), Number(goalC), Number(goalF));
    setAdjustGoalsModalOpen(false);
  };

  return (
    <div className="pt-20 pb-28 md:pb-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#dbe5d8]">
            Nutrition & Fuel
          </h1>
          <p className="text-xs sm:text-sm text-[#bacbb9] mt-0.5">
            Target: {nutrition.caloriesGoal.toLocaleString()} kcal (Hypertrophy Engine)
          </p>
        </div>

        <div className="flex gap-2 self-start sm:self-auto">
          <button
            onClick={() => setAdjustGoalsModalOpen(true)}
            className="h-11 px-4 glass-panel rounded-xl text-xs font-semibold text-[#bacbb9] hover:text-white transition-colors"
          >
            Adjust Goals
          </button>
          <button
            onClick={() => setAddMealModalOpen(true)}
            className="h-11 px-5 bg-[#39ff88] text-[#003918] font-bold text-xs rounded-xl flex items-center gap-2 hover:bg-[#63ff95] active:scale-95 transition-all shadow-[0_0_20px_rgba(57,255,136,0.3)]"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>LOG MEAL</span>
          </button>
        </div>
      </div>

      {/* Main Energy Meter Card */}
      <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Circular Donut Calorie Meter */}
          <div className="col-span-1 md:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  className="text-white/10"
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="42"
                  stroke="currentColor"
                  strokeWidth="8"
                />
                <circle
                  className="text-[#39ff88] transition-all duration-700 drop-shadow-[0_0_10px_rgba(57,255,136,0.5)]"
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="42"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="8"
                  strokeDasharray="264"
                  strokeDashoffset={Math.max(0, 264 - (caloriePercent / 100) * 264)}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-3xl font-extrabold text-[#dbe5d8]">
                  {caloriesRemaining}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#39ff88]">
                  kcal remaining
                </span>
                <span className="text-[11px] text-[#bacbb9]/70 mt-0.5">
                  of {nutrition.caloriesGoal}
                </span>
              </div>
            </div>
          </div>

          {/* Macro Progress Bars */}
          <div className="col-span-1 md:col-span-7 space-y-4">
            {/* Protein */}
            <div className="glass-panel rounded-2xl p-4 bg-black/20">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#dbe5d8]">
                  Protein
                </span>
                <span className="text-xs font-mono font-bold text-[#39ff88]">
                  {nutrition.proteinCurrent} / {nutrition.proteinGoal}g
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#39ff88] rounded-full transition-all duration-500 shadow-[0_0_8px_#39ff88]"
                  style={{
                    width: `${Math.min(100, (nutrition.proteinCurrent / nutrition.proteinGoal) * 100)}%`
                  }}
                />
              </div>
            </div>

            {/* Carbs */}
            <div className="glass-panel rounded-2xl p-4 bg-black/20">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#dbe5d8]">
                  Carbs
                </span>
                <span className="text-xs font-mono font-bold text-[#00e3fd]">
                  {nutrition.carbsCurrent} / {nutrition.carbsGoal}g
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#00e3fd] rounded-full transition-all duration-500 shadow-[0_0_8px_#00e3fd]"
                  style={{
                    width: `${Math.min(100, (nutrition.carbsCurrent / nutrition.carbsGoal) * 100)}%`
                  }}
                />
              </div>
            </div>

            {/* Fat */}
            <div className="glass-panel rounded-2xl p-4 bg-black/20">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#dbe5d8]">
                  Fats
                </span>
                <span className="text-xs font-mono font-bold text-[#ffdc84]">
                  {nutrition.fatCurrent} / {nutrition.fatGoal}g
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#ffdc84] rounded-full transition-all duration-500 shadow-[0_0_8px_#ffdc84]"
                  style={{
                    width: `${Math.min(100, (nutrition.fatCurrent / nutrition.fatGoal) * 100)}%`
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meals Logged Today */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[#bacbb9]">
          Logged Today
        </h2>

        <div className="space-y-3">
          {nutrition.meals.map((meal) => (
            <div
              key={meal.id}
              className="glass-panel rounded-2xl p-4 flex items-center justify-between hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#151e16] border border-white/10 shrink-0">
                  <img src={meal.imageUrl} alt={meal.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-[#dbe5d8]">{meal.name}</h4>
                  <div className="flex items-center gap-2 mt-1 text-xs text-[#bacbb9]">
                    <span className="capitalize">{meal.mealType}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span>{meal.time}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="text-[#39ff88] font-mono">{meal.proteinGrams}g P</span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="text-base font-bold text-[#dbe5d8] font-mono">
                  {meal.calories}
                </span>
                <span className="text-xs text-[#bacbb9] block">kcal</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Meal Modal */}
      {addMealModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setAddMealModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-[#151e16] border border-white/15 rounded-3xl p-6 z-10">
            <h3 className="text-xl font-bold text-[#dbe5d8] mb-4">Log Food Entry</h3>

            <form onSubmit={handleSaveMeal} className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                  Meal Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Grilled Chicken & Jasmine Rice"
                  value={mealName}
                  onChange={(e) => setMealName(e.target.value)}
                  className="w-full h-12 glass-input rounded-xl px-4 text-sm text-[#dbe5d8] outline-none"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                  Meal Type
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setMealType(t)}
                      className={`h-10 rounded-xl capitalize text-xs font-semibold ${
                        mealType === t
                          ? 'bg-[#39ff88] text-[#003918]'
                          : 'glass-panel text-[#bacbb9]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                    Calories (kcal)
                  </label>
                  <input
                    type="number"
                    value={mealCalories}
                    onChange={(e) => setMealCalories(Number(e.target.value))}
                    className="w-full h-11 glass-input rounded-xl px-4 text-sm text-[#dbe5d8] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                    Protein (g)
                  </label>
                  <input
                    type="number"
                    value={mealProtein}
                    onChange={(e) => setMealProtein(Number(e.target.value))}
                    className="w-full h-11 glass-input rounded-xl px-4 text-sm text-[#39ff88] outline-none font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                    Carbs (g)
                  </label>
                  <input
                    type="number"
                    value={mealCarbs}
                    onChange={(e) => setMealCarbs(Number(e.target.value))}
                    className="w-full h-11 glass-input rounded-xl px-4 text-sm text-[#00e3fd] outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                    Fat (g)
                  </label>
                  <input
                    type="number"
                    value={mealFat}
                    onChange={(e) => setMealFat(Number(e.target.value))}
                    className="w-full h-11 glass-input rounded-xl px-4 text-sm text-[#ffdc84] outline-none font-bold"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAddMealModalOpen(false)}
                  className="w-1/2 h-12 glass-panel rounded-xl text-sm font-semibold text-[#bacbb9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 h-12 bg-[#39ff88] text-[#003918] rounded-xl text-sm font-bold shadow-[0_0_15px_rgba(57,255,136,0.3)]"
                >
                  Log Food
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Adjust Goals Modal */}
      {adjustGoalsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setAdjustGoalsModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-[#151e16] border border-white/15 rounded-3xl p-6 z-10">
            <h3 className="text-xl font-bold text-[#dbe5d8] mb-4">Set Nutrition Targets</h3>

            <form onSubmit={handleSaveGoals} className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                  Daily Calorie Target (kcal)
                </label>
                <input
                  type="number"
                  value={goalCal}
                  onChange={(e) => setGoalCal(Number(e.target.value))}
                  className="w-full h-12 glass-input rounded-xl px-4 text-base text-[#dbe5d8] outline-none font-bold"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#bacbb9] mb-1">
                    Protein (g)
                  </label>
                  <input
                    type="number"
                    value={goalP}
                    onChange={(e) => setGoalP(Number(e.target.value))}
                    className="w-full h-11 glass-input rounded-xl px-3 text-sm text-[#39ff88] outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#bacbb9] mb-1">
                    Carbs (g)
                  </label>
                  <input
                    type="number"
                    value={goalC}
                    onChange={(e) => setGoalC(Number(e.target.value))}
                    className="w-full h-11 glass-input rounded-xl px-3 text-sm text-[#00e3fd] outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#bacbb9] mb-1">
                    Fat (g)
                  </label>
                  <input
                    type="number"
                    value={goalF}
                    onChange={(e) => setGoalF(Number(e.target.value))}
                    className="w-full h-11 glass-input rounded-xl px-3 text-sm text-[#ffdc84] outline-none font-bold"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAdjustGoalsModalOpen(false)}
                  className="w-1/2 h-12 glass-panel rounded-xl text-sm font-semibold text-[#bacbb9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 h-12 bg-[#39ff88] text-[#003918] rounded-xl text-sm font-bold shadow-[0_0_15px_rgba(57,255,136,0.3)]"
                >
                  Save Goals
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
