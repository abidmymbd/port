'use client'

export default function RightSidebar() {
  return (
    <div className="flex flex-col items-center justify-start py-8 gap-4" style={{ backgroundColor: '#0f0f0f', borderLeft: '1px solid #333333', width: '80px' }}>
      {/* Vertical Text - "my projects at a glance" */}
      <div className="flex-1 flex items-center justify-center">
        <p className="text-xs font-semibold tracking-widest" style={{ color: '#666666', writingMode: 'vertical-rl', textOrientation: 'mixed', transform: 'rotate(180deg)' }}>
          © design by themefisher developed by gethugothemes
        </p>
      </div>

      {/* Bottom Section - Language & Button */}
      <div className="flex flex-col items-center gap-4">
        {/* Language Toggle */}
        <button className="text-xs font-medium transition" style={{ color: '#666666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#ffa500'} onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}>
          Fr
        </button>

        {/* Orange Circle Button */}
        <button className="w-12 h-12 rounded-full transition flex items-center justify-center" style={{ backgroundColor: '#ffa500', color: '#000000' }} onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'} onMouseLeave={(e) => e.currentTarget.style.opacity = '1'} title="Action">
          →
        </button>
      </div>
    </div>
  )
}
