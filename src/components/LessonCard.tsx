import { BookOpen, HelpCircle, Lightbulb } from 'lucide-react';
import type { Lesson } from '../types';

type LessonCardProps = {
  lesson: Lesson;
};

export function LessonCard({ lesson }: LessonCardProps) {
  const created = new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(new Date(lesson.createdAt));

  return (
    <article className="lesson-card" aria-label="Generated micro lesson">
      <div className="card-topline">
        <span>Micro-lesson</span>
        <time dateTime={lesson.createdAt}>{created}</time>
      </div>
      <div className="lesson-step">
        <div className="icon-badge"><Lightbulb size={20} /></div>
        <div>
          <p className="step-label">1. Key idea</p>
          <h3>{lesson.summary}</h3>
        </div>
      </div>
      <div className="lesson-step">
        <div className="icon-badge"><BookOpen size={20} /></div>
        <div>
          <p className="step-label">2. Plain-English rewrite</p>
          <p>{lesson.rewrite}</p>
        </div>
      </div>
      <div className="lesson-step">
        <div className="icon-badge"><HelpCircle size={20} /></div>
        <div>
          <p className="step-label">3. Quick self-check</p>
          <p>{lesson.question}</p>
        </div>
      </div>
    </article>
  );
}
