// Skills section with skill bars
import React from 'react'

export default function Skills() {
  const skills = [
    { name: 'UI/UX Design', percentage: 95 },
    { name: 'Photography', percentage: 90 },
    { name: 'Creativity', percentage: 80 },
    { name: 'Team Work', percentage: 95 },
    { name: 'Web Design', percentage: 95 }
  ]

  return (
    <section className="space-y-8">
      <h2 className="text-3xl font-bold" style={{ color: '#ffffff' }}>Skills</h2>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-2">
              <p className="font-medium" style={{ color: '#ffffff' }}>{skill.name}</p>
              <p className="text-sm" style={{ color: '#ffa500' }}>{skill.percentage}%</p>
            </div>
            <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: '#2a2a2a' }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${skill.percentage}%`, backgroundColor: '#ffa500' }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
