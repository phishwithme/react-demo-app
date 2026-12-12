import {
  DEMO_PHONE_NUMBER,
  validatePhoneNumber,
  verifyMockLogin,
} from '../utils/authValidation';

describe('authValidation', () => {
  test('requires a phone number', () => {
    expect(validatePhoneNumber('')).toBe('Phone number is required.');
    expect(validatePhoneNumber('   ')).toBe('Phone number is required.');
  });

  test('requires the +254 country code', () => {
    expect(validatePhoneNumber('0712345678')).toBe(
      'Phone number must start with the +254 country code.'
    );
    expect(validatePhoneNumber('+12025550123')).toBe(
      'Phone number must start with the +254 country code.'
    );
  });

  test('validates digit count after +254', () => {
    expect(validatePhoneNumber('+2547123')).toBe(
      'Enter a valid phone number (e.g. +254712345678).'
    );
  });

  test('accepts valid mock login number and rejects others', () => {
    expect(verifyMockLogin(DEMO_PHONE_NUMBER)).toEqual({
      ok: true,
      phone: DEMO_PHONE_NUMBER,
    });

    expect(verifyMockLogin('+254 712 345 678')).toEqual({
      ok: true,
      phone: DEMO_PHONE_NUMBER,
    });

    expect(verifyMockLogin('+254700000000')).toEqual({
      ok: false,
      error: `Invalid credentials. Use ${DEMO_PHONE_NUMBER} to log in.`,
    });
  });
});

