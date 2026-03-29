function AppFooter({ onNavigate, user }) {
  return (
    <footer className="site-footer">
      <nav aria-label="Footer" className="footer-nav">
        <button className="footer-link" onClick={() => onNavigate("landing")} type="button">
          Home
        </button>
        <button className="footer-link" onClick={() => onNavigate("dashboard")} type="button">
          Tracker
        </button>
        <button className="footer-link" onClick={() => onNavigate("graphs")} type="button">
          Graphs
        </button>
        {!user ? (
          <button className="footer-link" onClick={() => onNavigate("auth")} type="button">
            Sign In
          </button>
        ) : null}
      </nav>
    </footer>
  );
}

export default AppFooter;
