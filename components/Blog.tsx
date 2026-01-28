'use client';

// Blog section with featured articles
import React from 'react'
import Image from 'next/image'

export default function Blog() {
  const posts = [
    {
      title: 'The Future of Web Design',
      category: 'Design',
      date: '24 Jan 2024',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    },
    {
      title: 'UI Trends for 2024',
      category: 'Trends',
      date: '20 Jan 2024',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
    },
    {
      title: 'Design Thinking Approach',
      category: 'Process',
      date: '18 Jan 2024',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
    },
    {
      title: 'Creative Problem Solving',
      category: 'Tips',
      date: '15 Jan 2024',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop'
    },
    {
      title: 'Digital Arts Mastery',
      category: 'Art',
      date: '12 Jan 2024',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
    },
    {
      title: 'Photography Essentials',
      category: 'Photography',
      date: '10 Jan 2024',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop'
    }
  ]

  return (
    <section className="space-y-8">
      <h2 className="text-3xl font-bold" style={{ color: '#ffffff' }}>Blog</h2>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post, index) => (
          <div key={index} className="group cursor-pointer rounded-lg overflow-hidden hover:shadow-lg transition" style={{ backgroundColor: '#1a1a1a' }}>
            <div className="relative h-40 overflow-hidden">
              <Image
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="p-4 space-y-2">
              <div className="flex justify-between items-start">
                <p className="text-xs font-semibold uppercase" style={{ color: '#ffa500' }}>{post.category}</p>
                <p className="text-xs" style={{ color: '#666666' }}>{post.date}</p>
              </div>
              <p className="font-semibold transition" style={{ color: '#ffffff' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffa500'} onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>{post.title}</p>
              <p className="text-sm" style={{ color: '#999999' }}>Discover insights and tips about {post.category.toLowerCase()}.</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
