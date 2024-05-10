const loadInitialTemplate = () =>{
  const template = `
  <div class="container">
    <h1>Workout</h1>
    
    <div>
      <table class="table table-dark">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">First</th>
            <th scope="col">Last</th>
            <th scope="col">Handle</th>
          </tr>
        </thead>
        <tbody>
        </tbody>
      </table>
    </div>

  </div>
  <ul>
  `
  const body = document.getElementById('bootstrapbody');
  body.innerHTML = template;
}

const loadEventListeners = () =>{
  
  let workoutsHtml = ''
  let Workout = document.getElementById('Workouts') 
  Workout.addEventListener("click",async () => {
    loadInitialTemplate();
    var workouts = await getWorkoutsFromDatabase();
    //addFromListener();

    workouts.map(
      workout =>{
        workoutsHtml += `
        <tr>
          <th scope="row">${workout._id}</th>
          <td>${workout.username}</td>
          <td>${workout.firstName}</td>
          <td>${workout.lastName}</td>
        </tr>
        `
      }
    )
    document.querySelector('tbody').innerHTML = workoutsHtml
  })

}

const addFromListener = () => {
  const workoutForm = document.getElementById('workout-form');
  workoutForm.onsubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(workoutForm);
    const data = Object.fromEntries(formData.entries());
    console.log(JSON.stringify(data));
  }
}

window.onload = () =>{
  loadEventListeners();
}


const displayNewWorkoutCreation = () =>{
  const exerciseForm = `
    <form id="workout-form" >
      <div class="mb-3">
        <label for="InputExercise" class="form-label">Exercise</label>
        <input  class="form-control" id="InputExercise" aria-describedby="emailHelp" name="exerciseName">
      </div>
      <div class="mb-3">
        <label for="InputSeries" class="form-label">Series</label>
        <input type="number" class="form-control" id="InputSeries" name="series">
      </div>
      <div class="mb-3">
        <label for="InputReps" class="form-label">Reps</label>
        <input type="number" class="form-control" id="InputReps" name="reps">
      </div>
      <button type="submit" class="btn btn-success">Submit</button>
    </form>
`
}


const  getWorkoutsFromDatabase = async () =>{
  listOfWorkouts = []

  let response = await fetch("/user",{
    method : 'GET',
    mode : 'same-origin',
    headers:{
      'Content-Type': 'application/json'
    }
  })
  listOfWorkouts = Array.from(await response.json())
  return listOfWorkouts;
}