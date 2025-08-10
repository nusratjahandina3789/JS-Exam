// Accordion
const acc = document.getElementsByClassName("accordion");
const accordion = Array.from(acc)
accordion.map((accordion)=>{
 accordion.addEventListener("click", function() {
    this.classList.toggle("active");
    const panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
})

// ToDo List
const todoInput = document.getElementById("todoInput");
const todoButton = document.getElementById("todoButton");
const error = document.getElementById("error");
const ul = document.getElementById("ul");
const clearAllBtn = document.getElementById("clearAllBtn");
const deleteSelectedBtn = document.getElementById("deleteSelectedBtn");
todoButton.addEventListener("click", function(){
    if(todoInput.value.trim() === ""){
        error.innerHTML = "Please give me a todo list!";
        return;
    }
     error.innerHTML = "";
     const li = document.createElement("li");
     const checkbox = document.createElement("input");
     checkbox.type = "checkbox";
     const taskText = document.createElement("span");
     taskText.className = "task-text";
     taskText.textContent = todoInput.value;
     const deleteBtn = document.createElement("button");
     deleteBtn.className = "delete-btn";
     deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
     li.appendChild(checkbox);
     li.appendChild(taskText);
     li.appendChild(deleteBtn);
     ul.appendChild(li);
     todoInput.value = "";
     checkbox.addEventListener("change", function(){
        if(this.checked){
            li.classList.add("completed")
        }else{
            li.classList.remove("completed");
        }
     })
     deleteBtn.addEventListener("click", function(){
        li.remove();
     })
     
})
clearAllBtn.addEventListener("click", function(){
    ul.innerHTML = "";
})
deleteSelectedBtn.addEventListener("click", function(){
    const checkboxes = document.querySelectorAll("#ul li input[type = 'checkbox']:checked");
    checkboxes.forEach(checkbox =>{
        checkbox.parentElement.remove();
    })
})
todoInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
       todoButton.click();
    }
})

// Number Guessing
const box = document.querySelector(".box")
const usernameInput = document.querySelector(".usernameInput")
const startBtn = document.querySelector(".startBtn")
const userErr = document.querySelector(".userErr")

const playerOneBox = document.querySelector(".playerOneBox")
const playerOneInput = document.querySelector(".playerOneInput")
const playerOneBtn = document.querySelector(".playerOneBtn")
const playerOneErr = document.querySelector(".playerOneErr")

const playerTwoBoxName = document.querySelector(".playerTwoBoxName")
const playerTwoNameHeading = document.querySelector(".playerTwoNameHeading")
const playerTwoNameInput = document.querySelector(".playerTwoNameInput")
const playerTwoNameBtn = document.querySelector(".playerTwoNameBtn")
const playerTwoNameErr = document.querySelector(".playerTwoNameErr")

const playerOneWin = document.querySelector(".playerOneWin")
const playerTwoWin = document.querySelector(".playerTwoWin")

const playerTwoBox = document.querySelector(".playerTwoBox")
const playerTwoInput = document.querySelector(".playerTwoInput")
const playerTwoBtn = document.querySelector(".playerTwoBtn")


const name = document.querySelector(".name")
const playerTwoName = document.querySelector(".playerTwoName")

const chance = document.querySelector(".chance")

let chanceNumber = 5;

startBtn.addEventListener("click", function () {
    console.log(usernameInput.value);
    if (usernameInput.value == "") {
        userErr.innerHTML = "<h4>Please give your name</h4>";
        // usernameInput.placeholder = "Please give your name"
    } else {
        playerOneBox.style.display = "block"
        box.style.display = "none"
        name.innerHTML = usernameInput.value
        name.style.color = "green"
    }
})
playerOneBtn.addEventListener("click", function () {
    console.log(playerOneInput.value);
    if (playerOneInput.value == "") {
        playerOneErr.innerHTML = "<button>Please give a number</button>";
        // playerOneInput.placeholder = "Please give your name"
    }
    else {
        playerTwoBoxName.style.display = "block"
        playerOneBox.style.display = "none"
        name.innerHTML = playerOneInput.value
    }

})
playerTwoNameBtn.addEventListener("click", function () {
    console.log(playerTwoNameInput.value);
    if (playerTwoNameInput.value == "") {
        playerTwoNameErr.innerHTML = "<h4>Please give your name</h4>";

    }
    else {
        playerTwoBox.style.display = "block"
        playerTwoBoxName.style.display = "none"
        playerTwoName.innerHTML = playerTwoNameInput.value
        playerTwoName.style.color = "green"
    }

})

playerTwoBtn.addEventListener("click", function () {
    if (playerOneInput.value == playerTwoInput.value) {
        console.log("Player 2 is win");
        playerTwoWin.style.display = "block"
        playerTwoBox.style.display = "none"
    }
    else {
        chanceNumber--
        chance.innerHTML = chanceNumber
        if (chanceNumber == 0) {
            playerOneWin.style.display = "block"
            playerTwoBox.style.display = "none"
        } else {
            console.log("Player 1 is win");
        }
    }

})
