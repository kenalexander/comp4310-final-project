import {
  collection,
  doc,
  onSnapshot,
  query,
  setDoc,
  writeBatch,
  where,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { formatLocalDateKey } from "../utils/nutrition";

export async function saveProfile(userId, profile) {
  if (!db) {
    return;
  }

  await setDoc(doc(db, "profiles", userId), profile, { merge: true });
}

export async function addFoodEntry(userId, food) {
  if (!db) {
    return;
  }

  await setDoc(doc(db, "foodEntries", food.id), {
    ...food,
    userId,
  });
}

export async function seedDemoNutritionData(userId) {
  if (!db) {
    return;
  }

  const batch = writeBatch(db);

  const demoProfile = {
    age: 24,
    heightCm: 170,
    weightKg: 72,
    sex: "male",
    activityLevel: "moderate",
    goal: "maintain",
  };

  batch.set(doc(db, "profiles", userId), demoProfile, { merge: true });

  const demoEntries = buildDemoEntries(userId);
  demoEntries.forEach((entry) => {
    batch.set(doc(db, "foodEntries", entry.id), entry);
  });

  await batch.commit();
}

export function subscribeToProfile(userId, callback) {
  if (!db) {
    return () => {};
  }

  return onSnapshot(doc(db, "profiles", userId), (snapshot) => {
    callback(snapshot.exists() ? snapshot.data() : null);
  });
}

function buildDemoEntries(userId) {
  const offsets = [6, 5, 4, 3, 2, 1, 0];
  const templates = [
    {
      name: "Greek Yogurt Bowl",
      servingSize: "1 bowl",
      calories: 320,
      protein: 24,
      carbs: 34,
      fat: 10,
    },
    {
      name: "Chicken Rice Plate",
      servingSize: "1 plate",
      calories: 540,
      protein: 42,
      carbs: 51,
      fat: 16,
    },
    {
      name: "Salmon and Potatoes",
      servingSize: "1 dinner plate",
      calories: 610,
      protein: 39,
      carbs: 45,
      fat: 24,
    },
    {
      name: "Oatmeal with Banana",
      servingSize: "1 bowl",
      calories: 290,
      protein: 11,
      carbs: 49,
      fat: 6,
    },
  ];

  return offsets.flatMap((offset, index) => {
    const mealDate = new Date();
    mealDate.setHours(12, 0, 0, 0);
    mealDate.setDate(mealDate.getDate() - offset);

    const dateKey = formatLocalDateKey(mealDate);
    const firstTemplate = templates[index % templates.length];
    const secondTemplate = templates[(index + 1) % templates.length];

    return [firstTemplate, secondTemplate].map((template, mealIndex) => ({
      id: `${userId}-demo-${dateKey}-${mealIndex}`,
      userId,
      ...template,
      entryDate: dateKey,
      createdAt: new Date(mealDate.getTime() + mealIndex * 60 * 60 * 1000).toISOString(),
    }));
  });
}

export function subscribeToFoodEntries(userId, callback) {
  if (!db) {
    return () => {};
  }

  const foodQuery = query(
    collection(db, "foodEntries"),
    where("userId", "==", userId),
  );

  return onSnapshot(foodQuery, (snapshot) => {
    const entries = snapshot.docs
      .map((entry) => entry.data())
      .sort((left, right) => {
        const leftDate = left.entryDate ?? left.createdAt.slice(0, 10);
        const rightDate = right.entryDate ?? right.createdAt.slice(0, 10);

        if (leftDate !== rightDate) {
          return rightDate.localeCompare(leftDate);
        }

        return right.createdAt.localeCompare(left.createdAt);
      });
    callback(entries);
  });
}
