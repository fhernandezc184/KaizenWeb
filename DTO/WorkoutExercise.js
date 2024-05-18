const mongoose = require('mongoose')
const Exercise = require('./Exercise').schema
const WorkoutsExercise = mongoose.model('WorkoutsExercise', {
  exercise : {type : Exercise, require: true},
  series : {type : Number, required : true},
  reps : {type : Number, required : true},
})

module.exports = WorkoutsExercise