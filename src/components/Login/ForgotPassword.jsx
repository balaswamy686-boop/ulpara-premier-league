import { useState } from 'react';
import { FiArrowLeft, FiLock, FiPhone, FiShield } from 'react-icons/fi';
import { resetPassword, sendPasswordResetOtp } from '../../services/authApi';
import './ForgotPassword.css';

const ForgotPassword = ({ mobile, onCancel, onMobileChange }) => {
  const [message, setMessage] = useState('');
  const [developmentOtp, setDevelopmentOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSendOtp = async () => {
    setMessage('');
    setDevelopmentOtp('');
    setIsSubmitting(true);
    try {
      const result = await sendPasswordResetOtp(mobile);
      setMessage(result?.message || 'OTP sent. Check your mobile phone.');
      if (import.meta.env.DEV && result?.developmentOtp) {
        setDevelopmentOtp(String(result.developmentOtp));
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to send OTP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newPassword = formData.get('newPassword');
    const confirmPassword = formData.get('confirmPassword');
    const otp = formData.get('otp');

    if (newPassword !== confirmPassword) {
      setMessage('Your new password and confirmation do not match.');
      return;
    }

    setMessage('');
    setIsSubmitting(true);
    try {
      const result = await resetPassword(mobile, otp, newPassword);
      setMessage(result?.message || 'Password reset successfully.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to reset password. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="mobile-brand">
        <span className="brand-mark" aria-hidden="true"><span /></span>
        <span className="brand-name">UPL <span>/</span> ULpara Premier League</span>
      </div>

      <div className="form-heading">
        <p className="form-kicker">ACCOUNT RECOVERY</p>
        <h2>Reset your password</h2>
        <p>Request a code, then submit it with your new password.</p>
      </div>

      <form className="login-form recovery-form" onSubmit={handleReset}>
        <div className="recovery-mobile-row">
          <div className="recovery-field">
            <label htmlFor="recovery-mobile">Mobile number</label>
            <div className="input-wrap">
              <FiPhone className="input-icon" aria-hidden="true" />
              <input
                autoComplete="tel"
                id="recovery-mobile"
                name="mobile"
                onChange={(event) => onMobileChange(event.target.value)}
                placeholder="Enter your mobile number"
                required
                type="tel"
                value={mobile}
              />
            </div>
          </div>
          <button
            className="send-otp-button"
            disabled={!mobile.trim() || isSubmitting}
            onClick={handleSendOtp}
            type="button"
          >
            Send OTP
          </button>
        </div>

        <div className="recovery-otp-row">
          <div className="recovery-field">
            <label htmlFor="otp">One-time password (OTP)</label>
            <div className="input-wrap">
              <FiShield className="input-icon" aria-hidden="true" />
              <input
                autoComplete="one-time-code"
                id="otp"
                inputMode="numeric"
                name="otp"
                placeholder="Enter OTP"
                required
                type="text"
              />
            </div>
          </div>
        </div>

        <label htmlFor="new-password">New password</label>
        <div className="input-wrap">
          <FiLock className="input-icon" aria-hidden="true" />
          <input
            autoComplete="new-password"
            id="new-password"
            minLength="8"
            name="newPassword"
            placeholder="At least 8 characters"
            required
            type="password"
          />
        </div>

        <label htmlFor="confirm-password">Confirm password</label>
        <div className="input-wrap">
          <FiLock className="input-icon" aria-hidden="true" />
          <input
            autoComplete="new-password"
            id="confirm-password"
            minLength="8"
            name="confirmPassword"
            placeholder="Enter your new password again"
            required
            type="password"
          />
        </div>

        <div className="recovery-actions">
          <button className="submit-button recovery-submit" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Resetting…' : 'Reset password'}
          </button>
          <button className="cancel-button" onClick={onCancel} type="button">
            <FiArrowLeft aria-hidden="true" /> Cancel
          </button>
        </div>
        <p aria-live="polite" className="form-message recovery-message">{message}</p>
        {developmentOtp && (
          <p className="form-message recovery-message">
            Development OTP: <strong>{developmentOtp}</strong>
          </p>
        )}
      </form>

      <p className="copyright">© 2025 Ulpara Premier League</p>
    </>
  );
};

export default ForgotPassword;
