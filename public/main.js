const loadInitialTemplate = () =>{
  const template = `
  <div class="container">
    <h1>Workout</h1>
    
    <div>
      <table class="table table-dark">
        <thead>
          <tr>
            <th scope="col" style="display:none;">__id</th>
            <th scope="col">Workout Date</th>
            <th scope="col">Time To Complete</th>
            <th scope="col">Workout Type</th>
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
        let formatDate = new Date(workout.workoutDate)
        workoutsHtml += `        
        <tr>
          <th scope="row" style="display:none;">${workout._id}</th>
          <td>${formatDate.toLocaleDateString('es-CR')}</td>
          <td>${workout.timeToComplete} minutos</td>
          <td>${workout.workoutType}</td>
          <td><Button id="MagicButton">Colapse</Button></td>              
        </tr>
        <tr>
        <table class="table table-dark" id="tableMagic">
        <thead>
          <tr>
            <th scope="col" style="display:none;">__id</th>
            <th scope="col">Workout Date</th>
            <th scope="col">Time To Complete</th>
            <th scope="col">Workout Type</th>
          </tr>
        </thead>
        <tbody>
        </tbody>
        </table>
        </tr>
        `
      } 
    )
    
    document.querySelector('tbody').innerHTML = workoutsHtml
    clickMagicButton()
  })

}


const clickMagicButton = () => {
  var button = document.getElementById('MagicButton')

  button.addEventListener('click', () => {
    alert('Hola 2')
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

  let response = await fetch("/api/workout",{
    method : 'GET',
    mode : 'same-origin',
    headers:{
      'Content-Type': 'application/json'
    }
  })
  listOfWorkouts = Array.from(await response.json())
  return listOfWorkouts;
}