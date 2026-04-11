export function CodePanel({ title, code }) {
  return (
    <section className="glass-card content-panel code-card p-5 sm:p-6">
      <h3 className="section-title mb-4">{title} Code</h3>
      <pre className="code-window max-h-[360px] overflow-auto rounded-xl p-4 text-[13px] leading-[1.65] sm:text-sm">
        <code>{code}</code>
      </pre>
    </section>
  )
}
