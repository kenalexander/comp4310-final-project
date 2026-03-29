function DailyMacroBarChart({ data }) {
  const maxValue = Math.max(
    ...data.flatMap((day) => [day.protein, day.carbs, day.fat]),
    10,
  );
  const scaleValues = [1, 0.75, 0.5, 0.25, 0].map((ratio) =>
    Math.round(maxValue * ratio),
  );

  return (
    <div className="macro-chart">
      <div className="chart-legend">
        <span className="legend-item">
          <span className="legend-swatch protein-swatch" />
          Protein
        </span>
        <span className="legend-item">
          <span className="legend-swatch carbs-swatch" />
          Carbs
        </span>
        <span className="legend-item">
          <span className="legend-swatch fat-swatch" />
          Fat
        </span>
      </div>

      <div className="macro-chart-frame">
        <div className="macro-scale">
          {scaleValues.map((value) => (
            <span className="macro-scale-label" key={value}>
              {value}g
            </span>
          ))}
        </div>

        <div className="macro-chart-grid">
          {data.map((day) => (
            <div className="macro-day" key={day.dateKey}>
              <p className="macro-day-total">
                {day.protein + day.carbs + day.fat}g total
              </p>
              <div className="macro-bars">
                <div className="macro-bar-group">
                  <span className="macro-bar-value">{day.protein}g</span>
                  <div
                    className="macro-bar protein-bar"
                    style={{ height: `${(day.protein / maxValue) * 100}%` }}
                    title={`Protein: ${day.protein}g`}
                  />
                </div>
                <div className="macro-bar-group">
                  <span className="macro-bar-value">{day.carbs}g</span>
                  <div
                    className="macro-bar carbs-bar"
                    style={{ height: `${(day.carbs / maxValue) * 100}%` }}
                    title={`Carbs: ${day.carbs}g`}
                  />
                </div>
                <div className="macro-bar-group">
                  <span className="macro-bar-value">{day.fat}g</span>
                  <div
                    className="macro-bar fat-bar"
                    style={{ height: `${(day.fat / maxValue) * 100}%` }}
                    title={`Fat: ${day.fat}g`}
                  />
                </div>
              </div>
              <div className="macro-day-meta">
                <p className="macro-day-label">{day.shortLabel}</p>
                <p className="macro-day-subtext">
                  {day.protein}P / {day.carbs}C / {day.fat}F
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DailyMacroBarChart;
