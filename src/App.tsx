import { useMemo, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { LessonForm } from './components/LessonForm';
import { LessonCard } from './components/LessonCard';
import { RecentLessons } from './components/RecentLessons';
import { seedLessons } from './data/seedLessons';
import { generateLesson } from './lib/lessonGenerator';
import type { Lesson } from './types';

function App() {
  const [sourceText, setSourceText] = useState('');
  const [lessons, setLessons] = useState<Lesson[]>(seedLessons);
  const [activeLesson, setActiveLesson] = useState<Lesson>(seedLessons[0]);
  const [error, setError] = useState('');

  const wordCount = useMemo(() => {
    return (sourceText.match(/[a-z0-9']+/gi) ?? []).length;
  }, [sourceText]);

  function handleGenerate() {
    try {
      const lesson = generateLesson(sourceText);
      setLessons((current) => [lesson, ...current].slice(0, 6));
      setActiveLesson(lesson);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not generate a lesson.');
    }
  }

  return (
    <main>
      <header className="hero">
        <div className="logo"><GraduationCap size={28} /></div>
        <div>
          <p className="eyebrow">Micro Lessons</p>
          <h1>Make any paragraph easier to remember.</h1>
          <p className="hero-copy">
            Paste text and get a polished 3-step card: key idea, plain-English rewrite, and one self-check question.
          </p>
        </div>
      </header>

      <div className="stats-row" aria-label="Input stats">
        <div><strong>{wordCount}</strong><span>input words</span></div>
        <div><strong>{lessons.length}</strong><span>lesson cards</span></div>
        <div><strong>3</strong><span>study steps</span></div>
      </div>

      <div className="app-grid">
        <div className="left-column">
          <LessonForm
            sourceText={sourceText}
            error={error}
            onSourceTextChange={setSourceText}
            onGenerate={handleGenerate}
          />
          <RecentLessons lessons={lessons} activeLessonId={activeLesson.id} onSelect={setActiveLesson} />
        </div>
        <LessonCard lesson={activeLesson} />
      </div>
    </main>
  );
}

export default App;
