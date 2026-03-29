import { useState } from "react";

const emptyForm = {
  email: "",
  password: "",
};

function AuthForm({ mode, onGoogleSignIn, onSubmit, onToggleMode }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  const isLogin = mode === "login";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await onSubmit(form.email, form.password);
      setForm(emptyForm);
    } catch (submissionError) {
      setError(getFriendlyAuthMessage(submissionError));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setIsGoogleSubmitting(true);

    try {
      await onGoogleSignIn();
    } catch (submissionError) {
      setError(getFriendlyAuthMessage(submissionError));
    } finally {
      setIsGoogleSubmitting(false);
    }
  };

  return (
    <section className="auth-shell">
      <div className="auth-card">
        <p className="eyebrow">Account Access</p>
        <h1>{isLogin ? "Sign in to CalorieCore" : "Create your CalorieCore account"}</h1>
        <p className="auth-copy">
          Save your own nutrition profile, food log, and daily progress with a
          personal account.
        </p>

        <button
          className="google-button"
          disabled={isSubmitting || isGoogleSubmitting}
          onClick={handleGoogleSignIn}
          type="button"
        >
          {isGoogleSubmitting ? "Connecting to Google..." : "Continue with Google"}
        </button>

        <div className="auth-divider">
          <span>or use email</span>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              autoComplete="email"
              name="email"
              onChange={handleChange}
              required
              type="email"
              value={form.email}
            />
          </label>

          <label>
            Password
            <input
              autoComplete={isLogin ? "current-password" : "new-password"}
              minLength="6"
              name="password"
              onChange={handleChange}
              required
              type="password"
              value={form.password}
            />
          </label>

          {error ? <p className="auth-error">{error}</p> : null}

          <button className="primary-button auth-button" disabled={isSubmitting} type="submit">
            {isSubmitting
              ? isLogin
                ? "Signing in..."
                : "Creating account..."
              : isLogin
                ? "Sign In"
                : "Create Account"}
          </button>
        </form>

        <button className="auth-toggle" onClick={onToggleMode} type="button">
          {isLogin
            ? "Need an account? Create one"
            : "Already have an account? Sign in"}
        </button>
      </div>
    </section>
  );
}

function getFriendlyAuthMessage(error) {
  switch (error.code) {
    case "auth/email-already-in-use":
      return "That email is already in use. Try signing in instead.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "That email/password combination was not recognized.";
    case "auth/weak-password":
      return "Use a password with at least 6 characters.";
    case "auth/operation-not-allowed":
      return "Enable Email/Password sign-in in Firebase Authentication first.";
    case "auth/popup-closed-by-user":
      return "The Google sign-in popup was closed before completing sign-in.";
    case "auth/popup-blocked":
      return "Your browser blocked the Google sign-in popup. Allow popups and try again.";
    case "auth/account-exists-with-different-credential":
      return "That email is already tied to another sign-in method.";
    default:
      return "Something went wrong while trying to sign you in.";
  }
}

export default AuthForm;
