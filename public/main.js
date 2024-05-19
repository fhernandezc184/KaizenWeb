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
          <td scope="row" style="display:none;">${workout._id}</td>
          <td>${formatDate.toLocaleDateString('es-CR')}</td>
          <td>${workout.timeToComplete} minutos</td>
          <td>${workout.workoutType}</td>
          <td><Button class="btn btn-primary" onclick="collapse(this)">Expand</Button></td>              
        </tr>
        <tr class="collapse table-hover mx-auto">
            <td scope="row"/>
            <td colspan=3>
              <table class="table table-hover">
                <tr>
                  <th>Exercise</th>
                  <th>Series</th>
                  <th>Reps</th>
                </tr>
                <tr>
                  ${workout.workoutExercises.map(workoutExercise => {
                    let html = `
                        <td><a href="${workoutExercise.exercise.exerciseVideo}">${workoutExercise.exercise.exerciseName}<a/></td>
                        <td>${workoutExercise.series}</td>
                        <td>${workoutExercise.reps}</td>
                    `
                    return html
                  })}
                </tr>
              </table>
            </td>
        </tr>
        `
      } 
    )
    
    document.querySelector('tbody').innerHTML = workoutsHtml
  })

}

const collapse = (cell) =>{
  var row = cell.parentElement.parentElement;
  var target_row = row.parentElement.children[row.rowIndex];
  if (cell.innerHTML === 'Expand') { 
    target_row.classList.remove('collapse')
    target_row.classList.add('collapsing')
    cell.innerHTML = 'Collapse'
  } else {
    cell.innerHTML = 'Expand';
    target_row.classList.remove('collapsing')
    target_row.classList.add('collapse')
  }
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