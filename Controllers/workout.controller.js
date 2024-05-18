const Workouts = require('../DTO/Workout')
const Workout = {
  get: async (req, res) => {
    const { id } = req.params
    const workout = await Workouts.findOne({ _id : id })
    res.status(200).send(workout)
  }, 
  list : async (req, res) =>{
    const workouts = await Workouts.find()
    res.status(200).send(workouts)
  },
  create: async (req, res) =>{
    console.log(req.body)
    const workout = new Workouts(req.body)
    const savedWorkout = await workout.save()
    res.status(201).send(savedWorkout._id)
  },
  update: async (req, res) =>{
    const { id } = req.params
    const workout = await Workouts.findOne({ _id : id })
    Object.assign(workout, req.body)
    await workout.save()
    res.status(204)
  },
  destroy: async (req, res) => {
    const { id } = req.params
    const workout = await Workouts.findOne({ _id : id })
    if(workout){
      workout.deleteOne()
    }
    res.status(204)
  }
}
module.exports = Workout