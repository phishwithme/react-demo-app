export const DEMO_PHONE_NUMBER = '+254712345678';

const KENYA_PHONE_REGEX = /^\+254\d{9}$/;

/**
 * Normalizes a phone number string by trimming and removing internal spaces or hyphens.
 */
export function normalizePhoneNumber(value) {
  return String(value || '')
    .trim()
    .replace(/[\s-]+/g, '');
}

/**
 * Validates phone number input for required presence, country code, and format.
 * Returns an error message string, or null when valid.
 */
export function validatePhoneNumber(rawValue) {
  const normalized = normalizePhoneNumber(rawValue);

  if (!normalized) {
    return 'Phone number is required.';
  }

  if (!normalized.startsWith('+254')) {
    return 'Phone number must start with the +254 country code.';
  }

  if (!KENYA_PHONE_REGEX.test(normalized)) {
    return 'Enter a valid phone number (e.g. +254712345678).';
  }

  return null;
}

/**
 * Mock authentication check against the accepted demo phone number.
 */
export function verifyMockLogin(rawValue) {
  const validationError = validatePhoneNumber(rawValue);
  if (validationError) {
    return { ok: false, error: validationError };
  }

  const normalized = normalizePhoneNumber(rawValue);
  if (normalized !== DEMO_PHONE_NUMBER) {
    return {
      ok: false,
      error: `Invalid credentials. Use ${DEMO_PHONE_NUMBER} to log in.`,
    };
  }

  return { ok: true, phone: normalized };
}

