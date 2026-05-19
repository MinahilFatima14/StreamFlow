// room.controller.js
const Room = require('../models/Room.model')
const crypto = require('crypto')

/**
 * Create a new streaming room
 * POST /rooms/
 */
const createRoom = async (req, res) => {
  try {
    const { uid } = req.user

    // Generate a short unique roomId
    const roomId = crypto.randomBytes(4).toString('hex')

    const room = await Room.create({
      roomId,
      hostId: uid,
      status: 'waiting', // default status
    })

    return res.status(201).json({
      roomId: room.roomId,
      roomUrl: `/room/${room.roomId}`,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: 'Failed to create room' })
  }
}

/**
 * Get room details by roomId
 * GET /rooms/:roomId
 */
const getRoomById = async (req, res) => {
  try {
    const { roomId } = req.params

    const room = await Room.findOne({ roomId })

    if (!room) {
      return res.status(404).json({ message: 'Room not found' })
    }

    return res.json({
      roomId: room.roomId,
      title: room.title,
      status: room.status,
      hostId: room.hostId,
      createdAt: room.createdAt,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: 'Failed to fetch room' })
  }
}

/**
 * List all rooms (for dashboard)
 * GET /rooms/
 */
const listRooms = async (req, res) => {
  try {
    const rooms = await Room.find().sort({ createdAt: -1 })
    // Optional: Only return fields needed for dashboard
    const roomList = rooms.map((r) => ({
      roomId: r.roomId,
      title: r.title,
      status: r.status,
      hostId: r.hostId,
      createdAt: r.createdAt,
      isLive: r.status === 'live',
    }))

    return res.json(roomList)
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: 'Failed to list rooms' })
  }
}

/**
 * Update room status (live / ended)
 * PUT /rooms/:roomId/status
 */
const updateRoomStatus = async (req, res) => {
  try {
    const { roomId } = req.params
    const { status } = req.body

    if (!['waiting', 'live', 'ended'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' })
    }

    const room = await Room.findOne({ roomId })

    if (!room) {
      return res.status(404).json({ message: 'Room not found' })
    }

    // Only host can update
    if (room.hostId !== req.user.uid) {
      return res.status(403).json({ message: 'Forbidden: Only host can update status' })
    }

    room.status = status
    await room.save()

    return res.json({
      roomId: room.roomId,
      status: room.status,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: 'Failed to update room status' })
  }
}

module.exports = {
  createRoom,
  getRoomById,
  listRooms,
  updateRoomStatus,
}