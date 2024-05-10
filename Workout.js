const mongoose = require('mongoose')
const exercise = require('./Exercise')
const Workout = mongoose.model('Workout', {
  workoutDate : {type : Date, require: true},
  exercise : { type : exercise, required : true},
  series : {type : Number, required : true},
  reps : {type : Number, required : true},
  timeToComplete : {type : Number},
  workoutType : {type : String, requied : true}
  
})