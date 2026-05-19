'use client'

import { Mic, Monitor, User, Box, ArrowUpRight } from 'lucide-react'

const useCases = [
  {
    title: 'Podcasts',
    description: 'Engage your audience with live audio and high-fidelity video sessions. Perfect for remote interviews.',
    icon: Mic,
    gradient: 'from-blue-500/20 to-transparent',
  },
  {
    title: 'Online Classes',
    description: 'Teach and interact with students in real-time with crystal clear screen sharing and low-latency audio.',
    icon: Monitor,
    gradient: 'from-[#7C3AED]/20 to-transparent',
  },
  {
    title: 'Live Interviews',
    description: 'Stream professional interviews with multiple guests effortlessly, right from their web browsers.',
    icon: User,
    gradient: 'from-fuchsia-500/20 to-transparent',
  },
  {
    title: 'Product Demos',
    description: 'Showcase products and new features live to potential customers with seamless transitions.',
    icon: Box,
    gradient: 'from-emerald-500/20 to-transparent',
  },
]

export default function UseCases() {
  return (
    <section className="relative py-32 bg-[#09090b] overflow-hidden">
      {/* Decorative Background Mesh */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#1e1b4b,transparent_70%)] opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs font-bold uppercase tracking-[0.2em] mb-6">
            Solutions
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            Built for every <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#7C3AED]">creator.</span>
          </h2>
          <p className="max-w-2xl text-zinc-400 text-lg leading-relaxed">
            Whether you’re a solo podcaster or an enterprise educator, StreamFlow provides the tools to broadcast your vision.
          </p>
        </div>

        {/* Use Case Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="group relative flex flex-col h-full p-8 rounded-[2rem] bg-zinc-900/40 border border-white/5 hover:border-white/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Animated Background Hover Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              {/* Icon Treatment */}
              <div className="relative mb-8">
                <div className="w-14 h-14 rounded-2xl bg-black border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-[#7C3AED]/50 transition-all duration-500">
                  <useCase.icon className="w-6 h-6 text-white group-hover:text-[#A78BFA] transition-colors" />
                </div>
                {/* Secondary decorative element */}
                <div className="absolute -inset-2 bg-[#7C3AED]/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Text Content */}
              <div className="relative mt-auto">
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                  {useCase.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 group-hover:text-zinc-300 transition-colors">
                  {useCase.description}
                </p>
                
                {/* Visual Link Hook */}
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7C3AED] opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 transition-all duration-500">
                  Learn More <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>

              {/* Card Corner Accents */}
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 border-t-2 border-r-2 border-[#7C3AED]/30 rounded-tr-xl" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-20 text-center">
            <p className="text-zinc-500 text-sm italic">
              And hundreds of other ways creators are using StreamFlow every day...
            </p>
        </div>
      </div>
    </section>
  )
}