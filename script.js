const textarea = document.querySelector("#text textarea");  
    textarea.addEventListener("click", function() {
            this.placeholder = ""; 
        });
        textarea.addEventListener("blur", function() {
            if (this.value === "") {
                this.placeholder = "Add a task. . ."; 
            }
        });  
const task= document.querySelector("#text textarea");
const button = document.querySelector("#addTaskButton")
const tasklist = document.querySelector("#tasklist")
        function addtask(){
            const checkbox= document.createElement("input")
            checkbox.type="checkbox"
            const tasktext = task.value.trim();
            const ol = document.getElementById("tasklist")
            if(tasktext !==""){
                const li = document.createElement("li"); 
                li.textContent= tasktext
                li.append(checkbox)
                tasklist.appendChild(li);

            }
            else{
                alert("Please enter a task before adding!");
            }
        }
        button.addEventListener("click", addtask);
    