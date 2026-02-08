'use client'

import { Code2, Zap, Target } from 'lucide-react'

export function About() {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-20" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Passionate about building fast, beautiful, and accessible web experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-foreground/80 leading-relaxed">
                I'm a frontend developer specializing in React and Next.js, focused on building performant web applications using advanced optimization techniques like aggressive caching, SWR-based data fetching, and background processing.
              </p>

              <p className="text-lg text-foreground/80 leading-relaxed">
                Currently pursuing my B.Tech in Electrical Engineering while actively building challenging projects. I love transforming complex requirements into elegant, user-friendly solutions that deliver real value.
              </p>

              <p className="text-lg text-foreground/80 leading-relaxed">
                My approach combines clean architecture, performance optimization, and modern development practices to create interfaces that are both beautiful and blazing fast.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {[
                {
                  icon: Code2,
                  title: 'Full Stack Development',
                  description:
                    'React, Next.js, TypeScript, and modern web technologies',
                },
                {
                  icon: Zap,
                  title: 'Performance Optimization',
                  description: 'SWR, caching strategies, and load time optimization',
                },
                {
                  icon: Target,
                  title: 'Responsive Design',
                  description:
                    'Mobile-first approach creating seamless user experiences',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 glass glass-hover rounded-xl group"
                >
                  <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4 group-hover:shadow-lg group-hover:shadow-primary/50 transition-all">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-foreground/70 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
