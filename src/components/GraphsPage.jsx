import DailyMacroBarChart from "./DailyMacroBarChart";
import DailyProgressRing from "./DailyProgressRing";
import WeeklyMacroPieChart from "./WeeklyMacroPieChart";

function GraphsPage({ chartData, targetCalories, todayCalories }) {
  const hasData = chartData.some((day) => day.protein || day.carbs || day.fat);
  const totalCalories = chartData.reduce(
    (sum, day) => sum + day.protein * 4 + day.carbs * 4 + day.fat * 9,
    0,
  );
  const totalProtein = chartData.reduce((sum, day) => sum + day.protein, 0);
  const totalCarbs = chartData.reduce((sum, day) => sum + day.carbs, 0);
  const totalFat = chartData.reduce((sum, day) => sum + day.fat, 0);

  return (
    <>
      <header className="hero">
        <div>
          <p className="eyebrow">Nutrition Trends</p>
          <h1>Graphs</h1>
          <p className="hero-copy">
            View a daily macro breakdown across saved meals, with protein,
            carbs, and fat grouped by day.
          </p>
        </div>
      </header>

      <main className="graphs-layout">
        <section className="panel">
          <div className="section-heading">
            <div>
              <h2>Daily Macro Bar Graph</h2>
              <p>
                Current view: last 7 days of saved entries, grouped by day with
                protein, carbs, and fat shown in grams.
              </p>
            </div>
          </div>

          {hasData ? (
            <DailyMacroBarChart data={chartData} />
          ) : (
            <p className="empty-state-copy">
              No saved meal data is available yet. Add some entries in the
              tracker to start seeing daily macro trends here.
            </p>
          )}
        </section>

        <section className="graphs-duo">
          <div className="panel">
            <div className="section-heading">
              <div>
                <h2>Weekly Macro Pie Chart</h2>
                <p>
                  A 7-day breakdown of total protein, carbs, and fat across all
                  saved meals.
                </p>
              </div>
            </div>

            <WeeklyMacroPieChart
              totalCarbs={totalCarbs}
              totalFat={totalFat}
              totalProtein={totalProtein}
            />
          </div>

          <div className="panel">
            <DailyProgressRing
              targetCalories={targetCalories}
              todayCalories={todayCalories}
            />
          </div>
        </section>

        <section className="card-grid">
          <article className="stat-card">
            <p className="metric-label">7-day protein</p>
            <p className="metric-value">{totalProtein} g</p>
          </article>
          <article className="stat-card">
            <p className="metric-label">7-day carbs</p>
            <p className="metric-value">{totalCarbs} g</p>
          </article>
          <article className="stat-card">
            <p className="metric-label">7-day fat</p>
            <p className="metric-value">{totalFat} g</p>
          </article>
          <article className="stat-card">
            <p className="metric-label">7-day calories</p>
            <p className="metric-value">{totalCalories} kcal</p>
          </article>
        </section>
      </main>
    </>
  );
}

export default GraphsPage;
