const Workout = {
  get: (req, res) => {
    res.status(200).send('Getting Workout')
  }, 
  list : (req, res) =>{
    res.status(200).send('Getting Workouts')
  },
  create: (req, res) =>{
    res.status(201).send('Creating Workout')
  },
  update: (req, res) =>{
    res.status(204).send('Updating Workout')
  },
  destroy: (req, res) => {
    res.status(204).send('Removing Workout')
  }
}
module.exports = Workout