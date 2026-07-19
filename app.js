//Now your JavaScript tasks:
// Grab the input fields
// Add listeners to the "Add" buttons
// Create list items dynamically
// Display them in the lists

//for workouts
workoutType = document.getElementById('workout-type');
Reps = document.querySelectorAll('#reps')
sets = document.querySelectorAll('#sets')
btn = document.getElementById('add-workout')

btn.addEventListener('click', function(){
//when we click the button it should copy what does in
// log workout puts and inputs it in workouts
 let workoutType = document.getElementById('workout-type').value
 let workoutList = document.getElementById('workout-list')
  let reps = document.getElementById('reps').value
 let sets = document.getElementById('sets').value
 console.log (sets)
console.log (Reps)

 let newItem = document.createElement('li')
 //this is the correct syntax that you gave 
 newItem.textContent = `${workoutType} - ${sets} sets, ${reps} reps`
 workoutList.appendChild(newItem)
  document.getElementById('workout-type').value = ''
  document.getElementById('sets').value = ''
  document.getElementById('reps').value = ''

})

//for log weight 
//Grab the input fields
// Add listeners to the "Add" buttons
// Create list items dynamically
// Display them in the lists


btnWeight = document.getElementById('add-weight')

btnWeight.addEventListener('click', function(){
  
  let weightInput = document.getElementById('weight-input').value
  let weightDate = document.getElementById('weight-date').value
  console.log(weightDate)
  let newLogWeight= document.createElement('li')
  newLogWeight.textContent = `Weight (kg): ${weightInput} Date: ${weightDate}`
  weightList=document.getElementById('weight-list')
  weightList.appendChild(newLogWeight)
  document.getElementById('weight-input').value = ''
  document.getElementById('weight-date').value = ''



})