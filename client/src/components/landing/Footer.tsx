'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Github, Twitter, Globe, GithubIcon } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-[#09090b] pt-16 pb-8 border-t border-white/5 overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[200px] bg-[#7C3AED]/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Brand Column */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-[#7C3AED] blur-md opacity-20 group-hover:opacity-50 transition-opacity" />
                <Image
                  src="/logo.png"
                  alt="StreamFlow Logo"
                  width={32}
                  height={32}
                  className="relative z-10"
                />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Stream<span className="text-[#A78BFA]">Flow</span>
              </span>
            </Link>
            <p className="text-zinc-500 text-sm max-w-[240px] text-center md:text-left leading-relaxed">
              Empowering creators with real-time, ultra-low latency browser streaming.
            </p>
          </div>

          {/* Navigation & Links */}
          <div className="flex flex-col items-center md:items-end gap-6">
            <nav className="flex items-center gap-8 flex-wrap justify-center text-sm font-medium text-zinc-400">
              <Link href="#" className="hover:text-white transition-colors duration-200">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-white transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors duration-200">
                Contact Support
              </Link>
            </nav>

            {/* Social Icons */}
            <div className="flex items-center gap-5 text-zinc-500">
              <Link href="#" className="hover:text-[#7C3AED] transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-[#7C3AED] transition-all duration-300">
                <Github className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-[#7C3AED] transition-all duration-300">
                <Globe className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Divider & Bottom Section */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* System Status (Premium SaaS Touch) */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.1em] font-bold text-emerald-500/80">
              All Systems Operational
            </span>
          </div>

          {/* Copyright */}
          <div className="text-[11px] uppercase tracking-widest text-zinc-600 font-medium">
            &copy; {currentYear} StreamFlow Inc. Crafted for creators.
          </div>
        </div>
      </div>
    </footer>
  )
}