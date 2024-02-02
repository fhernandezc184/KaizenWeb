const express = require('express')
const mongoose = require('mongoose')
const user = require('./user.controller')
const app = express()
const port = 3000

app.use(express.json())

mongoose.connect('mongodb+srv://KaizenAdminDb:ElVeranoEsAzul29^@kaizendb.eo6h7ll.mongodb.net/KaizenDb?retryWrites=true&w=majority')



app.get('/user', user.list)
app.post('/user', user.create)
app.get('/user/:id', user.get)
app.put('/user:/id', user.update)
app.patch('/user/:id', user.update)
app.delete('/user/:id', user.destroy)

app.use(express.static("client"))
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