const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");

// taskForm.addEventListener("submit" function(submit) {
//     submit.preventDefault();
// }); bruhh

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  console.log("Form is submitted successfully!");

  // taskInput.value;
  const taskname = taskInput.value.trim();
  if (taskname === "") {
    console.log("Please enter a task");
  } else {
    console.log(taskname);
  }
});

const tasks = [
  { id: 1, name: "Learn Javacript", completed: false },
  { id: 2, name: "Practice CSS", completed: true },
  { id: 3, name: "Build a website", completed: false },
];
