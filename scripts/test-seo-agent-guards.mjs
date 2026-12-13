import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSeoText, sanitizeFaqItems, combineFaqArrayContent } from '../lib/seo-agent/content-guards.mjs';

test('normalizes overlong SEO titles without exceeding the maximum', () => {
  const value = normalizeSeoText('A very useful calculator tool for planning all your monthly loan repayments online | Nova Tools', 'Loan EMI Calculator | Nova Tools', 30, 65);
  assert.ok(value.length >= 30 && value.length <= 65);
});

test('normalizes overlong descriptions without exceeding the maximum', () => {
  const value = normalizeSeoText('Calculate your monthly repayments and interest costs with a detailed breakdown for home, car, and personal loans using a simple online calculator with instant results from Nova Tools.', 'Calculate loan repayments online with Nova Tools and view your monthly costs.', 80, 165);
  assert.ok(value.length >= 80 && value.length <= 165);
});

test('uses a valid fallback when the proposed metadata is too short', () => {
  const value = normalizeSeoText('Short', 'Loan EMI Calculator Online | Nova Tools', 30, 65);
  assert.ok(value.length >= 30 && value.length <= 65);
});

test('filters undefined and malformed FAQ entries while preserving valid entries', () => {
  const faqs = sanitizeFaqItems([
    undefined,
    null,
    { question: '  What does it do?  ', answer: '  It calculates loan EMIs.  ' },
    { question: '', answer: 'Missing question' },
    { question: 'Missing answer?', answer: '  ' },
    { question: 42, answer: 'Wrong question type' },
  ]);
  assert.deepEqual(faqs, [{ question: 'What does it do?', answer: 'It calculates loan EMIs.' }]);
});


test('joins FAQ additions without turning an existing trailing comma into an undefined array slot', () => {
  const existing = '{ question: "Existing?", answer: "Existing answer." },';
  const additions = '{ question: "New?", answer: "New answer." }';
  const combined = combineFaqArrayContent(existing, additions);

  assert.equal(
    combined,
    '{ question: "Existing?", answer: "Existing answer." },\n{ question: "New?", answer: "New answer." }'
  );
  assert.doesNotMatch(combined, /,\\s*,/);
});

test('combines FAQ additions when the original FAQ array is empty', () => {
  assert.equal(
    combineFaqArrayContent('  ', '{ question: "New?", answer: "New answer." }'),
    '{ question: "New?", answer: "New answer." }'
  );
});
