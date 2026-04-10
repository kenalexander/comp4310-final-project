import { useEffect, useMemo, useState } from "react";
import AppFooter from "./components/AppFooter";
import AppHeader from "./components/AppHeader";
import AuthForm from "./components/AuthForm";
import DashboardCards from "./components/DashboardCards";
import FoodEntryForm from "./components/FoodEntryForm";
import FoodLog from "./components/FoodLog";
import GraphsPage from "./components/GraphsPage";
import LandingPage from "./components/LandingPage";
import NutritionChart from "./components/NutritionChart";
import ProfileForm from "./components/ProfileForm";
import {
  buildDailyMacroSeries,
  calculateCalorieRecommendation,
  calculateDailyTotals,
  filterEntriesByDate,
  formatLocalDateKey,
} from "./utils/nutrition";
import {
  addFoodEntry,
  saveProfile,
  seedDemoNutritionData,
  subscribeToFoodEntries,
  subscribeToProfile,
} from "./services/nutritionService";
import {
  loginUser,
  loginWithGoogle,
  logoutUser,
  registerUser,
  subscribeToAuthState,
} from "./services/authService";

const defaultProfile = {
  age: 25,
  heightCm: 175,
  weightKg: 78,
  sex: "male",
  activityLevel: "moderate",
  goal: "lose",
};

function App() {
  const [currentView, setCurrentView] = useState("landing");
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(defaultProfile);
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    return subscribeToAuthState((nextUser) => {
      setUser(nextUser);

      if (!nextUser) {
        setProfile(defaultProfile);
        setEntries([]);
      }
    });
  }, []);

  useEffect(() => {
    if (!user) {
      return () => {};
    }

    const unsubscribeProfile = subscribeToProfile(user.uid, (savedProfile) => {
      setProfile(savedProfile ?? defaultProfile);
    });

    const unsubscribeEntries = subscribeToFoodEntries(user.uid, (savedEntries) => {
      setEntries(savedEntries);
    });

    return () => {
      unsubscribeProfile();
      unsubscribeEntries();
    };
  }, [user]);

  const recommendation = useMemo(
    () => calculateCalorieRecommendation(profile),
    [profile],
  );

  const todayKey = useMemo(() => formatLocalDateKey(new Date()), []);
  const todayEntries = useMemo(
    () => filterEntriesByDate(entries, todayKey),
    [entries, todayKey],
  );
  const totals = useMemo(() => calculateDailyTotals(todayEntries), [todayEntries]);
  const chartData = useMemo(() => buildDailyMacroSeries(entries), [entries]);
  const todayCalories = useMemo(() => {
    return todayEntries.reduce((sum, entry) => sum + entry.calories, 0);
  }, [todayEntries]);

  const handleProfileSave = async (nextProfile) => {
    if (!user) {
      return;
    }

    setProfile(nextProfile);
    await saveProfile(user.uid, nextProfile);
  };

  const handleFoodAdd = async (food) => {
    if (!user) {
      return;
    }

    const nextEntries = [food, ...entries];
    setEntries(nextEntries);
    await addFoodEntry(user.uid, food);
  };

  const handleLoadDemoData = async () => {
    if (!user) {
      return;
    }

    await seedDemoNutritionData(user.uid);
  };

  const handleNavigate = (nextView) => {
    if ((nextView === "dashboard" || nextView === "graphs") && !user) {
      setCurrentView("auth");
      return;
    }

    setCurrentView(nextView);
  };

  const handleLogin = async (email, password) => {
    await loginUser(email, password);
    setCurrentView("dashboard");
  };

  const handleRegister = async (email, password) => {
    await registerUser(email, password);
    setCurrentView("dashboard");
  };

  const handleGoogleLogin = async () => {
    await loginWithGoogle();
    setCurrentView("dashboard");
  };

  const handleLogout = async () => {
    await logoutUser();
    setCurrentView("landing");
  };

  return (
    <div className="app-shell">
      <AppHeader
        currentView={currentView}
        onLoginClick={() => {
          setAuthMode("login");
          setCurrentView("auth");
        }}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        user={user}
      />

      {currentView === "landing" ? (
        <LandingPage onEnterApp={() => handleNavigate("dashboard")} />
      ) : currentView === "auth" ? (
        <AuthForm
          mode={authMode}
          onGoogleSignIn={handleGoogleLogin}
          onSubmit={authMode === "login" ? handleLogin : handleRegister}
          onToggleMode={() =>
            setAuthMode((current) => (current === "login" ? "register" : "login"))
          }
        />
      ) : currentView === "graphs" ? (
        <GraphsPage
          chartData={chartData}
          targetCalories={recommendation.targetCalories}
          todayCalories={todayCalories}
        />
      ) : (
        <>
          <header className="hero">
            <div>
              <p className="eyebrow">Web Health Informatics Project</p>
              <h1>CalorieCore</h1>
              <p className="hero-copy">
                Track meals, understand calorie intake, and build healthier habits
                with a safer, data-informed daily summary.
              </p>
            </div>
          </header>

          <main className="layout-grid">
            <section className="panel">
              <ProfileForm
                onLoadDemoData={handleLoadDemoData}
                profile={profile}
                recommendation={recommendation}
                onSave={handleProfileSave}
              />
            </section>

            <section className="panel">
              <DashboardCards totals={totals} recommendation={recommendation} />
              <NutritionChart totals={totals} recommendation={recommendation} />
            </section>

            <section className="panel">
              <FoodEntryForm onAddFood={handleFoodAdd} />
            </section>

            <section className="panel">
              <FoodLog entries={entries} />
            </section>
          </main>
        </>
      )}

      <AppFooter onNavigate={handleNavigate} user={user} />
    </div>
  );
}

export default App;
