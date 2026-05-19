// 'use client'

// import Link from 'next/link'
// import { usePathname } from 'next/navigation'
// import { Video, Users } from 'lucide-react'
// import Image from 'next/image'

// export default function Navbar() {
//   const pathname = usePathname() // to highlight active page

//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-[var(--surface)] border-b border-[var(--border-color)]">
//       <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        
//         {/* Logo */}
//         <Link href="/" className="flex items-center gap-2">
//         {/* <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#7C3AED] to-[#A78BFA]" /> */}
//          <Image
//           src="/logo.png"
//           width={40}
//           height={40}
//           alt="logo"
//         />
          
//           <span className="text-[var(--text-primary)] font-semibold tracking-wide">
//             StreamFlow
//           </span>
//         </Link>

//         {/* Navigation Links */}
//         <div className="flex items-center gap-6">
//           {/* Get Started */}
//           <Link
//             href="/register"
//             className={`px-4 py-2 rounded-lg font-medium transition ${
//               pathname === '/register'
//                 ? 'bg-gradient-to-tr from-[#7C3AED] to-[#A78BFA] text-white'
//                 : 'text-[var(--text-primary)] hover:bg-[var(--primary-hover)] hover:text-white'
//             }`}
//           >
//             Get Started
//           </Link>

//           {/* Login */}
//           <Link
//             href="/login"
//             className={`px-4 py-2 rounded-lg font-medium transition ${
//               pathname === '/login'
//                 ? 'bg-gradient-to-tr from-[#7C3AED] to-[#A78BFA] text-white'
//                 : 'text-[var(--text-primary)] hover:bg-[var(--primary-hover)] hover:text-white'
//             }`}
//           >
//             Login
//           </Link>
//         </div>
//       </div>
//     </nav>
//   )
// }


'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

export default function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)

  // Add a subtle background when the user scrolls
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'py-3 bg-[#09090b]/80 backdrop-blur-lg border-b border-white/10 shadow-2xl' 
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center gap-3 group transition-transform active:scale-95"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-[#7C3AED] blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
            <Image
              src="/logo.png"
              width={38}
              height={38}
              alt="logo"
              className="relative z-10"
            />
          </div>
          
          <span className="text-white font-bold text-xl tracking-tight">
            Stream<span className="text-[#A78BFA]">Flow</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-2 sm:gap-4">
          
          {/* Login - Secondary Action */}
          <Link
            href="/login"
            className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 ${
              pathname === '/login'
                ? 'text-white bg-white/10'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Login
          </Link>

          {/* Get Started - Primary Action (CTA) */}
          <Link
            href="/register"
            className={`relative group px-6 py-2.5 rounded-xl font-semibold overflow-hidden transition-all duration-300 active:scale-95 ${
              pathname === '/register'
                ? 'bg-[#7C3AED] text-white'
                : 'bg-white text-black hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]'
            }`}
          >
            {/* Hover Shine Effect */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
            
            <span className="relative z-10">
              {pathname === '/register' ? 'Join Now' : 'Get Started'}
            </span>
          </Link>
        </div>
      </div>

      {/* Subtle Progress Line (Visual Polish) */}
      <div className="absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-[#7C3AED]/30 to-transparent w-full" />
    </nav>
  )
}