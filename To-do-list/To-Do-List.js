let tasks = [];

function displayTask(){
   let html = "";
   for(let i = 0; i < tasks.length; i++){ 
    html += "<li>" + tasks[i] + "<button onclick = 'removeTask(" + i + ")'>X</button></li>";
   }
    document.getElementById("list").innerHTML = html;
}

function addTask(){
    let task = document.getElementById("text").value;
    if(task === ""){
        return;
    }
        tasks.push(task);
        task.value = "";
        displayTask();
}

function removeTask(r){
    tasks.splice(r, 1);
    displayTask();
}

function clearTasks(){
    tasks = [];
    displayTask();
} 