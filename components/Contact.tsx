'use client';

// Contact section with contact form
import React from 'react';

export default function Contact() {
  return (
    <section className="w-full">
      <h2 className="text-3xl font-bold mb-8 text-white">Contact</h2>

      {/* Contact Form */}
      <form className="w-full space-y-6">
        {/* Name and Email Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full px-4 py-3 border rounded-lg bg-[#1a1a1a] text-white border-[#333] focus:outline-none focus:border-[#ffa500] transition"
            />
          </div>

          {/* Email Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300">
              Email
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full px-4 py-3 border rounded-lg bg-[#1a1a1a] text-white border-[#333] focus:outline-none focus:border-[#ffa500] transition"
            />
          </div>
        </div>

        {/* Subject Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">
            Subject
          </label>
          <input
            type="text"
            placeholder="Message subject"
            className="w-full px-4 py-3 border rounded-lg bg-[#1a1a1a] text-white border-[#333] focus:outline-none focus:border-[#ffa500] transition"
          />
        </div>

        {/* Message Textarea */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">
            Message
          </label>
          <textarea
            rows={6}
            placeholder="Your message here..."
            className="w-full px-4 py-3 border rounded-lg resize-none bg-[#1a1a1a] text-white border-[#333] focus:outline-none focus:border-[#ffa500] transition"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full px-8 py-3 rounded-lg font-semibold bg-[#ffa500] text-black transition hover:bg-[#ff9500]"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
