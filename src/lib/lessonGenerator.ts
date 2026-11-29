import type { Lesson } from '../types';

const fillerPatterns = [
  /\b(in conclusion|to summarize|overall|basically|actually|really|very)\b/gi,
  /\b(it is important to note that|it should be noted that)\b/gi
];

const complexWordMap: Record<string, string> = {
  utilize: 'use',
  demonstrates: 'shows',
  demonstrate: 'show',
  approximately: 'about',
  consequently: 'so',
  therefore: 'so',
  nevertheless: 'still',
  facilitate: 'help',
  facilitates: 'helps',
  obtain: 'get',
  sufficient: 'enough',
  numerous: 'many',
  individuals: 'people',
  indicates: 'shows',
  indicate: 'show',
  concept: 'idea',
  methodology: 'method',
  significant: 'important',
  essential: 'needed',
  primarily: 'mostly'
};

function normalizeWhitespace(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function splitSentences(text: string): string[] {
  const normalized = normalizeWhitespace(text);
  const matches = normalized.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [];
  return matches.map((s) => s.trim()).filter(Boolean);
}

function wordCount(text: string): number {
  return (text.toLowerCase().match(/[a-z0-9']+/g) ?? []).length;
}

function scoreSentence(sentence: string, index: number): number {
  const words = wordCount(sentence);
  let score = 0;
  if (words >= 8 && words <= 28) score += 4;
  if (index === 0) score += 2;
  if (/\b(because|means|helps|shows|important|key|main|causes|leads to|allows|can|when|if)\b/i.test(sentence)) score += 3;
  if (/\b(for example|such as|including)\b/i.test(sentence)) score += 1;
  score -= Math.max(0, words - 32) * 0.2;
  return score;
}

function chooseKeySentence(sentences: string[]): string {
  if (sentences.length === 0) return '';
  return sentences
    .map((sentence, index) => ({ sentence, score: scoreSentence(sentence, index) }))
    .sort((a, b) => b.score - a.score)[0].sentence;
}

function trimToWords(text: string, maxWords: number): string {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return text;
  return `${words.slice(0, maxWords).join(' ')}…`;
}

function cleanSentence(text: string): string {
  let cleaned = normalizeWhitespace(text);
  for (const pattern of fillerPatterns) cleaned = cleaned.replace(pattern, '');
  cleaned = cleaned.replace(/\s+,/g, ',').replace(/\s+/g, ' ').trim();
  return cleaned.replace(/^[,;:\-\s]+/, '');
}

function simplifyWords(text: string): string {
  return text.replace(/\b[a-zA-Z]+\b/g, (word) => {
    const lower = word.toLowerCase();
    const replacement = complexWordMap[lower];
    if (!replacement) return word;
    return word[0] === word[0].toUpperCase()
      ? replacement.charAt(0).toUpperCase() + replacement.slice(1)
      : replacement;
  });
}

function ensurePeriod(text: string): string {
  if (!text) return text;
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

function makeSummary(sourceText: string): string {
  const sentences = splitSentences(sourceText);
  const key = cleanSentence(chooseKeySentence(sentences) || sourceText);
  const summary = trimToWords(key, 26);
  return ensurePeriod(summary.charAt(0).toUpperCase() + summary.slice(1));
}

function makeRewrite(sourceText: string, summary: string): string {
  const sentences = splitSentences(sourceText);
  const firstTwo = sentences.slice(0, 2).join(' ');
  const base = firstTwo || summary;
  const simplified = simplifyWords(cleanSentence(base));
  const short = trimToWords(simplified, 42);
  return ensurePeriod(`In plain English: ${short.charAt(0).toLowerCase()}${short.slice(1)}`);
}

function extractTopic(summary: string): string {
  const words = (summary.toLowerCase().match(/[a-z0-9']+/g) ?? [])
    .filter((word) => !['the', 'a', 'an', 'and', 'or', 'but', 'to', 'of', 'in', 'on', 'for', 'with', 'is', 'are', 'was', 'were', 'this', 'that', 'it', 'its', 'by', 'as'].includes(word));
  return words.slice(0, 5).join(' ') || 'the main idea';
}

function makeQuestion(summary: string): string {
  const topic = extractTopic(summary);
  return `Self-check: In one sentence, why does ${topic} matter?`;
}

export function generateLesson(sourceText: string): Lesson {
  const normalized = normalizeWhitespace(sourceText);
  if (wordCount(normalized) < 5) {
    throw new Error('Paste at least one complete sentence so a useful lesson can be generated.');
  }

  const summary = makeSummary(normalized);
  const rewrite = makeRewrite(normalized, summary);
  const question = makeQuestion(summary);

  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    sourceText: normalized,
    summary,
    rewrite,
    question,
    createdAt: new Date().toISOString()
  };
}
