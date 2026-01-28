'use client';
import { FaHome } from "react-icons/fa";


import React from 'react'

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 border-b" style={{ backgroundColor: '#0f0f0f', borderColor: '#333333' }}>
      {/* Logo */}
      <div>
        <span className="text-3xl font-bold mr-2" style={{ color: '#ffffff' }}>Daryl</span>
        <span className="text-3xl  font-bold" style={{ color: '#ffa500' }}>Smith</span>
        <p style={{ color: '#999999' }}>UI/UX designer</p>
      </div>

      {/* Navigation */}
      <nav className="flex items-center gap-8">
        <div className="flex items-center gap-2 cursor-pointer" style={{ color: '#ffa500' }}>
          <span className="w-8 h-8 rounded bg-[#ffa500] text-white text-xl flex justify-center items-center"><FaHome /></span>
          <span className="text-white text-lg font-semibold">Home</span>
        </div>
      </nav>

      {/* Talk To Me Button */}
      <button className="px-6 py-2 border rounded-full text-sm font-medium transition" style={{ borderColor: '#ffa500', color: '#ffa500' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#ffa500'; e.currentTarget.style.color = '#000000'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#ffa500'; }}>
        Talk To Me
      </button>
    </header>
  )
}
