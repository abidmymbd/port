'use client';

// Sidebar component - Left side navigation and profile info
import React from 'react';
import {
  FaHome,
  FaUser,
  FaBox,
  FaPenNib,
  FaFileAlt,
  FaFacebookF,
  FaLinkedinIn,
  FaPinterestP,
  FaInstagram,
  FaTwitter,
} from 'react-icons/fa';

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex h-screen sticky top-0 flex-col items-center gap-8 p-8 bg-[#1a1a1a]">
      {/* Logo / Home */}
      <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ffa500] text-black hover:opacity-90 transition">
        <FaHome size={18} />
      </button>

      {/* Navigation */}
      <nav className="flex flex-col gap-6 text-neutral-500">
        <button className="flex h-9 w-9 items-center justify-center hover:text-white transition">
          <FaUser size={16} />
        </button>
        <button className="flex h-9 w-9 items-center justify-center hover:text-white transition">
          <FaBox size={16} />
        </button>
        <button className="flex h-9 w-9 items-center justify-center hover:text-white transition">
          <FaPenNib size={16} />
        </button>
        <button className="flex h-9 w-9 items-center justify-center hover:text-white transition">
          <FaFileAlt size={16} />
        </button>
      </nav>

      {/* Social Links */}
      <div className="mt-auto flex flex-col gap-4 text-neutral-500">
        <a href="#" className="flex h-8 w-8 items-center justify-center hover:text-[#ffa500] transition">
          <FaFacebookF size={14} />
        </a>
        <a href="#" className="flex h-8 w-8 items-center justify-center hover:text-[#ffa500] transition">
          <FaLinkedinIn size={14} />
        </a>
        <a href="#" className="flex h-8 w-8 items-center justify-center hover:text-[#ffa500] transition">
          <FaPinterestP size={14} />
        </a>
        <a href="#" className="flex h-8 w-8 items-center justify-center hover:text-[#ffa500] transition">
          <FaInstagram size={14} />
        </a>
        <a href="#" className="flex h-8 w-8 items-center justify-center hover:text-[#ffa500] transition">
          <FaTwitter size={14} />
        </a>
      </div>
    </aside>
  );
}
