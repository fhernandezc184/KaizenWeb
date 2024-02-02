const mongoose = require('mongoose')


const Users = mongoose.model('User', {
  username: {type: String, required: true, minLength: 3},
  firstName:  {type: String, required: true, minLength: 3},
  lastName :  {type: String, required: true, minLength: 3},
  phoneNumber:  {type: String, required: true, minLength: 8},
  email:  {type: String, required: true},
  password :  {type: String, required: true, minLength: 8},
  dateOfBirth :  {type: String, required: true, minLength: 3},
  roles : [String],
  personalRecords :[ {
    exerciseName : String,
    exerciseId : String,
    exerciseMaxWeight : Number,
    exerciseMaxRerps : Number
  }]
})

module.exports = Users