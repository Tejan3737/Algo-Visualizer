export function ExplanationPanel({ text, step, total }) {
  return (
    <section className="glass-card content-panel explanation-card p-5 sm:p-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="section-title">Step Explanation</h3>
        <span className="pill-badge text-xs font-medium">
          Step {step + 1} / {Math.max(total, 1)}
        </span>
      </div>
      <p className="text-base leading-relaxed text-[color:var(--text-main)] sm:text-[1.05rem]">{text}</p>
    </section>
  )
}
