'use client'

import {
  Video,
  MessageSquare,
  ScreenShare,
  Shield,
  Webhook,
  Zap,
} from 'lucide-react'

const features = [
  {
    title: 'Real-time Video & Audio',
    description:
      'Ultra-low latency streaming powered by WebRTC and peer-to-peer connections for sub-second lag.',
    icon: Video,
    tag: 'Infrastructure'
  },
  {
    title: 'Live Chat',
    description:
      'Instant messaging using persistent WebSocket connections with markdown and emoji support.',
    icon: MessageSquare,
    tag: 'Social'
  },
  {
    title: 'Screen Sharing',
    description:
      'High-definition screen sharing with low bandwidth consumption for demos and presentations.',
    icon: ScreenShare,
    tag: 'Collaboration'
  },
  {
    title: 'Role-based Rooms',
    description:
      'Enterprise-grade security with Host and Guest roles, controlled access, and permissions.',
    icon: Shield,
    tag: 'Security'
  },
  
  {
    title: 'Turbo Infrastructure',
    description:
      'Auto-scaling edge servers globally to ensure a smooth experience for every single viewer.',
    icon: Zap,
    tag: 'Performance'
  },
]

export default function CoreFeatures() {
  return (
    <section className="relative py-32 bg-[#09090b]">
      {/* 1. Technical Background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#7C3AED]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px]" />
        {/* Subtle dot pattern */}
        <div className="absolute inset-0 opacity-[0.15] [mask-image:radial-gradient(ellipse_at_center,black,transparent)]" 
             style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-[#7C3AED]" />
            <span className="text-[#A78BFA] text-sm font-bold tracking-widest uppercase">Capabilities</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Engineered for <br/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-500">Professional Performance.</span>
          </h2>
          <p className="mt-6 text-zinc-400 text-lg max-w-xl">
            Everything you need to stream, collaborate, and engage in real-time with a stack built for reliability.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card Gradient Border Effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-b from-white/10 to-transparent rounded-2xl transition-opacity group-hover:from-[#7C3AED]/50" />
              
              <div className="relative h-full p-8 rounded-2xl bg-[#13131a] overflow-hidden transition-all duration-300 group-hover:-translate-y-1">
                
                {/* Internal Card Background Light */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-[#7C3AED]/10 rounded-full blur-3xl group-hover:bg-[#7C3AED]/20 transition-colors" />

                {/* Header: Icon & Tag */}
                <div className="flex items-start justify-between mb-8">
                  <div className="w-12 h-12 rounded-xl bg-black/50 border border-white/10 flex items-center justify-center group-hover:border-[#7C3AED]/50 group-hover:shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-white group-hover:text-[#A78BFA] transition-colors" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 border border-zinc-800 px-2 py-1 rounded-md">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A78BFA] transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-300 transition-colors">
                  {feature.description}
                </p>

                {/* Subtle Decorative Line */}
                <div className="mt-8 h-[1px] w-full bg-gradient-to-r from-white/5 to-transparent group-hover:from-[#7C3AED]/20 transition-all" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Feature Summary */}
        <div className="mt-20 flex flex-wrap justify-center gap-12 text-zinc-500 border-t border-white/5 pt-12">
            <div className="flex flex-col items-center">
                <span className="text-white font-bold text-2xl">99.9%</span>
                <span className="text-xs uppercase tracking-tighter">Uptime SLA</span>
            </div>
            <div className="w-[1px] h-10 bg-white/5 hidden md:block" />
            <div className="flex flex-col items-center">
                <span className="text-white font-bold text-2xl">&lt;200ms</span>
                <span className="text-xs uppercase tracking-tighter">Global Latency</span>
            </div>
            <div className="w-[1px] h-10 bg-white/5 hidden md:block" />
            <div className="flex flex-col items-center">
                <span className="text-white font-bold text-2xl">AES-256</span>
                <span className="text-xs uppercase tracking-tighter">End-to-End Encryption</span>
            </div>
        </div>

      </div>
    </section>
  )
}