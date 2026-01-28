'use client'

import Header from '@/components/Header'
import LeftNavBar from '@/components/LeftNavBar'
import RightSidebar from '@/components/RightSidebar'
import HeroSection from '@/components/HeroSection'
import Resume from '@/components/Resume'
import Skills from '@/components/Skills'
import Portfolio from '@/components/Portfolio'
import Blog from '@/components/Blog'
import Pricing from '@/components/Pricing'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#0f0f0f' }}>
      {/* Left Navigation Bar - Full Height */}
      <LeftNavBar />

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header />

        {/* Content Area - No gap, directly below header */}
        <div className="flex flex-1">
          {/* Main 3-Column Grid Content */}
          <div className="flex-1 grid grid-cols-3 gap-0">
            
            {/* Column 1: Left - Only profile photo in first row, empty after */}
            <div className="col-span-1 p-8" style={{ backgroundColor: '#1a1a1a' }}>
              <HeroSection showOnlyProfile={true} />
            </div>

            {/* Columns 2-3: Main Content - Middle and Right columns */}
            <main className="col-span-2 p-8 space-y-12">
                
                {/* Hero / Introduction Section */}
                <HeroSection showOnlyContent={true} />

                {/* Resume Section */}
                <Resume />

                {/* Skills Section */}
                <Skills />

                {/* Portfolio Section */}
                <Portfolio />

                {/* Blog Section */}
                <Blog />

                {/* Pricing Section */}
                <Pricing />

                {/* Contact Section */}
                <Contact />

                {/* Footer */}
                <Footer />
            </main>
          </div>

          {/* Right Sidebar */}
          <RightSidebar />
        </div>
      </div>
    </div>
  )
}
