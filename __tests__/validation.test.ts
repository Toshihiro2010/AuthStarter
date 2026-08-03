import {
  validateEmail,
  validateName,
  validatePassword,
} from '../src/utils/validation';

describe('form validation', () => {
  it('accepts valid values', () => {
    expect(validateName('สมชาย')).toBeUndefined();
    expect(validateEmail('user@example.com')).toBeUndefined();
    expect(validatePassword('password123')).toBeUndefined();
  });

  it('rejects invalid values', () => {
    expect(validateName('')).toBeTruthy();
    expect(validateEmail('invalid-email')).toBeTruthy();
    expect(validatePassword('short')).toBeTruthy();
  });
});
