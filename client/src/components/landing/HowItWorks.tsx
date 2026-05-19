'use client'

import { Video, Link2, Users, ArrowRight } from 'lucide-react'

const steps = [
  {
    title: 'Create a Live Room',
    description:
      'Start a live streaming room instantly from your browser with zero setup or heavy software downloads.',
    icon: Video,
    color: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'Invite Guests',
    description:
      'Share a secure, one-click link and bring guests into your live session from anywhere in the world.',
    icon: Link2,
    color: 'from-purple-500 to-indigo-400',
  },
  {
    title: 'Stream Together',
    description:
      'Go live with real-time, low-latency video & audio. Experience broadcasting as it should be.',
    icon: Users,
    color: 'from-fuchsia-500 to-pink-400',
  },
]

export default function HowItWorks() {
  return (
    <section className="relative py-32 bg-[#09090b] overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,#7C3AED0a_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-400 text-xs font-medium uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" />
              Workflow
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              A simpler way to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] to-[#A78BFA]">broadcast.</span>
            </h2>
          </div>
          {/* <p className="max-w-md text-zinc-400 text-lg leading-relaxed">
            We’ve removed the complexity of OBS. Launch professional live streams directly from your browser in three simple steps.
          </p> */}
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent -z-10" />

          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative p-1 rounded-2xl transition-all duration-500 hover:scale-[1.02]"
            >
              {/* Card Outer Glow on Hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#7C3AED]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl blur-xl" />
              
              <div className="relative h-full p-8 rounded-2xl bg-[#13131a] border border-white/5 group-hover:border-[#7C3AED]/50 transition-colors flex flex-col">
                
                {/* Step Number Watermark */}
                <span className="absolute top-4 right-6 text-6xl font-black text-white/[0.03] italic pointer-events-none group-hover:text-[#7C3AED]/10 transition-colors">
                  0{index + 1}
                </span>

                {/* Icon Container */}
                <div className="relative w-14 h-14 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center mb-8 group-hover:shadow-[0_0_20px_rgba(124,58,237,0.2)] transition-all">
                   <div className={`absolute inset-0 opacity-10 blur-md rounded-xl bg-gradient-to-tr ${step.color}`} />
                   <step.icon className="w-7 h-7 text-white relative z-10" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {step.title}
                </h3>
                
                <p className="text-zinc-400 leading-relaxed mb-8 flex-grow">
                  {step.description}
                </p>

                {/* Subtle Action Indicator */}
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-500 group-hover:text-[#A78BFA] transition-colors">
                   Explore feature <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA / Metric */}
        <div className="mt-20 p-8 rounded-2xl border border-[#7C3AED]/20 bg-[#7C3AED]/5 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
                <h4 className="text-white font-bold text-xl">Ready to start your first session?</h4>
                <p className="text-zinc-400">Join over 10,000+ creators streaming with StreamFlow.</p>
            </div>
            <a 
                href="/register" 
                className="px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors active:scale-95"
            >
                Get Started Free
            </a>
        </div>
      </div>
    </section>
  )
}