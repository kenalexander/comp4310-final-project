function NutritionChart({ totals, recommendation }) {
  const chartRows = [
    {
      label: "Calories",
      value: totals.calories,
      target: recommendation.targetCalories,
      colorClass: "bar-calories",
    },
    {
      label: "Protein",
      value: totals.protein,
      target: recommendation.proteinTarget,
      colorClass: "bar-protein",
    },
    {
      label: "Carbs",
      value: totals.carbs,
      target: recommendation.carbTarget,
      colorClass: "bar-carbs",
    },
    {
      label: "Fat",
      value: totals.fat,
      target: recommendation.fatTarget,
      colorClass: "bar-fat",
    },
  ];

  return (
    <div className="chart-block">
      <div className="section-heading">
        <div>
          <h2>Nutrition Visual</h2>
          <p>Compare your current totals to your suggested daily targets.</p>
        </div>
      </div>

      <div className="chart-stack">
        {chartRows.map((row) => {
          const percent = row.target > 0 ? Math.min((row.value / row.target) * 100, 100) : 0;

          return (
            <div className="chart-row" key={row.label}>
              <div className="chart-row-header">
                <span>{row.label}</span>
                <span>
                  {row.value} / {row.target}
                </span>
              </div>
              <div className="bar-track">
                <div
                  className={`bar-fill ${row.colorClass}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NutritionChart;
