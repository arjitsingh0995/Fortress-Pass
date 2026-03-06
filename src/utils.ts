/**
 * Utility functions for password strength analysis and generation.
 */

export enum StrengthLevel {
  WEAK = 'Weak',
  FAIR = 'Fair',
  GOOD = 'Good',
  STRONG = 'Strong',
  VERY_STRONG = 'Very Strong',
}

export interface StrengthResult {
  score: number; // 0 to 100
  level: StrengthLevel;
  feedback: string[];
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSymbol: boolean;
  length: number;
}

export const checkPasswordStrength = (password: string): StrengthResult => {
  const feedback: string[] = [];
  let score = 0;

  if (!password) {
    return {
      score: 0,
      level: StrengthLevel.WEAK,
      feedback: ['Enter a password to check strength'],
      hasUppercase: false,
      hasLowercase: false,
      hasNumber: false,
      hasSymbol: false,
      length: 0,
    };
  }

  const length = password.length;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  // Length scoring
  if (length >= 8) score += 20;
  if (length >= 12) score += 10;
  if (length >= 16) score += 10;

  // Character variety scoring
  if (hasUppercase) score += 15;
  if (hasLowercase) score += 15;
  if (hasNumber) score += 15;
  if (hasSymbol) score += 15;

  // Deductions for poor patterns
  if (length < 8) feedback.push('Password is too short (minimum 8 characters)');
  if (!hasUppercase) feedback.push('Add uppercase letters');
  if (!hasLowercase) feedback.push('Add lowercase letters');
  if (!hasNumber) feedback.push('Add numbers');
  if (!hasSymbol) feedback.push('Add special characters');

  let level = StrengthLevel.WEAK;
  if (score >= 90) level = StrengthLevel.VERY_STRONG;
  else if (score >= 70) level = StrengthLevel.STRONG;
  else if (score >= 50) level = StrengthLevel.GOOD;
  else if (score >= 30) level = StrengthLevel.FAIR;

  return {
    score,
    level,
    feedback,
    hasUppercase,
    hasLowercase,
    hasNumber,
    hasSymbol,
    length,
  };
};

export const generatePassword = (options: {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
}): string => {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  let charset = '';
  if (options.includeUppercase) charset += uppercase;
  if (options.includeLowercase) charset += lowercase;
  if (options.includeNumbers) charset += numbers;
  if (options.includeSymbols) charset += symbols;

  if (!charset) charset = lowercase; // Fallback

  let password = '';
  const array = new Uint32Array(options.length);
  window.crypto.getRandomValues(array);

  for (let i = 0; i < options.length; i++) {
    password += charset[array[i] % charset.length];
  }

  return password;
};
