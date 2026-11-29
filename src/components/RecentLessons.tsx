import type { Lesson } from '../types';

type RecentLessonsProps = {
  lessons: Lesson[];
  activeLessonId?: string;
  onSelect: (lesson: Lesson) => void;
};

export function RecentLessons({ lessons, activeLessonId, onSelect }: RecentLessonsProps) {
  return (
    <aside className="panel recent-panel" aria-labelledby="recent-heading">
      <div className="section-heading">
        <span className="eyebrow">History</span>
        <h2 id="recent-heading">Recent lessons</h2>
      </div>
      <div className="recent-list">
        {lessons.map((lesson) => (
          <button
            key={lesson.id}
            className={lesson.id === activeLessonId ? 'recent-item active' : 'recent-item'}
            type="button"
            onClick={() => onSelect(lesson)}
          >
            <span>{lesson.summary}</span>
            <small>{new Date(lesson.createdAt).toLocaleDateString()}</small>
          </button>
        ))}
      </div>
    </aside>
  );
}
