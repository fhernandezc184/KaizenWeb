const mongoose = require('mongoose')

const Exercises = mongoose.model('Exercise', {
  exerciseName : {type:String, required: true, minLength : 3},
  exerciseVideo :  {type: String}
})

module.exports = Exercises