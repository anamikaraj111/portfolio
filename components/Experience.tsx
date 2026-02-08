'use client'

import { Calendar, MapPin, Briefcase } from 'lucide-react'

interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  description: string[]
  type: 'work' | 'education'
}

const experienceData: ExperienceItem[] = [
  {
    role: 'Frontend Developer (Freelance)',
    company: 'Independent Client',
    period: '08/2025 - 11/2025',
    location: 'Remote',
    type: 'work',
    description: [
      'Developed a high-performance dashboard using React and Next.js with server-side rendering',
      'Implemented SWR-based data fetching, caching layers, and UI-level optimizations to reduce load times',
      'Built reusable UI components and integrated REST APIs for analytics and user management',
      'Delivered a fully responsive interface used by the client\'s internal operations team',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Internal College Innovation Lab',
    period: '12/2024 - 06/2025',
    location: 'Virtual',
    type: 'work',
    description: [
      'Developed a Next.js-based portal for students and faculty with advanced performance optimization',
      'Implemented aggressive caching, optimized routing, and worker threads for background tasks',
      'Designed responsive UI and collaborated with team to deliver working MVP',
    ],
  },
  {
    role: 'B.Tech in Electrical Engineering',
    company: 'Haldia Institute of Technology',
    period: '2022 - 2026',
    location: 'Haldia',
    type: 'education',
    description: [
      'Currently pursuing degree with focus on emerging technologies',
      'Active participant in college innovation lab projects',
      'Developed strong technical foundation with practical applications',
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute -left-40 top-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-20" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold">
              Experience & <span className="text-primary">Education</span>
            </h2>
            <p className="text-lg text-foreground/70">
              My professional journey and learning milestones
            </p>
          </div>

          <div className="space-y-6">
            {experienceData.map((item, index) => (
              <div
                key={index}
                className="relative group"
              >
                {/* Timeline Line */}
                {index < experienceData.length - 1 && (
                  <div className="absolute left-6 top-16 w-0.5 h-24 bg-gradient-to-b from-primary via-accent to-transparent opacity-50" />
                )}

                {/* Timeline Dot */}
                <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center neon-glow">
                  {item.type === 'work' ? (
                    <Briefcase size={20} className="text-background" />
                  ) : (
                    <Calendar size={20} className="text-background" />
                  )}
                </div>

                {/* Content Card */}
                <div className="ml-20 p-6 glass glass-hover rounded-xl group-hover:neon-glow transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">
                        {item.role}
                      </h3>
                      <p className="text-primary font-semibold">
                        {item.company}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-foreground/60">
                      <span className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full">
                        <Calendar size={14} />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full">
                        <MapPin size={14} />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {item.description.map((desc, descIndex) => (
                      <li key={descIndex} className="flex gap-3 text-foreground/80 text-sm">
                        <span className="text-primary font-bold flex-shrink-0">→</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
