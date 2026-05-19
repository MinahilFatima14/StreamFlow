// 'use client'

// import { useState } from 'react'
// import { useRouter } from 'next/navigation'
// import { auth } from '@/src/firebase'
// import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'

// export default function RegisterPage() {
//   const router = useRouter()
//   const [name, setName] = useState('')
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [confirmPassword, setConfirmPassword] = useState('')
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)

//   const handleRegister = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setError('')

//     if (password !== confirmPassword) {
//       setError("Passwords don't match")
//       return
//     }

//     if (password.length < 6) {
//       setError("Password must be at least 6 characters")
//       return
//     }

//     setLoading(true)
//     try {
//      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
// await updateProfile(userCredential.user, { displayName: name })

// // ✅ GET FIREBASE ID TOKEN
// const token = await userCredential.user.getIdToken()

// // ✅ SAVE TOKEN
// localStorage.setItem('token', token)

// setLoading(false)
// router.push('/dashboard')

//     } catch (err: any) {
//       setError(err.message)
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-[var(--background)]">
//       <div className="bg-[var(--surface)] p-8 rounded-xl shadow-lg w-full max-w-md">
//         <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Register</h2>

//         {error && <p className="text-red-500 mb-4">{error}</p>}

//         <form onSubmit={handleRegister} className="flex flex-col gap-4">
//           <input
//             type="text"
//             placeholder="Full Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//             className="px-4 py-2 rounded-lg bg-[#131325] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="px-4 py-2 rounded-lg bg-[#131325] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="px-4 py-2 rounded-lg bg-[#131325] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
//           />
//           <input
//             type="password"
//             placeholder="Confirm Password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             required
//             className="px-4 py-2 rounded-lg bg-[#131325] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className="mt-2 py-2 bg-gradient-to-tr from-[#7C3AED] to-[#A78BFA] text-white font-semibold rounded-lg hover:opacity-90 transition"
//           >
//             {loading ? 'Registering...' : 'Register'}
//           </button>
//         </form>

//         <p className="mt-4 text-sm text-[var(--text-secondary)]">
//           Already have an account?{' '}
//           <a href="/login" className="text-[#7C3AED] hover:underline">
//             Login
//           </a>
//         </p>
//       </div>
//     </div>
//   )
// }


'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { auth } from '@/src/firebase'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { User, Mail, Lock, ShieldCheck, Loader2, ArrowRight } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError("Passwords don't match")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    setLoading(true)
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(userCredential.user, { displayName: name })

      // ✅ GET FIREBASE ID TOKEN
      const token = await userCredential.user.getIdToken()

      // ✅ SAVE TOKEN
      localStorage.setItem('token', token)

      setLoading(false)
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-[#09090b] overflow-hidden px-4">
      {/* Premium Background Mesh */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#7C3AED] blur-[120px] opacity-20" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#A78BFA] blur-[120px] opacity-10" />

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-[#18181b]/80 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white tracking-tight">Create Account</h2>
            <p className="text-zinc-400 mt-2">Join us and start your journey today</p>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-in fade-in slide-in-from-top-1">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-[#7C3AED] transition-colors" />
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 focus:border-[#7C3AED] transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-[#7C3AED] transition-colors" />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 focus:border-[#7C3AED] transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300 ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-[#7C3AED] transition-colors" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 focus:border-[#7C3AED] transition-all"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-zinc-300 ml-1">Confirm Password</label>
              <div className="relative group">
                <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-[#7C3AED] transition-colors" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 focus:border-[#7C3AED] transition-all"
                />
              </div>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full mt-4 py-3 bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
            >
              <div className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-zinc-500">
              Already have an account?{' '}
              <a 
                href="/login" 
                className="text-[#A78BFA] font-semibold hover:text-[#7C3AED] transition-colors underline-offset-4 hover:underline"
              >
                Sign in instead
              </a>
            </p>
          </div>
        </div>

        {/* Optional: Simple Security Badge */}
        <div className="mt-6 flex justify-center items-center gap-2 text-zinc-600">
          <ShieldCheck className="w-4 h-4" />
          <span className="text-xs font-medium uppercase tracking-widest">Secure Registration</span>
        </div>
      </div>
    </div>
  )
}