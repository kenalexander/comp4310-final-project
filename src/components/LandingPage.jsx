import calorieCoreLogo from "../assets/CalorieCorev3.png";

function LandingPage({ onEnterApp }) {
  return (
    <div className="landing-shell">
      <section className="landing-hero">
        <div className="landing-copy">
          <p className="eyebrow">CalorieCore</p>
          <h1>Track food, calories, and macros with clarity.</h1>
          <p className="landing-lead">
            A simple nutrition tracker focused on healthier habits, daily
            awareness, and safer calorie guidance.
          </p>

          <div className="landing-actions">
            <button className="primary-button" onClick={onEnterApp} type="button">
              Open Tracker
            </button>
          </div>
        </div>

        <div className="landing-logo-wrap">
          <img
            alt="CalorieCore logo"
            className="landing-logo"
            src={calorieCoreLogo}
          />
        </div>
      </section>

      <section className="landing-banner">
        <p className="feature-kicker">Where To Begin</p>
        <p className="landing-banner-copy">
          CalorieCore is built to help users start with awareness first: set a
          profile, understand a safer calorie target, and track meals in a way
          that supports healthier long-term habits.
        </p>
      </section>

      <section className="landing-grid">
        <article className="landing-panel">
          <p className="feature-kicker">Personal Guidance</p>
          <h2>Encourage awareness, not crash dieting.</h2>
          <p>
            The tone and structure focus on building sustainable habits by helping
            users understand what they eat each day rather than simply eating less.
          </p>
        </article>

        <article className="landing-panel accent-panel">
          <p className="feature-kicker">Daily Tracking</p>
          <h2>Log meals with calories and full macro counts.</h2>
          <p>
            Users can enter meals and snacks with serving size, calories,
            protein, carbs, and fats to build a clearer daily nutrition record.
          </p>
        </article>

        <article className="landing-panel">
          <p className="feature-kicker">Calorie Targets</p>
          <h2>Estimate safer intake goals from personal stats.</h2>
          <p>
            CalorieCore uses age, height, weight, activity level, and goals to
            recommend a more reasonable daily target.
          </p>
        </article>

        <article className="landing-panel">
          <p className="feature-kicker">Macro Visibility</p>
          <h2>Keep protein, carbs, and fats in balance.</h2>
          <p>
            The app highlights macro totals so users can look beyond calories and
            understand whether meals are nutritionally balanced.
          </p>
        </article>

        <article className="landing-panel">
          <p className="feature-kicker">Visual Feedback</p>
          <h2>Turn daily intake into easy-to-read summaries.</h2>
          <p>
            Progress bars and dashboard cards help users quickly see how their
            meals compare to recommended daily targets.
          </p>
        </article>

        <article className="landing-panel">
          <p className="feature-kicker">Growth Path</p>
          <h2>Built to expand with history and accounts later.</h2>
          <p>
            The current foundation is ready for future upgrades like sign-in,
            saved user history, and stronger weekly or monthly charts.
          </p>
        </article>
      </section>
    </div>
  );
}

export default LandingPage;
