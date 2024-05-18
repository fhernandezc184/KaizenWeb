const express = require('express')
const router = express.Router()
const workout = require('../Controllers/workout.controller')

router.get('/workout', workout.list)
router.post('/workout', workout.create)
router.get('/workout/:id', workout.get)
router.put('/workout:/id', workout.update)
router.patch('/workout/:id', workout.update)
router.delete('/workout/:id', workout.destroy)

module.exports = router