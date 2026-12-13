/**
 * Normalize model-generated SEO metadata and untrusted FAQ arrays before patching source files.
 * @param {unknown} value
 * @param {string} fallback
 * @param {number} minLength
 * @param {number} maxLength
 * @returns {string}
 */
export function normalizeSeoText(value, fallback, minLength, maxLength) {
  const clean = (input) => String(input ?? '').replace(/["\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  const trimToWord = (input) => {
    const normalized = clean(input);
    if (normalized.length <= maxLength) return normalized;
    const truncated = normalized.slice(0, maxLength).trim();
    const lastSpace = truncated.lastIndexOf(' ');
    const result = (lastSpace >= 20 ? truncated.slice(0, lastSpace) : truncated).replace(/[.,;:|\\-]+$/, '').trim();
    return result.length >= minLength ? result : truncated;
  };

  let result = trimToWord(value);
  if (result.length < minLength) result = trimToWord(fallback);
  if (result.length < minLength) {
    result = trimToWord(`${clean(fallback)} Learn more with Nova Tools for clear results.`);
  }
  return result;
}

/**
 * Remove malformed model output before it can be serialized into a TypeScript tool registry.
 * @param {unknown} value
 * @returns {Array<{question: string, answer: string}>}
 */
export function sanitizeFaqItems(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => item && typeof item === 'object' && typeof item.question === 'string' && typeof item.answer === 'string')
    .map((item) => ({ question: item.question.trim(), answer: item.answer.trim() }))
    .filter((item) => item.question.length > 0 && item.answer.length > 0);
}


/**
 * Join existing FAQ source with newly formatted FAQ object literals.
 * Existing arrays commonly end with a trailing comma. Remove that delimiter
 * before joining so the result cannot contain an elision (undefined array slot).
 * @param {string} existingContent
 * @param {string} additionsContent
 * @returns {string}
 */
export function combineFaqArrayContent(existingContent, additionsContent) {
  const stripTrailingCommas = (value) => String(value ?? '').trim().replace(/(?:,\\s*)+$/, '');
  const existing = stripTrailingCommas(existingContent);
  const additions = stripTrailingCommas(additionsContent);
  return [existing, additions].filter(Boolean).join(',\\n');
}
