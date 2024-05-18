const mongoose = require('mongoose')
const Workout = require('./DTO/Workout')
mongoose.connect('mongodb+srv://KaizenAdminDb:ElVeranoEsAzul29^@kaizendb.eo6h7ll.mongodb.net/KaizenDb?retryWrites=true&w=majority')

const createWorkout = async () =>{
  const workout = new Workout({
    workoutDate : '5/18/2024',
    workoutExercises : [
      {
        exercise : {
          exerciseName : 'Curl',
          exerciseVideo : 'https://www.wikihow.com/images/thumb/0/07/Do-Bicep-Curls-Step-4-Version-5.jpg/550px-nowatermark-Do-Bicep-Curls-Step-4-Version-5.jpg.webp'
        },
        series : 4,
        reps :  12
      }
    ],
    timeToComplete : 80,
    workoutType : 'Fuerza'
  })
  const savedWorkout = workout.save();
  console.log(savedWorkout)
}

createWorkout()