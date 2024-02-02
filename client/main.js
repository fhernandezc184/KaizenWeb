const loadInitialTemplate = () =>{
  const template = `
  <div class="container">
    <h1>Workout</h1>
    <form>
      <div class="mb-3">
        <label for="InputExercise" class="form-label">Exercise</label>
        <input  class="form-control" id="InputExercise" aria-describedby="emailHelp">
      </div>
      <div class="mb-3">
        <label for="InputSeries" class="form-label">Series</label>
        <input type="number" class="form-control" id="InputSeries">
      </div>
      <div class="mb-3">
        <label for="InputReps" class="form-label">Reps</label>
        <input type="number" class="form-control" id="InputReps">
      </div>
      <button type="submit" class="btn btn-success">Submit</button>
    </form>
  </div>
  <ul>
  `

  const body = document.getElementById('bootstrapbody');
  body.innerHTML = template;
}

const loadEventListeners = () =>{
  
  let Workout = document.getElementById('Workouts') 

  Workout.addEventListener("click",() => {
    loadInitialTemplate();
  })

}

window.onload = () =>{
  
  //loadInitialTemplate()
  loadEventListeners()
}