// 'use client'

// import { useState } from 'react'
// import { useRouter } from 'next/navigation'
// import {
//   signInWithEmailAndPassword,
//   signInAnonymously,
//   // createUserWithEmailAndPassword,
//   sendPasswordResetEmail,
//   setPersistence,
//   browserLocalPersistence,
//   browserSessionPersistence,
// } from 'firebase/auth'
// import { auth } from '@/src/firebase'

// export default function LoginPage() {
//   const router = useRouter()

//   // Form states
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [rememberMe, setRememberMe] = useState(true)
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)

//   // ----- Handle Email/Password Login -----
//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setError('')
//     setLoading(true)

//     try {
//       // Set persistence based on Remember Me checkbox
//       const persistence = rememberMe ? browserLocalPersistence : browserSessionPersistence
//       await setPersistence(auth, persistence)

//       const userCredential = await signInWithEmailAndPassword(auth, email, password)

// // ✅ GET TOKEN
// const token = await userCredential.user.getIdToken()

// // ✅ SAVE TOKEN
// localStorage.setItem('token', token)

// router.push('/dashboard')

//     } catch (err: any) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   // ----- Handle Guest Login -----
//   const handleGuestLogin = async () => {
//     setError('')
//     setLoading(true)
//     try {
//       const userCredential = await signInAnonymously(auth)

// // ✅ GET TOKEN
// const token = await userCredential.user.getIdToken()

// // ✅ SAVE TOKEN
// localStorage.setItem('token', token)

// router.push('/dashboard')
// await signInAnonymously(auth)
//       router.push('/dashboard')
//     } catch (err: any) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   // ----- Handle Password Reset -----
//   const handleResetPassword = async () => {
//     setError('')
//     if (!email) {
//       setError('Enter your email to reset password')
//       return
//     }
//     try {
//       await sendPasswordResetEmail(auth, email)
//       alert('Password reset email sent!')
//     } catch (err: any) {
//       setError(err.message)
//     }
//   }

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-[var(--background)]">
//       <div className="bg-[var(--surface)] p-8 rounded-xl shadow-lg w-full max-w-md">
//         <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Login</h2>

//         {error && <p className="text-red-500 mb-4">{error}</p>}

//         {/* ----- Login Form ----- */}
//         <form onSubmit={handleLogin} className="flex flex-col gap-4">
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

//           {/* Remember Me */}
//           <label className="flex items-center gap-2">
//             <input
//               type="checkbox"
//               checked={rememberMe}
//               onChange={(e) => setRememberMe(e.target.checked)}
//               className="w-4 h-4 accent-[#7C3AED]"
//             />
//             Remember Me
//           </label>

//           <button
//             type="submit"
//             disabled={loading}
//             className="mt-2 py-2 bg-gradient-to-tr from-[#7C3AED] to-[#A78BFA] text-white font-semibold rounded-lg hover:opacity-90 transition"
//           >
//             {loading ? 'Logging in...' : 'Login'}
//           </button>
//         </form>

//         {/* Forgot Password */}
//         <p className="mt-2 text-sm text-[var(--text-secondary)]">
//           <button
//             type="button"
//             onClick={handleResetPassword}
//             className="text-[#7C3AED] hover:underline"
//           >
//             Forgot Password?
//           </button>
//         </p>

//         {/* Login as Guest */}
//         <button
//           type="button"
//           onClick={handleGuestLogin}
//           className="mt-4 py-2 bg-gray-700 text-white font-semibold rounded-lg hover:opacity-90 transition w-full"
//         >
//           Login as Guest
//         </button>

//         {/* Link to Register */}
//         <p className="mt-4 text-sm text-[var(--text-secondary)] text-center">
//           Don't have an account?{' '}
//           <a href="/register" className="text-[#7C3AED] hover:underline">
//             Register
//           </a>
//         </p>
//       </div>
//     </div>
//   )
// }

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  signInWithEmailAndPassword,
  signInAnonymously,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
} from 'firebase/auth'
import { auth } from '@/src/firebase'
import { Mail, Lock, Loader2, ArrowRight, UserCircle } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()

  // Form states
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [guestLoading, setGuestLoading] = useState(false)

  // ----- Handle Email/Password Login -----
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const persistence = rememberMe ? browserLocalPersistence : browserSessionPersistence
      await setPersistence(auth, persistence)

      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      const token = await userCredential.user.getIdToken()
      localStorage.setItem('token', token)

      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // ----- Handle Guest Login -----
  const handleGuestLogin = async () => {
    setError('')
    setGuestLoading(true)
    try {
      const userCredential = await signInAnonymously(auth)
      const token = await userCredential.user.getIdToken()
      localStorage.setItem('token', token)
      
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setGuestLoading(false)
    }
  }

  // ----- Handle Password Reset -----
  const handleResetPassword = async () => {
    setError('')
    if (!email) {
      setError('Please enter your email address first.')
      return
    }
    try {
      await sendPasswordResetEmail(auth, email)
      alert('Password reset email sent! Please check your inbox.')
    } catch (err: any) {
      setError(err.message)
    }
  }

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-[#09090b] overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#7C3AED] blur-[120px] opacity-20" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#A78BFA] blur-[120px] opacity-10" />

      <div className="relative z-10 w-full max-w-md px-6 py-12">
        <div className="bg-[#18181b]/80 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white tracking-tight">Welcome Back</h2>
            <p className="text-zinc-400 mt-2">Enter your credentials to access your account</p>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-in fade-in slide-in-from-top-1">
              {error}
            </div>
          )}

          {/* ----- Login Form ----- */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-[#7C3AED] transition-colors" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 focus:border-[#7C3AED] transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-sm font-medium text-zinc-300">Password</label>
                <button
                  type="button"
                  onClick={handleResetPassword}
                  className="text-xs text-[#A78BFA] hover:text-[#7C3AED] transition-colors"
                >
                  Forgot password?
                </button>
              </div>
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

            {/* Remember Me */}
            <label className="flex items-center gap-3 cursor-pointer group w-fit">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-white/10 bg-white/5 checked:bg-[#7C3AED] checked:border-[#7C3AED] transition-all"
                />
                <svg className="absolute w-3.5 h-3.5 pointer-events-none hidden peer-checked:block stroke-white mt-1 ml-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <span className="text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">Remember me for 30 days</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="group relative w-full py-3 bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
            >
              <div className="relative z-10 flex items-center justify-center gap-2">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    Sign In <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-white/10"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#18181b] px-2 text-zinc-500">Or continue with</span>
            </div>
          </div>

          {/* Login as Guest */}
          <button
            type="button"
            onClick={handleGuestLogin}
            disabled={guestLoading}
            className="w-full py-3 flex items-center justify-center gap-2 bg-white/5 text-white font-medium rounded-xl border border-white/10 hover:bg-white/10 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {guestLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
              <>
                <UserCircle className="w-5 h-5 text-zinc-400" />
                Explore as Guest
              </>
            )}
          </button>

          {/* Footer Link */}
          <p className="mt-8 text-center text-sm text-zinc-500">
            Don't have an account?{' '}
            <a href="/register" className="text-[#A78BFA] font-semibold hover:text-[#7C3AED] transition-colors underline-offset-4 hover:underline">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}