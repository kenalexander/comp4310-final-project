function DailyProgressRing({ targetCalories, todayCalories }) {
  const safeTarget = Math.max(targetCalories, 1);
  const progress = Math.min(todayCalories / safeTarget, 1);
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);
  const remaining = Math.max(targetCalories - todayCalories, 0);

  return (
    <div className="progress-ring-card">
      <div className="section-heading compact-heading">
        <div>
          <h2>Daily Calorie Progress</h2>
          <p>Today compared to your current calorie target.</p>
        </div>
      </div>

      <div className="progress-ring-wrap">
        <svg
          aria-label="Daily calorie progress ring"
          className="progress-ring"
          viewBox="0 0 180 180"
        >
          <circle
            cx="90"
            cy="90"
            fill="none"
            r={radius}
            stroke="rgba(123, 135, 148, 0.18)"
            strokeWidth="16"
          />
          <circle
            cx="90"
            cy="90"
            fill="none"
            r={radius}
            stroke="url(#progressGradient)"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            strokeWidth="16"
            transform="rotate(-90 90 90)"
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#dc6b38" />
              <stop offset="100%" stopColor="#f0a24c" />
            </linearGradient>
          </defs>
          <text className="progress-ring-value" textAnchor="middle" x="90" y="84">
            {todayCalories}
          </text>
          <text className="progress-ring-label" textAnchor="middle" x="90" y="105">
            of {targetCalories} kcal
          </text>
        </svg>
      </div>

      <div className="progress-ring-metrics">
        <p className="progress-ring-copy">
          {Math.round(progress * 100)}% of your target reached today
        </p>
        <p className="progress-ring-copy">
          {remaining} kcal remaining
        </p>
      </div>
    </div>
  );
}

export default DailyProgressRing;
