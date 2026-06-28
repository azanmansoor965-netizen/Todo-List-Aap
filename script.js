let todolist = [];

function addingTask(){
    let inputfield = document.getElementById("task-input");
let newTask = inputfield.value;
alert("Add Task First!!");
return;
};


todolist.push(newTask;)
inputfield.value="";
showlist();

function addingTask(){

}
function showlist(){
let delieveryBox = document.getElementById("list-container")
let finalHTML = "";
for (let i=0; i <todolist.length; i++){
finalHTML = finalHTML +
<p>
${todolist[i]}
<button onclick = "editTask(${i})" >Edit</button>
<button onclick = "deleteTask(${i})" style= "background-color:red;" >Delete</button>
</p>




}
delieveryBox.innerHTML = finalHTML;
function deleteTask(index) {
    todolist.splice(index, 1);
    showlist();
}
}