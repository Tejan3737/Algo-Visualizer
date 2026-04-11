import { motion as Motion } from 'framer-motion'

const tabMotion = {
  layoutId: 'active-tab',
  transition: { type: 'spring', stiffness: 420, damping: 32 },
}

export function AlgorithmNav({ groups, activeId, onSelect }) {
  return (
    <nav className="glass-card nav-card p-5 sm:p-6">
      {groups.map((group) => (
        <section key={group.title} className="mb-5 last:mb-0">
          <h2 className="section-title mb-3">{group.title}</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {group.items.map((item) => {
              const active = item.id === activeId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item.id)}
                  className={`algo-tab text-[0.94rem] font-semibold tracking-[0.01em] ${active ? 'is-active' : ''}`}
                >
                  {active && <Motion.div className="algo-tab-active" {...tabMotion} />}
                  <span className="relative z-10">{item.name}</span>
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </nav>
  )
}
