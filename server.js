const express = require('express')
const mongoose = require('mongoose')
const workout = require('./Controllers/workout.controller')
const userRouter = require('./Router/user.router')
const workoutRouter = require('./Router/workout.router')
const app = express()
const port = 4000

app.use(express.json())
app.use(express.static("public"))
//app.use('/api/', userRouter)
app.use('/api/', workoutRouter)

mongoose.connect('mongodb+srv://KaizenAdminDb:ElVeranoEsAzul29^@kaizendb.eo6h7ll.mongodb.net/KaizenDb?retryWrites=true&w=majority')


app.get('/', (req, res)=>{
  res.sendFile(`${__dirname}/index.html`)
})
app.get('*', (req, res) =>{
  res.status(404).send('Esta pagina no existe')
})
app.post('*', (req, res) =>{
  res.status(404).send('Esta pagina no existe')
})
app.listen(port, () =>{
  console.log('App starting')
})

module.exports = app;