export function ComplexityBadge({ complexity }) {
  return (
    <section className="glass-card content-panel complexity-card p-5 sm:p-6">
      <h3 className="section-title mb-4">Complexity</h3>
      <div className="flex flex-wrap gap-4 text-sm sm:text-base">
        <p className="metric-chip">
          Time: <span className="font-semibold text-[color:var(--accent)]">{complexity.time}</span>
        </p>
        <p className="metric-chip">
          Space: <span className="font-semibold text-[color:var(--accent)]">{complexity.space}</span>
        </p>
      </div>
    </section>
  )
}
