import type { Lesson } from '../types';

export const seedLessons: Lesson[] = [
  {
    id: 'seed-1',
    sourceText: 'Spaced repetition improves memory by reviewing information just before you are likely to forget it. Each successful review strengthens recall and lets you wait longer before studying the same idea again.',
    summary: 'Spaced repetition improves memory by reviewing information just before you are likely to forget it.',
    rewrite: 'In plain English: spaced repetition helps you remember by bringing an idea back right before it fades.',
    question: 'Self-check: In one sentence, why does spaced repetition improve memory matter?',
    createdAt: new Date().toISOString()
  }
];
