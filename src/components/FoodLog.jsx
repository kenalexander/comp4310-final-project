function FoodLog({ entries }) {
  return (
    <div>
      <div className="section-heading">
        <div>
          <h2>Food Log</h2>
          <p>Each entry helps reveal patterns in meals, calories, and macros.</p>
        </div>
      </div>

      <div className="log-list">
        {entries.map((entry) => (
          <article className="log-item" key={entry.id}>
            <div>
              <h3>{entry.name}</h3>
              <p>{entry.servingSize}</p>
            </div>
            <div className="log-metrics">
              <span>{entry.calories} kcal</span>
              <span>{entry.protein}P</span>
              <span>{entry.carbs}C</span>
              <span>{entry.fat}F</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default FoodLog;
