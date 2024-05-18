const express = require('express')
const router = express.Router()
const user = require('../Controllers/user.controller')

router.get('/user', user.list)
router.post('/user', user.create)
router.get('/user/:id', user.get)
router.put('/user:/id', user.update)
router.patch('/user/:id', user.update)
router.delete('/user/:id', user.destroy)

module.exports = router;
