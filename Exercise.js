const mongoose = require('mongoose')

const Exercise = mongoose.model('Exercise', {
  exerciseId : {type : String, required : true},
  exerciseName : {type:String, required: true, minLength : 3},
  exerciseVideo :  {type: String}
})

module.exports = Exercise