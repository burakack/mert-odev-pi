// Simple Pi Service - Uses hardcoded Pi digits
import { PI_DIGITS } from '../data/piDigits';

/**
 * Get Pi digits synchronously
 * @returns {string} - Pi digits without decimal point
 */
export function getPiDigitsData() {
  return PI_DIGITS;
}

/**
 * Gets a substring of Pi digits for display with context
 * @param {string} piDigits - All Pi digits
 * @param {number} index - Starting index of the target sequence
 * @param {number} contextLength - Number of digits to show before/after (default: 30)
 * @returns {string} - Substring with context
 */
export function getPiContext(piDigits, index, contextLength = 30) {
  const start = Math.max(0, index - contextLength);
  const end = Math.min(piDigits.length, index + contextLength);
  return piDigits.substring(start, end);
}
