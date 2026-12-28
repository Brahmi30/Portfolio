import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { CursorProvider } from './context/CursorContext'
import { AmbientBackground } from './components/AmbientBackground'
import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { BentoAbout } from './components/BentoAbout'
import { ProjectShowcase } from './components/ProjectShowcase'
import { ProjectModal } from './components/ProjectModal'
import { ContactFooter } from './components/ContactFooter'
import { ProjectItem } from './data/portfolio'

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  return (
    <MotionConfig reducedMotion="user">
      <CursorProvider>
        <div className="relative min-h-screen overflow-x-clip bg-[#09070F] text-[#F7F3FB]">
          <AmbientBackground />
          <CustomCursor />
          <Navbar />

          <main className="relative z-10">
            <Hero />
            <BentoAbout />
            <ProjectShowcase onSelectProject={setSelectedProject} />
          </main>

          <ContactFooter />

          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </div>
      </CursorProvider>
    </MotionConfig>
  )
}
