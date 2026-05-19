// sockets/socket.js
const { Server } = require('socket.io')
const Room = require('../models/Room.model')

let io
const activeViewers = {} // { roomId: Set of socketIds }


function initSocket(server) {
  io = new Server(server, {
    cors: {
      origin: 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true,
    },
  })

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id)

    // Join a streaming room
    socket.on('join-room', async ({ roomId, userId }) => {
      socket.join(roomId)
      console.log(`User ${socket.id} joined room ${roomId}`)

      // Track active viewers
      if (!activeViewers[roomId]) activeViewers[roomId] = new Set()
      activeViewers[roomId].add(socket.id)

      // Notify room about new viewer
      io.to(roomId).emit('room-users', activeViewers[roomId].size)
      socket.to(roomId).emit('user-joined', userId)
    })

    // Chat messages
    socket.on('send-message', ({ roomId, ...msgData }) => {
      io.to(roomId).emit('receive-message', msgData)
    })

    // Start stream
    socket.on('start-stream', async ({ roomId }) => {
      io.to(roomId).emit('stream-started')

      // Update room status in DB
      try {
        const room = await Room.findOne({ roomId })
        if (room) {
          room.status = 'live'
          await room.save()
        }
      } catch (err) {
        console.error('Failed to update room status:', err)
      }
    })

    // End stream
    socket.on('end-stream', async ({ roomId }) => {
      io.to(roomId).emit('stream-ended')

      // Update room status in DB
      try {
        const room = await Room.findOne({ roomId })
        if (room) {
          room.status = 'ended'
          await room.save()
        }
      } catch (err) {
        console.error('Failed to update room status:', err)
      }
    })

    // WebRTC signaling
    socket.on('signal', (data) => {
      socket.to(data.roomId).emit('signal', data)
    })

    // Handle disconnect
    socket.on('disconnecting', () => {
      const rooms = Array.from(socket.rooms).filter((r) => r !== socket.id)
      rooms.forEach((roomId) => {
        if (activeViewers[roomId]) {
          activeViewers[roomId].delete(socket.id)
          io.to(roomId).emit('room-users', activeViewers[roomId].size)
        }
      })
      console.log('User disconnected:', socket.id)
    })
  })
}

module.exports = { initSocket }