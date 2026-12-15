import { useState } from 'react';
import { FiArrowUpRight, FiEye, FiEyeOff, FiLock, FiPhone } from 'react-icons/fi';
import ForgotPassword from './ForgotPassword';
import { login } from '../../services/authApi';
import './Login.css';

const Login = () => {
  const [screen, setScreen] = useState('login');
  const [mobile, setMobile] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (screen === 'forgot') {
    return (
      <main className="login-page">
        <WelcomePanel />
        <section className="form-panel">
          <div className="form-wrap">
            <ForgotPassword
              mobile={mobile}
              onCancel={() => setScreen('login')}
              onMobileChange={setMobile}
            />
          </div>
        </section>
      </main>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    try {
      await login(mobile, formData.get('password'));
      setMessage('Signed in successfully.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to sign in. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    setMessage('');
    setScreen('forgot');
  };

  return (
    <main className="login-page">
      <WelcomePanel />

      <section className="form-panel">
        <div className="form-wrap">
          <div className="mobile-brand">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span className="brand-name">UPL <span>/</span> ULpara Premier League</span>
          </div>

          <div className="form-heading">
            <p className="form-kicker">WELCOME BACK</p>
            <h2>Sign in to your account</h2>
            <p>Enter your details to get back in the game.</p>
          </div>

          <form
            className="login-form"
            onReset={() => {
              setShowPassword(false);
              setMessage('');
            }}
            onSubmit={handleSubmit}
          >
            <label htmlFor="mobile">Mobile number</label>
            <div className="input-wrap">
              <FiPhone className="input-icon" aria-hidden="true" />
              <input
                autoComplete="tel"
                id="mobile"
                name="mobile"
                placeholder="Enter your mobile number"
                required
                value={mobile}
                onChange={(event) => setMobile(event.target.value)}
                type="tel"
              />
            </div>

            <div className="password-label">
              <label htmlFor="password">Password</label>
              <button className="forgot-button" onClick={handleForgotPassword} type="button">
                Forgot password?
              </button>
            </div>
            <div className="input-wrap">
              <FiLock className="input-icon" aria-hidden="true" />
              <input
                autoComplete="current-password"
                id="password"
                name="password"
                placeholder="Enter your password"
                required
                type={showPassword ? 'text' : 'password'}
              />
              <button
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="password-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                type="button"
              >
                {showPassword ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
              </button>
            </div>

            <div className="form-options">
              <label className="remember-option">
                <input name="remember" type="checkbox" />
                <span>Remember me</span>
              </label>
              <span className="secure-note"><FiLock aria-hidden="true" /> Secure sign in</span>
            </div>

            <button className="submit-button" disabled={isSubmitting} type="submit">
              {isSubmitting ? 'Signing in…' : <>Sign in <FiArrowUpRight aria-hidden="true" /></>}
            </button>
            <button className="reset-button" type="reset">Reset</button>
            <p aria-live="polite" className="form-message">{message}</p>
          </form>

          <p className="help-note">
            Need help accessing your account? <span>Contact your league administrator.</span>
          </p>
          <p className="copyright">© 2025 Ulpara Premier League</p>
        </div>
      </section>
    </main>
  );
};

export default Login;

function WelcomePanel() {
  return (
    <section className="welcome-panel" aria-label="Ulpara Premier League">
      <div className="welcome-content">
        <a className="brand" href="/" aria-label="Ulpara Premier League home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-name">
            UPL<span> / </span>ULPARA PREMIER LEAGUE
          </span>
        </a>

        <div className="welcome-copy">
          <p className="eyebrow"><span /> THE GAME STARTS HERE</p>
          <h1>One league.<br />One community.</h1>
          <p className="welcome-description">
            Your home for match days, team updates, and everything happening across the league.
          </p>
        </div>

        <div className="season-note">
          <span className="season-line" />
          <span>SEASON 2025 <b>·</b> PLAY WITH PRIDE</span>
        </div>
      </div>
      <div className="pitch-lines" aria-hidden="true">
        <span className="pitch-circle" />
        <span className="pitch-center-line" />
        <span className="pitch-corner" />
      </div>
      <div className="welcome-glow" aria-hidden="true" />
    </section>
  );
}
