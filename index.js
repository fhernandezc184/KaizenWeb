const mongoose = require('mongoose')

mongoose.connect('mongodb+srv://KaizenAdminDb:ElVeranoEsAzul29^@kaizendb.eo6h7ll.mongodb.net/KaizenDb?retryWrites=true&w=majority')

const User = mongoose.model('User', {
  username: String,
  firstName: String,
  lastName : String,
  phoneNumber: String,
  email: String,
  password : String,
  dateOfBirth : Date,
  roles : [String],
  personalRecords :[ {
    exerciseName : String,
    exerciseId : String,
    exerciseMaxWeight : Number,
    exerciseMaxRerps : Number
  }]
})

const createUser = async () => {
  const user = new User({
    username : 'Sadrac44',
    firstName : 'Sadrac',
    lastName : 'Ortiz',
    phoneNumber : '61604415',
    email : '',
    password : 'Test123',
    dateOfBirth : new Date('1990/01/23'),
    roles : ['admin','trainer'],
    personalRecords : []
  })
  const savedUser = await user.save()
  console.log(savedUser)
}

createUser()

const getAllUsers = async () => {
  const users = await User.find()
  console.log(users)
}

//getAllUsers()

const searchUsers = async () => {
  const user = await User.find({username: 'Bigotes.Msi'})
  console.log(user)
}

//searchUsers()

const searchUser = async () => {
  const user = await User.findOne({username: 'Bigotes.Msi'})
   console.log(user)
}

const updateUser = async () =>{
  const user  = await User.findOne({username: 'Sadrac44'})
  console.log(user)
  user.email = 'Sadrac.Ortiz@gmail.com'
  await user.save()
}

//updateUser()

const deleteUser = async () => {
  const user  = await User.findOne({username: 'Sadrac44'})
  console.log(user)
  await user.deleteOne()
}

//deleteUser()