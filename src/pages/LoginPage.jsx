import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DEMO_PHONE_NUMBER, validatePhoneNumber } from '../utils/authValidation';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (event) => {
    const nextValue = event.target.value;
    setPhone(nextValue);

    if (touched || error) {
      const validationMessage = validatePhoneNumber(nextValue);
      setError(validationMessage || '');
    }
  };

  const handleBlur = () => {
    setTouched(true);
    const validationMessage = validatePhoneNumber(phone);
    setError(validationMessage || '');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched(true);

    const result = login(phone);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    setError('');
    navigate('/', { replace: true });
  };

  const handleUseDemoNumber = () => {
    setPhone(DEMO_PHONE_NUMBER);
    setTouched(false);
    setError('');
  };

  return (
    <main className="login-layout">
      <section className="login-card" aria-labelledby="login-heading">
        <div className="login-card__brand">
          <span className="brand-mark__badge brand-mark__badge--lg">youbloom</span>
        </div>

        <h1 id="login-heading" className="login-card__title">
          Sign in to Directory
        </h1>
        <p className="login-card__subtitle">
          Enter your phone number with country code to continue.
        </p>

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <div className="form-field">
            <label htmlFor="phone-input" className="form-field__label">
              Phone Number
            </label>
            <input
              id="phone-input"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+254712345678"
              value={phone}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'phone-error' : 'phone-hint'}
              className={`form-field__input ${error ? 'form-field__input--error' : ''}`}
            />
            {error ? (
              <p id="phone-error" className="form-field__error" role="alert">
                {error}
              </p>
            ) : (
              <p id="phone-hint" className="form-field__hint">
                Must start with country code <code>+254</code> (demo:{' '}
                <code>{DEMO_PHONE_NUMBER}</code>)
              </p>
            )}
          </div>

          <button type="submit" className="btn btn--primary btn--full">
            Log in
          </button>
        </form>

        <div className="login-card__footer">
          <span>Testing?</span>
          <button
            type="button"
            className="btn-link"
            onClick={handleUseDemoNumber}
          >
            Fill demo number ({DEMO_PHONE_NUMBER})
          </button>
        </div>
      </section>
    </main>
  );
}

