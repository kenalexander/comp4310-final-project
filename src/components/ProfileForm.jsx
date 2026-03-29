import { useEffect, useState } from "react";

function ProfileForm({ onLoadDemoData, profile, recommendation, onSave }) {
  const [formState, setFormState] = useState(profile);

  useEffect(() => {
    setFormState(profile);
  }, [profile]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({
      ...current,
      [name]:
        name === "age" || name === "heightCm" || name === "weightKg"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSave(formState);
  };

  return (
    <div>
      <div className="section-heading">
        <div>
          <h2>Profile & Calorie Guidance</h2>
          <p>Estimate a safe daily intake based on your current stats and goal.</p>
        </div>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Age
          <input
            min="10"
            name="age"
            onChange={handleChange}
            type="number"
            value={formState.age}
          />
        </label>

        <label>
          Height (cm)
          <input
            min="100"
            name="heightCm"
            onChange={handleChange}
            type="number"
            value={formState.heightCm}
          />
        </label>

        <label>
          Weight (kg)
          <input
            min="30"
            name="weightKg"
            onChange={handleChange}
            type="number"
            value={formState.weightKg}
          />
        </label>

        <label>
          Sex
          <select name="sex" onChange={handleChange} value={formState.sex}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </label>

        <label>
          Activity
          <select
            name="activityLevel"
            onChange={handleChange}
            value={formState.activityLevel}
          >
            <option value="sedentary">Sedentary</option>
            <option value="light">Light</option>
            <option value="moderate">Moderate</option>
            <option value="active">Active</option>
          </select>
        </label>

        <label>
          Goal
          <select name="goal" onChange={handleChange} value={formState.goal}>
            <option value="lose">Lose weight</option>
            <option value="maintain">Maintain</option>
            <option value="gain">Gain weight</option>
          </select>
        </label>

        <div className="form-actions full-width">
          <button className="primary-button" type="submit">
            Save Profile
          </button>
          <button className="secondary-action-button" onClick={onLoadDemoData} type="button">
            Load Demo Data
          </button>
        </div>
      </form>

      <div className="recommendation-card">
        <p className="metric-label">Suggested Daily Calories</p>
        <p className="metric-value">{recommendation.targetCalories} kcal</p>
        <p className="helper-copy">
          Estimated maintenance: {recommendation.maintenanceCalories} kcal
        </p>
        <p className="helper-copy">{recommendation.message}</p>
      </div>
    </div>
  );
}

export default ProfileForm;
