import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { UniverseProvider } from './context/UniverseContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import SkillsPage from './pages/SkillsPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <UniverseProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="relative min-h-screen flex flex-col bg-[var(--verse-dark)] text-[var(--verse-text)] transition-colors duration-200">
          {/* Main Spider-Verse Multiverse Navigation */}
          <Navbar />

          {/* Dynamic Multi-Page Router View */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          {/* Shared Comic Footer */}
          <Footer />
        </div>
      </BrowserRouter>
    </UniverseProvider>
  )
}

export default App
