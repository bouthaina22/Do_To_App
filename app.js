let input = document.getElementById("input");
let submit = document.getElementById("submit");
let tasksContainer = document.querySelector(".tasks");
let dataTasks;
let counter = document.querySelector(".counter");

if(localStorage.tasks != null){
    dataTasks = JSON.parse(localStorage.tasks);
}else{
    dataTasks = [];
}

submit.onclick = function(){

    if(dataTasks.length < 7){

    let newTask = {
        task: input.value,
    };

    if(input.value != ''){

        dataTasks.push(newTask);

        localStorage.setItem("tasks", JSON.stringify(dataTasks));

        clearData();

        showData();
    }
    }else{
        alert("Maximum tasks is 7");
    }

}

function clearData(){
    input.value = '';
}

function showData(){

    let content = '';

    for(let i = 0; i < dataTasks.length; i++){

        content += `
            <div class="task">
                ${dataTasks[i].task}

                <button onclick="deleteTask(${i})" class="delete-btn">
                    Delete
                </button>

            </div>
        `;
    }

    tasksContainer.innerHTML = content;
    updateCounter();
}

showData();

function deleteTask(i){

    dataTasks.splice(i , 1);

    localStorage.tasks = JSON.stringify(dataTasks);

    showData();
}

function updateCounter(){
    counter.innerHTML = `
        ${dataTasks.length} / 7 Tasks
    `;
}
