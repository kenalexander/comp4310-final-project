function AppHeader({ currentView, onLoginClick, onLogout, onNavigate, user }) {
  const getNavButtonClass = (viewName) =>
    `nav-button${currentView === viewName ? " active" : ""}`;

  return (
    <header className="site-header">
      <button
        className="brand-button"
        onClick={() => onNavigate("landing")}
        type="button"
      >
        <span className="brand-wordmark">CalorieCore</span>
      </button>

      <nav className="site-nav" aria-label="Primary">
        <button
          aria-current={currentView === "landing" ? "page" : undefined}
          className={getNavButtonClass("landing")}
          onClick={() => onNavigate("landing")}
          type="button"
        >
          Home
        </button>
        <button
          aria-current={currentView === "dashboard" ? "page" : undefined}
          className={getNavButtonClass("dashboard")}
          onClick={() => onNavigate("dashboard")}
          type="button"
        >
          Tracker
        </button>
        <button
          aria-current={currentView === "graphs" ? "page" : undefined}
          className={getNavButtonClass("graphs")}
          onClick={() => onNavigate("graphs")}
          type="button"
        >
          Graphs
        </button>
      </nav>

      <div className="header-actions">
        {user ? (
          <>
            <span className="header-user">{user.email}</span>
            <button className="nav-button" onClick={onLogout} type="button">
              Sign Out
            </button>
          </>
        ) : (
          <button
            aria-current={currentView === "auth" ? "page" : undefined}
            className={getNavButtonClass("auth")}
            onClick={onLoginClick}
            type="button"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}

export default AppHeader;
