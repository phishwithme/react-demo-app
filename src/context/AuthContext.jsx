import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { verifyMockLogin } from '../utils/authValidation';

const STORAGE_KEY = 'youbloom_demo_auth';

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.phone === 'string' ? parsed : null;
  } catch {
    return null;
  }
}

function writeStoredUser(user) {
  try {
    if (user) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredUser());

  const login = useCallback((phoneInput) => {
    const result = verifyMockLogin(phoneInput);
    if (!result.ok) {
      return result;
    }

    const authenticatedUser = {
      phone: result.phone,
      loggedInAt: new Date().toISOString(),
    };

    writeStoredUser(authenticatedUser);
    setUser(authenticatedUser);
    return { ok: true, user: authenticatedUser };
  }, []);

  const logout = useCallback(() => {
    writeStoredUser(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

