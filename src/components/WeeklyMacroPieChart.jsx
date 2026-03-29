function WeeklyMacroPieChart({ totalProtein, totalCarbs, totalFat }) {
  const slices = [
    { label: "Protein", value: totalProtein, color: "#2f7f6f" },
    { label: "Carbs", value: totalCarbs, color: "#6d8f2c" },
    { label: "Fat", value: totalFat, color: "#8a5a9e" },
  ];

  const total = slices.reduce((sum, slice) => sum + slice.value, 0);

  if (total === 0) {
    return <p className="empty-state-copy">No weekly macro totals are available yet.</p>;
  }

  let runningRatio = 0;
  const radius = 72;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="pie-chart-layout">
      <div className="pie-chart-wrap">
        <svg
          aria-label="Weekly macro pie chart"
          className="pie-chart"
          viewBox="0 0 180 180"
        >
          <circle
            cx="90"
            cy="90"
            fill="none"
            r={radius}
            stroke="rgba(123, 135, 148, 0.15)"
            strokeWidth="30"
          />
          {slices.map((slice) => {
            const ratio = slice.value / total;
            const dashArray = `${ratio * circumference} ${circumference}`;
            const dashOffset = -runningRatio * circumference;
            runningRatio += ratio;

            return (
              <circle
                cx="90"
                cy="90"
                fill="none"
                key={slice.label}
                r={radius}
                stroke={slice.color}
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                strokeLinecap="butt"
                strokeWidth="30"
                transform="rotate(-90 90 90)"
              />
            );
          })}
          <circle cx="90" cy="90" fill="white" r="47" />
          <text className="pie-total-label" textAnchor="middle" x="90" y="84">
            7-day
          </text>
          <text className="pie-total-value" textAnchor="middle" x="90" y="104">
            {total}g
          </text>
        </svg>
      </div>

      <div className="pie-legend">
        {slices.map((slice) => {
          const percentage = Math.round((slice.value / total) * 100);

          return (
            <div className="pie-legend-item" key={slice.label}>
              <span
                className="legend-swatch"
                style={{ background: slice.color }}
              />
              <div className="pie-legend-copy">
                <p className="pie-legend-label">{slice.label}</p>
                <p className="pie-legend-value">
                  {slice.value}g • {percentage}%
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default WeeklyMacroPieChart;
