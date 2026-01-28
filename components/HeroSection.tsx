'use client';

import {
  FaFacebookF,
  FaLinkedinIn,
  FaPinterestP,
  FaInstagram,
  FaTwitter,
  FaDownload,
} from "react-icons/fa";


// Hero section with profile image and intro - can show profile only or content only
import React from 'react'
import Image from 'next/image'

interface HeroSectionProps {
  showOnlyProfile?: boolean
  showOnlyContent?: boolean
}

export default function HeroSection({

  showOnlyProfile = false,
  showOnlyContent = false,
}: HeroSectionProps) {
  // Show only the profile image in left column (first row)
  if (showOnlyProfile) {
    return (
      <section>
        <div className="relative w-full h-120 rounded-lg overflow-hidden" style={{ background: 'linear-gradient(to bottom right, #2a2a2a, #1a1a1a)' }}>
          <Image
            src="/mask.png"
            alt="Daryl Smith - UI/UX Designer"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="flex gap-3 mt-4 justify-center">
          {[
            { Icon: FaFacebookF, label: "Facebook" },
            { Icon: FaLinkedinIn, label: "LinkedIn" },
            { Icon: FaPinterestP, label: "Pinterest" },
            { Icon: FaInstagram, label: "Instagram" },
            { Icon: FaTwitter, label: "Twitter" },
          ].map(({ Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-300 transition hover:bg-neutral-700 hover:text-white"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>

      </section>
    )
  }

  // Show only the content in right columns
  if (showOnlyContent) {
    return (
      <section className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: '#ffa500' }}>Introduction</p>
          <h1 className="text-4xl font-bold leading-tight" style={{ color: '#ffffff' }}>
            I&apos;m a Creative Developer &amp; UI/UX Design Expert
          </h1>
        </div>

        {/* Bio Info */}
        <p className="text-sm" style={{ color: '#999999' }}>
          24 years / Robert Smith / UK London
        </p>

        {/* Description */}
        <p className="leading-relaxed" style={{ color: '#cccccc' }}>
          Prolific, full stack web developer with a passion for metrics and beating former
          "best-yets. Prototyped 25 new product features per year for Flexor, Inc.
          Decreased rework by 22% and costs by 15%. Consistently receive high
          user experience scores for all web development projects, including a
          55% increase for Flexor, Inc. Passionate about building world class web
          applications. One of my sites received a 2020 Webby for Best
          Navigation and Structure.
        </p>

        {/* Download CV Button */}
        <button
          className="px-8 py-3 rounded-full font-semibold flex items-center gap-3 w-fit transition text-white"
          style={{ backgroundColor: "#ffa500" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ff9500")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ffa500")}
        >
          Download CV
          <FaDownload size={16} />
        </button>
      </section>
    )
  }

  // Default: show both (not used in current layout but kept for flexibility)
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      {/* Profile Image */}
      <div className="flex justify-center">
        <div className="relative w-64 h-100 rounded-lg overflow-hidden" style={{ background: 'linear-gradient(to bottom right, #2a2a2a, #1a1a1a)' }}>
          <Image
            src="/mask.png"
            alt="Daryl Smith - UI/UX Designer"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: '#ffa500' }}>Introduction</p>
          <h1 className="text-4xl font-bold leading-tight" style={{ color: '#ffffff' }}>
            I&apos;m a Creative Developer &amp; UI/UX Design Expert
          </h1>
        </div>

        <p className="text-sm" style={{ color: '#999999' }}>
          24 years / Robert Smith / UK London
        </p>

        <p className="leading-relaxed" style={{ color: '#cccccc' }}>
          Passionate about creating beautiful and functional user experiences. I specialize in modern web design, interaction design, and rapid prototyping. I&apos;ve completed 28+ projects for leading brands and consistently received high user satisfaction scores.
        </p>

        <button
          className="px-8 py-3 rounded-full font-semibold flex items-center gap-3 w-fit transition"
          style={{ backgroundColor: "#ffa500", color: "#000000" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ff9500")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ffa500")}
        >
          Download CV
          <FaDownload size={16} />
        </button>

      </div>
    </section>
  )
}
