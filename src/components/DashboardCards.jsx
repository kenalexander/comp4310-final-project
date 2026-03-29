function DashboardCards({ totals, recommendation }) {
  const caloriesRemaining = recommendation.targetCalories - totals.calories;

  const cards = [
    {
      label: "Calories eaten",
      value: `${totals.calories} kcal`,
    },
    {
      label: "Remaining today",
      value: `${caloriesRemaining} kcal`,
    },
    {
      label: "Protein",
      value: `${totals.protein} g`,
    },
    {
      label: "Meals logged",
      value: totals.count,
    },
  ];

  return (
    <div>
      <div className="section-heading">
        <div>
          <h2>Daily Snapshot</h2>
          <p>A quick look at how today compares to your current target.</p>
        </div>
      </div>

      <div className="card-grid">
        {cards.map((card) => (
          <article className="stat-card" key={card.label}>
            <p className="metric-label">{card.label}</p>
            <p className="metric-value">{card.value}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default DashboardCards;
