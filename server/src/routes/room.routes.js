const express = require('express')
const router = express.Router()
const firebaseAuth = require('../middlewares/firebaseAuth')
const {
  createRoom,
  getRoomById,
  listRooms,
  updateRoomStatus,
} = require('../controllers/room.controller')


// CREATE ROOM
router.post('/', firebaseAuth, createRoom)
router.put('/:roomId/status', firebaseAuth, updateRoomStatus)

// GET ROOM BY ID
router.get('/', firebaseAuth, listRooms) 
router.get('/:roomId', firebaseAuth, getRoomById)

module.exports = router
