// 'use client'

// import Link from 'next/link'


// export default function HeroSection() {
//   return (
//     <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--background)]">
      
//       {/* Background Glow */}
//       <div className="absolute inset-0">
//         <div className="absolute top-1/3 left-1/2 -translate-x-1/2  w-[800px] h-[700px] bg-[#7C3AED]/20 rounded-full blur-[120px]" />
//       </div>

//       {/* Content */}
//       <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        
//         {/* Badge */}
//         <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full  text-[#EDEDF5] text-sm bg-[#A78BFA] mb-6">
//           Real-time Browser Streaming
//         </div>

//         {/* Headline */}
//         <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-black leading-tight">
//           Go Live Instantly.
//           <br />
//           <span className="text-[#7C3AED]">Stream Without Limits.</span>
//         </h1>

//         {/* Subheading */}
//         <p className="mt-6 text-base md:text-lg text-black max-w-2xl mx-auto">
//           A browser-based live streaming platform 
//         </p>

//         {/* CTAs */}
//         <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          
//           <Link
//             href="/stream"
//             className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#7C3AED] text-[#EDEDF5]font-medium hover:bg-[#6D28D9] transition shadow-lg shadow-[#7C3AED]/30"
//           >
//             Start Streaming
//           </Link>

//           <Link
//             href="/demo"
//             className="w-full sm:w-auto px-8 py-3 rounded-xl border bg-[#7C3AED] border-[#EDEDF5]/15 text-[#EDEDF5] hover:bg-[#6D28D9] transition"
//           >
//             View Demo
//           </Link>
//         </div>

//       </div>
//     </section>
//   )
// }


'use client'

import Link from 'next/link'
import { Play, Sparkles, ArrowRight, Monitor } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#09090b]">
      
      {/* 1. Premium Background Layering */}
      <div className="absolute inset-0 z-0">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        {/* Animated Mesh Glows */}
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-[#7C3AED]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-[#A78BFA]/10 rounded-full blur-[100px]" />
      </div>

      {/* 2. Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        
        {/* Premium Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 backdrop-blur-md mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Sparkles className="w-3.5 h-3.5 text-[#A78BFA]" />
          <span className="text-[#A78BFA] text-xs md:text-sm font-medium tracking-wide uppercase">
            Real-time Browser Streaming
          </span>
        </div>

        {/* High-Impact Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1] mb-8">
          Go Live <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500">Instantly.</span>
          <br />
          <span className="relative">
            <span className="relative z-10 text-[#7C3AED]">Stream Without Limits.</span>
            <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#7C3AED]/20 -z-10" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 10C50 2 150 2 299 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        {/* Balanced Subheading */}
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 leading-relaxed mb-12">
          Experience the next generation of browser-based broadcasting. 
          No heavy software, no latency—just pure high-quality streaming in one click.
        </p>

        {/* Enhanced Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link
            href="/stream"
            className="group relative w-full sm:w-auto px-8 py-4 bg-[#7C3AED] text-white font-bold rounded-2xl transition-all duration-300 hover:bg-[#6D28D9] hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] active:scale-95 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
            <span className="flex items-center justify-center gap-2">
              Start Streaming <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          <Link
            href="/demo"
            className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-2xl backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/20 active:scale-95"
          >
            <span className="flex items-center justify-center gap-2">
              <Play className="w-4 h-4 fill-current" /> View Demo
            </span>
          </Link>
        </div>

        {/* 3. Social Proof / Feature Strip */}
        <div className="mt-20 pt-10 border-t border-white/5 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 text-white font-medium">
                <Monitor className="w-5 h-5 text-[#7C3AED]" />
                <span>4K Resolution</span>
            </div>
            <div className="flex items-center gap-2 text-white font-medium">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span>Ultra-Low Latency</span>
            </div>
            <div className="flex items-center gap-2 text-white font-medium">
                <span className="text-xl font-bold">01</span>
                <span>Click Setup</span>
            </div>
        </div>
      </div>
    </section>
  )
}