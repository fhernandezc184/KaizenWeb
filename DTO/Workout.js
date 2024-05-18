const mongoose = require('mongoose')
const WorkoutExercise = require('./WorkoutExercise').schema
const Workouts = mongoose.model('Workout', {
  workoutDate : {type : Date, require: true},
  workoutExercises : { type : [WorkoutExercise], required : true},
  timeToComplete : {type : Number},
  workoutType : {type : String, requied : true}
  

})

module.exports = Workouts