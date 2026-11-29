import { Sparkles } from 'lucide-react';

type LessonFormProps = {
  sourceText: string;
  error: string;
  onSourceTextChange: (value: string) => void;
  onGenerate: () => void;
};

const sampleText = 'Photosynthesis is the process plants use to turn sunlight, water, and carbon dioxide into sugar. This sugar gives plants energy to grow, while oxygen is released into the air as a byproduct.';

export function LessonForm({ sourceText, error, onSourceTextChange, onGenerate }: LessonFormProps) {
  return (
    <section className="panel input-panel" aria-labelledby="paste-heading">
      <div className="section-heading">
        <span className="eyebrow">Paste text</span>
        <h2 id="paste-heading">Turn messy notes into a study card</h2>
      </div>

      <textarea
        value={sourceText}
        onChange={(event) => onSourceTextChange(event.target.value)}
        placeholder="Paste a paragraph, article excerpt, or note here..."
        aria-label="Source text"
      />

      {error ? <p className="error" role="alert">{error}</p> : null}

      <div className="form-actions">
        <button className="secondary" type="button" onClick={() => onSourceTextChange(sampleText)}>
          Try sample
        </button>
        <button className="primary" type="button" onClick={onGenerate}>
          <Sparkles size={18} /> Generate micro-lesson
        </button>
      </div>
    </section>
  );
}
