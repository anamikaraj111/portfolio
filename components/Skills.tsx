'use client'

import { useState } from 'react'

interface SkillCategory {
  category: string
  skills: Array<{ name: string; level: number }>
}

const skillsData: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'JavaScript', level: 95 },
    ],
  },
  {
    category: 'Backend & Tools',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'REST API', level: 90 },
      { name: 'GraphQL', level: 80 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'Git & GitHub', level: 90 },
    ],
  },
  {
    category: 'Data & Optimization',
    skills: [
      { name: 'Data Structures', level: 88 },
      { name: 'Performance Optimization', level: 92 },
      { name: 'SWR & Caching', level: 90 },
      { name: 'TanStack Query', level: 85 },
      { name: 'SQL', level: 85 },
    ],
  },
  {
    category: 'Design & Collaboration',
    skills: [
      { name: 'Figma', level: 80 },
      { name: 'Responsive Design', level: 95 },
      { name: 'UI/UX Implementation', level: 90 },
      { name: 'Postman', level: 85 },
    ],
  },
]

export function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold">
              <span className="text-primary">Skills</span> & Expertise
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Technical skills and proficiencies I've developed through real-world projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillsData.map((category, index) => (
              <div
                key={category.category}
                className="group"
              >
                <div className="relative">
                  <div className="absolute -inset-1 bg-primary rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000" />
                  <div className="relative p-8 glass glass-light rounded-2xl h-full">
                    <h3 className="text-2xl font-bold text-primary mb-8">
                      {category.category}
                    </h3>

                    <div className="space-y-5">
                      {category.skills.map((skill) => (
                        <div
                          key={skill.name}
                          onMouseEnter={() => setHoveredSkill(skill.name)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          className="group/skill cursor-pointer"
                        >
                          <div className="flex justify-between mb-2 items-center">
                            <span className="font-semibold text-foreground group-hover/skill:text-primary transition-colors text-sm">
                              {skill.name}
                            </span>
                            <span className="text-xs text-foreground/50 font-mono bg-white/5 px-2 py-1 rounded">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm border border-white/10">
                            <div
                              className={`h-full bg-primary rounded-full transition-all duration-500 ${
                                hoveredSkill === skill.name
                                  ? 'shadow-lg shadow-primary/50'
                                  : ''
                              }`}
                              style={{
                                width: hoveredSkill === skill.name ? '100%' : `${skill.level}%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
