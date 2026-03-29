const activityMultipliers = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
};

const goalAdjustments = {
  lose: -400,
  maintain: 0,
  gain: 250,
};

export function calculateCalorieRecommendation(profile) {
  const { age, heightCm, weightKg, sex, activityLevel, goal } = profile;

  const baseBmr =
    10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "male" ? 5 : -161);
  const maintenanceCalories = Math.round(
    baseBmr * activityMultipliers[activityLevel],
  );
  const targetCalories = Math.max(
    1200,
    Math.round(maintenanceCalories + goalAdjustments[goal]),
  );

  return {
    maintenanceCalories,
    targetCalories,
    proteinTarget: Math.round(weightKg * 1.8),
    carbTarget: Math.round((targetCalories * 0.45) / 4),
    fatTarget: Math.round((targetCalories * 0.25) / 9),
    message:
      goal === "lose"
        ? "This starter uses a moderate deficit to encourage safer, more sustainable progress."
        : goal === "gain"
          ? "Your target adds a modest calorie surplus while keeping macros visible."
          : "Your target focuses on maintaining weight while monitoring balance and consistency.",
  };
}

export function calculateDailyTotals(entries) {
  return entries.reduce(
    (totals, entry) => ({
      calories: totals.calories + entry.calories,
      protein: totals.protein + entry.protein,
      carbs: totals.carbs + entry.carbs,
      fat: totals.fat + entry.fat,
      count: totals.count + 1,
    }),
    {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      count: 0,
    },
  );
}

export function buildDailyMacroSeries(entries, days = 7) {
  const dailyMap = new Map();

  entries.forEach((entry) => {
    const dateKey = entry.entryDate ?? formatDateKey(new Date(entry.createdAt));

    if (!dailyMap.has(dateKey)) {
      dailyMap.set(dateKey, {
        dateKey,
        protein: 0,
        carbs: 0,
        fat: 0,
      });
    }

    const current = dailyMap.get(dateKey);
    current.protein += entry.protein;
    current.carbs += entry.carbs;
    current.fat += entry.fat;
  });

  return Array.from({ length: days }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (days - 1 - index));

    const dateKey = formatDateKey(date);
    const saved = dailyMap.get(dateKey) ?? {
      protein: 0,
      carbs: 0,
      fat: 0,
    };

    return {
      dateKey,
      shortLabel: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      protein: saved.protein,
      carbs: saved.carbs,
      fat: saved.fat,
    };
  });
}

function formatDateKey(date) {
  return date.toISOString().slice(0, 10);
}

export const sampleFoods = [
  {
    id: "1",
    name: "Greek Yogurt Bowl",
    servingSize: "1 bowl",
    entryDate: formatDateKey(new Date()),
    calories: 320,
    protein: 24,
    carbs: 34,
    fat: 10,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Chicken Rice Plate",
    servingSize: "1 plate",
    entryDate: formatDateKey(new Date()),
    calories: 540,
    protein: 42,
    carbs: 51,
    fat: 16,
    createdAt: new Date().toISOString(),
  },
];
