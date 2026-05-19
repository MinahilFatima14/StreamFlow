'use client'

import Link from 'next/link'
import { ArrowRight, Sparkles, Zap } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="relative py-32 bg-[#09090b] overflow-hidden">
      
      {/* 1. Background Visuals (The "Glow") */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#7C3AED]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,#7C3AED05)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        
        {/* 2. The Premium Container */}
        <div className="relative p-12 md:p-20 rounded-[3rem] bg-zinc-900/50 backdrop-blur-xl border border-white/10 overflow-hidden text-center">
          
          {/* Decorative Corner Accents */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-[#7C3AED]/10 to-transparent opacity-50" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-[#A78BFA]/10 to-transparent opacity-50" />

          <div className="relative z-10 max-w-2xl mx-auto">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4 text-[#A78BFA]" />
              Step into the future of broadcasting
            </div>

            {/* Headline with Gradient */}
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
              Ready to bring your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#C4B5FD]">
                vision to life?
              </span>
            </h2>

            {/* Subheading */}
            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12">
              Join thousands of creators who have simplified their workflow. 
              Broadcast instantly with zero downloads and ultra-low latency.
            </p>

            {/* Premium CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/stream"
                className="group relative w-full sm:w-auto px-10 py-5 bg-white text-black font-bold text-lg rounded-2xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] active:scale-95 overflow-hidden"
              >
                {/* Button Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Start Streaming Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>

            {/* Supporting Detail */}
            <div className="mt-8 flex items-center justify-center gap-6 text-zinc-500 text-sm font-medium">
                <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#7C3AED]" />
                    No credit card required
                </div>
                <div className="w-1 h-1 bg-zinc-800 rounded-full" />
                <div className="flex items-center gap-2">
                    Free forever for small teams
                </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}