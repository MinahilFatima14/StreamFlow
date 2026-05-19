'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { auth } from '@/src/firebase'
import { onAuthStateChanged, signOut, User } from 'firebase/auth'
import toast, { Toaster } from 'react-hot-toast'
import { PlusCircle, Copy } from 'lucide-react'

export default function DashboardPage() {
  const router = useRouter()

  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [creatingRoom, setCreatingRoom] = useState(false)
  const [roomCode, setRoomCode] = useState('')
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const [rooms, setRooms] = useState<any[]>([])
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
  const fetchRooms = async () => {
    try {
      const token = await auth.currentUser?.getIdToken();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/rooms/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setRooms(data); // This fills your list with real rooms from DB
      }
    } catch (err) {
      console.error("Failed to fetch rooms", err);
    }
  };

  if (user) fetchRooms();
}, [user]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push('/login')
        return
      }
      setUser(currentUser)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [router])

  const handleCreateRoom = async () => {
    try {
      setCreatingRoom(true)
      setError('')
      const token = await user?.getIdToken()
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/rooms/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      })

      if (!res.ok) throw new Error('Failed to create room')
      const data = await res.json()
      toast.success('Room created!')
      router.push(`/room/${data.roomId}`)
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
      toast.error(err.message || 'Something went wrong')
    } finally {
      setCreatingRoom(false)
    }
  }

  const handleJoinRoom = () => {
    if (!roomCode) return
    router.push(`/room/${roomCode}`)
  }

  const handleLogout = async () => {
    await signOut(auth)
    router.push('/login')
  }

  const filteredRooms = rooms.filter((r) =>
    r.id?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="space-y-2 w-64">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-16 rounded-xl bg-white/10 animate-pulse"
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-6vh)] pt-[6vh] bg-gradient-to-br from-[#0f0f1a] to-[#1a1a2e] text-white flex relative">
      <Toaster position="top-right" />

      {/* Sidebar */}
      <div className="w-64 bg-white/5 backdrop-blur-xl p-6 hidden md:flex flex-col justify-between border-r border-white/10">
        <div>
          <h1 className="text-2xl font-bold mb-8"></h1>
          <nav className="space-y-4 text-sm">
            <p className="opacity-70 hover:opacity-100 cursor-pointer">Dashboard</p>
            <p className="opacity-70 hover:opacity-100 cursor-pointer">Rooms</p>
            <p className="opacity-70 hover:opacity-100 cursor-pointer">Settings</p>
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="text-sm opacity-70 hover:opacity-100"
        >
          Logout
        </button>
      </div>

      {/* Main */}
      <div className="flex-1 p-6 md:p-10 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">Welcome 👋</h2>
            <p className="text-sm opacity-70">
              {user?.isAnonymous ? 'Guest User' : user?.email}
            </p>
          </div>

          <button
            onClick={handleCreateRoom}
            disabled={creatingRoom}
            className="px-6 py-3 rounded-xl font-semibold bg-gradient-to-tr from-purple-600 to-indigo-500 hover:scale-[1.03] active:scale-[0.98] transition shadow-lg shadow-purple-900/30 disabled:opacity-50"
          >
            {creatingRoom ? 'Creating Room...' : 'Create New Room'}
          </button>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur flex flex-col">
            <p className="text-sm opacity-70">Total Rooms</p>
            <h3 className="text-2xl font-bold">{rooms.length}</h3>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur flex flex-col">
            <p className="text-sm opacity-70">Active Rooms</p>
            <h3 className="text-2xl font-bold">
              {rooms.filter((r) => r.isLive).length}
            </h3>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur flex flex-col">
            <p className="text-sm opacity-70">Account</p>
            <h3 className="text-sm font-medium mt-1 truncate">
              {user?.email || 'Guest'}
            </h3>
          </div>
        </div>

        {/* Actions */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Join Room */}
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur">
            <p className="text-sm mb-2 opacity-70">Join Room</p>
            <div className="flex gap-2">
              <input
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
                placeholder="Enter room code"
                className="flex-1 px-3 py-2 rounded-lg bg-black/40 outline-none focus:ring-2 ring-indigo-500"
              />
              <button
                onClick={handleJoinRoom}
                className="px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500"
              >
                Join
              </button>
            </div>
          </div>

          {/* Quick Tip Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-tr from-indigo-600/20 to-purple-600/20 border border-white/10">
            <p className="text-sm opacity-80">Tip</p>
            <p className="text-sm mt-1 opacity-70">
              Share your room link with friends to start watching together instantly.
            </p>
          </div>
        </div>

        {/* Search & Rooms */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Search rooms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-3 rounded-lg bg-black/40 outline-none focus:ring-2 ring-indigo-500 placeholder:text-gray-400"
          />

          {filteredRooms.length === 0 ? (
            <p className="opacity-70 text-sm">No rooms found</p>
          ) : (
            <div className="space-y-3">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  className="flex justify-between items-center bg-black/30 px-4 py-3 rounded-xl hover:bg-black/40 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-700 flex items-center justify-center font-bold text-white">
                      {room.id.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium">Room {room.id}</p>
                      <p className="text-xs flex items-center gap-1 opacity-60">
                        {room.isLive && (
                          <span className="inline-block w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
                        )}
                        {room.isLive ? 'Live' : 'Offline'}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => router.push(`/room/${room.id}`)}
                      className="px-3 py-1 text-sm bg-indigo-600 rounded-lg hover:bg-indigo-500"
                    >
                      Join
                    </button>
                    <button
                      onClick={() =>
                        navigator.clipboard.writeText(
                          `${window.location.origin}/room/${room.id}`
                        )
                      }
                      className="px-3 py-1 text-sm bg-white/10 rounded-lg hover:bg-white/20"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {error && (
          <div className="text-red-400 text-sm">{error}</div>
        )}
      </div>
    </div>
  )
}