import { useEffect, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { NavLink, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import { algorithmMap } from './data/algorithms'
import { HomePage } from './pages/HomePage'
import { SortingPage } from './pages/SortingPage'
import { TwoPointerPage } from './pages/TwoPointerPage'
import { NQueensPage } from './pages/NQueensPage'
import { SudokuPage } from './pages/SudokuPage'
import { CompassIcon, CrownIcon, GridIcon, SparkIcon, SudokuIcon, WaveIcon } from './components/BrandIcons'

const siteSections = [
  { to: '/', label: 'Home', Icon: CompassIcon },
  { to: '/sorting', label: 'Sorting', Icon: GridIcon },
  { to: '/two-pointer', label: 'Two Pointer', Icon: WaveIcon },
  { to: '/n-queens', label: 'N-Queens', Icon: CrownIcon },
  { to: '/sudoku', label: 'Sudoku', Icon: SudokuIcon },
]

const navContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.03,
    },
  },
}

const navItemVariants = {
  hidden: { opacity: 0, y: 4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: 'easeOut' },
  },
}

function SiteLayout() {
  const [theme, setTheme] = useState('dark')
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  const rootTheme = theme === 'dark' ? 'theme-dark' : 'theme-light'

  return (
    <div className={`app-shell ${rootTheme}`}>
      <div className="mx-auto max-w-[1380px] px-4 py-7 sm:px-7 lg:px-10 lg:py-10">
        <Motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="hero-header glass-card site-header mb-7 p-5 sm:p-6 lg:p-7"
        >
          <div className="site-header-top">
            <div className="site-brand-wrap">
              <span className="site-brand-icon-wrap">
                <SparkIcon className="site-brand-icon" />
              </span>

              <div className="site-brand-copy">
                <p className="section-title mb-2">DSA Visual Platform</p>
                <h1 className="hero-title site-brand-title">Algorithm Visualizer</h1>
                <p className="site-brand-subtitle mt-2">Premium multi-page workspace for sorting, two pointers, and backtracking.</p>
              </div>
            </div>

            <div className="site-header-actions">
              <span className="pill-badge text-xs font-semibold sm:text-sm">{algorithmMap.length} Algorithms</span>
              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                className="ghost-btn px-4 py-2.5 text-sm font-semibold"
              >
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </div>

          <Motion.nav
            className="site-nav mt-5"
            variants={navContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {siteSections.map((section) => (
              <Motion.div key={section.to} variants={navItemVariants}>
                <NavLink
                  to={section.to}
                  end={section.to === '/'}
                  className={({ isActive }) => `site-nav-link ${isActive ? 'active' : ''}`}
                >
                  <section.Icon className="site-nav-icon" />
                  <span>{section.label}</span>
                </NavLink>
              </Motion.div>
            ))}
          </Motion.nav>
        </Motion.header>

        <main className="route-stage">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="sorting" element={<SortingPage />} />
        <Route path="two-pointer" element={<TwoPointerPage />} />
        <Route path="n-queens" element={<NQueensPage />} />
        <Route path="sudoku" element={<SudokuPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
