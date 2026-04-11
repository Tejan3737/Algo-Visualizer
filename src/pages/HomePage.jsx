import { Link } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { algorithmGroups } from '../data/algorithms'
import { ArrowIcon, CrownIcon, GridIcon, SudokuIcon, WaveIcon } from '../components/BrandIcons'

const pageCards = [
  {
    title: 'Sorting Lab',
    to: '/sorting',
    subtitle: 'Bubble, Selection, Merge, Quick.',
    badge: '4 Algorithms',
    Icon: GridIcon,
  },
  {
    title: 'Two Pointer Studio',
    to: '/two-pointer',
    subtitle: 'Container With Most Water.',
    badge: '1 Problem',
    Icon: WaveIcon,
  },
  {
    title: 'N-Queens Board',
    to: '/n-queens',
    subtitle: 'Backtracking on an n*n chessboard.',
    badge: 'Backtracking',
    Icon: CrownIcon,
  },
  {
    title: 'Sudoku Solver',
    to: '/sudoku',
    subtitle: 'Step-through solving on a 9x9 grid.',
    badge: 'Constraint Solving',
    Icon: SudokuIcon,
  },
]

const revealContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
    },
  },
}

const revealItem = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: 'easeOut' },
  },
}

export function HomePage() {
  const totalAlgorithms = algorithmGroups.reduce((sum, group) => sum + group.items.length, 0)

  return (
    <div className="page-frame">
      <Motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        className="glass-card page-hero home-hero p-6 sm:p-7 lg:p-8"
      >
        <div className="home-hero-grid">
          <div>
            <p className="section-title mb-2">DSA Visualizer</p>
            <h2 className="display-title">Choose A Problem And Start Learning</h2>
            <p className="home-lead mt-3">
              Minimal multi-page workspace for sorting, two-pointer, backtracking, and sudoku visual learning.
            </p>

            <div className="home-cta mt-6">
              <Motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.995 }}>
                <Link to="/sorting" className="primary-btn home-cta-btn">
                  Open Sorting Lab
                  <ArrowIcon className="home-cta-icon" />
                </Link>
              </Motion.div>
              <Motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.995 }}>
                <Link to="/sudoku" className="secondary-btn home-cta-btn">
                  Open Sudoku Solver
                  <ArrowIcon className="home-cta-icon" />
                </Link>
              </Motion.div>
            </div>

            <div className="page-badges mt-5">
              <span className="pill-badge text-xs font-semibold">{totalAlgorithms} Algorithms</span>
              <span className="pill-badge text-xs font-semibold">Dedicated Pages</span>
            </div>
          </div>

          <div className="home-stat-card">
            <p className="section-title mb-2">At A Glance</p>
            <ul className="home-stat-list">
              <li>
                <span className="home-stat-number">5</span>
                <span className="home-stat-label">Dedicated Routes</span>
              </li>
              <li>
                <span className="home-stat-number">4</span>
                <span className="home-stat-label">Problem Families</span>
              </li>
              <li>
                <span className="home-stat-number">1</span>
                <span className="home-stat-label">Unified Playback UI</span>
              </li>
            </ul>
          </div>
        </div>
      </Motion.section>

      <section className="home-pages-stack mt-7">
        <div className="home-section-head">
          <p className="section-title">Quick Access</p>
          <h3 className="home-section-title">Open Any Visualizer</h3>
        </div>

        <Motion.div className="home-grid" variants={revealContainer} initial="hidden" animate="visible">
          {pageCards.map((card, index) => (
            <Motion.article
              key={card.to}
              variants={revealItem}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.22, delay: index * 0.02, ease: 'easeOut' }}
              className="glass-card feature-card p-6"
            >
              <div className="feature-card-inner">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="feature-head">
                      <span className="feature-icon-wrap">
                        <card.Icon className="feature-icon" />
                      </span>
                      <h3 className="feature-title">{card.title}</h3>
                    </div>
                    <span className="pill-badge text-[11px] font-semibold">{card.badge}</span>
                  </div>
                  <p className="feature-subtitle mt-2">{card.subtitle}</p>
                </div>

                <Link to={card.to} className="feature-link mt-2">
                  Open Page
                  <ArrowIcon className="feature-link-icon" />
                </Link>
              </div>
            </Motion.article>
          ))}
        </Motion.div>
      </section>
    </div>
  )
}
