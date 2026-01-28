'use client';

// Portfolio section with project grid
import React from 'react'
import Image from 'next/image'

export default function Portfolio() {
  const projects = [
    {
      title: 'Digital Design',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
    },
    {
      title: 'Photography',
      category: 'Creative',
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=300&fit=crop'
    },
    {
      title: 'Mobile App',
      category: 'UI Design',
      image: 'https://images.unsplash.com/photo-1573141152328-d934aeb5ec6d?w=400&h=300&fit=crop'
    },
    {
      title: 'Smart Watch',
      category: 'Product Design',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop'
    },
    {
      title: 'Illustration',
      category: 'Creative',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
    },
    {
      title: 'Branding',
      category: 'Design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
    },
    {
      title: 'Web Design',
      category: 'Frontend',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
    },
    {
      title: 'Dashboard',
      category: 'UI/UX',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
    }
  ]

  return (
    <section className="space-y-8">
      <h2 className="text-3xl font-bold" style={{ color: '#ffffff' }}>Portfolio</h2>

      {/* Filter Tabs */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        <button className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition" style={{ backgroundColor: '#ffa500', color: '#000000' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#ff9500'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffa500'}>
          All Works
        </button>
        <button className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition" style={{ backgroundColor: '#2a2a2a', color: '#ffffff' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3a3a3a'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2a2a2a'}>
          Web Design
        </button>
        <button className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition" style={{ backgroundColor: '#2a2a2a', color: '#ffffff' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3a3a3a'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2a2a2a'}>
          Mobile
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div key={index} className="group cursor-pointer rounded-lg overflow-hidden">
            <div className="relative h-64 overflow-hidden rounded-lg" style={{ backgroundColor: '#2a2a2a' }}>
              <Image
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
                <p className="font-semibold" style={{ color: '#ffffff' }}>{project.title}</p>
                <p className="text-sm" style={{ color: '#ffa500' }}>{project.category}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
