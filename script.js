let $=id=>document.getElementById(id);

let button=$("addButton"),
    input=$("taskInput"),
    list=$("taskList"),
    search=$("searchInput"),
    completedCount=$("completedCount"),
    pendingCount=$("pendingCount");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
let deleting=null,editing=null;

tasks=tasks.map(t=>({
    text:t.text||"",
    completed:t.completed||false,
    category:t.category||"General",
    priority:t.priority||"Medium",
    dueDate:t.dueDate||""
}));

function save(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function counters(){
    let c=tasks.filter(t=>t.completed).length;
    completedCount.innerText="✔ Completed : "+c;
    pendingCount.innerText="⏳ Pending : "+(tasks.length-c);
}

function date(d){
    return d?new Date(d+"T00:00:00").toLocaleDateString("en-IN",
        {day:"2-digit",month:"short",year:"numeric"}):"";
}

function overdue(t){
    return t.dueDate&&!t.completed&&
        new Date(t.dueDate+"T00:00:00")<new Date(new Date().setHours(0,0,0,0));
}

function createTask(t){

    let li=document.createElement("li");
    li.taskData=t;

    let check=document.createElement("input");
    check.type="checkbox";
    check.checked=t.completed;

    let info=document.createElement("div");
    info.className="task-info";

    let text=document.createElement("span");
    text.className="task-text";
    text.innerText=t.text;

    let meta=document.createElement("div");
    meta.className="task-meta";

    let cat=document.createElement("span");
    cat.className="badge category-badge";
    cat.innerText=t.category;

    let pri=document.createElement("span");
    pri.className="badge priority-"+t.priority.toLowerCase();
    pri.innerText=t.priority;

    meta.append(cat,pri);

    if(t.dueDate){
        let d=document.createElement("span");
        d.className="badge "+(overdue(t)?"overdue-badge":"due-badge");
        d.innerText=(overdue(t)?"⚠ Overdue: ":"📅 ")+date(t.dueDate);
        meta.append(d);
    }

    info.append(text,meta);

    let edit=document.createElement("button");
    edit.className="edit-btn";
    edit.innerHTML='<i class="fa-solid fa-pen"></i>';

    let del=document.createElement("button");
    del.className="delete-btn";
    del.innerHTML='<i class="fa-solid fa-trash"></i>';

    if(t.completed){
        text.style.textDecoration="line-through";
        text.style.opacity=".6";
    }

    check.onchange=()=>{
        t.completed=check.checked;
        text.style.textDecoration=t.completed?"line-through":"none";
        text.style.opacity=t.completed?".6":"1";
        save();
        counters();
        render();
    };

    edit.onclick=()=>{
        editing=t;
        $("editTaskInput").value=t.text;
        $("editCategoryInput").value=t.category;
        $("editPriorityInput").value=t.priority;
        $("editDueDateInput").value=t.dueDate;
        $("editPopup").style.display="flex";
    };

    del.onclick=()=>{
        deleting=t;
        $("deletePopup").style.display="flex";
    };

    li.append(check,info,edit,del);
    list.appendChild(li);
}

function render(){
    list.innerHTML="";
    tasks.forEach(createTask);
    counters();
}

button.onclick=()=>{
    let text=input.value.trim();

    if(!text){
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text,
        completed:false,
        category:$("categoryInput").value,
        priority:$("priorityInput").value,
        dueDate:$("dueDateInput").value
    });

    input.value="";
    $("dueDateInput").value="";
    save();
    render();
};

input.onkeydown=e=>{
    if(e.key==="Enter")button.click();
};

function filter(type){
    [...list.children].forEach(li=>{
        let t=li.taskData;
        li.style.display=
            type==="all"||
            (type==="completed"&&t.completed)||
            (type==="pending"&&!t.completed)?"":"none";
    });
}

$("allBtn").onclick=()=>filter("all");
$("completedBtn").onclick=()=>filter("completed");
$("pendingBtn").onclick=()=>filter("pending");

search.onkeyup=()=>{
    let value=search.value.toLowerCase();

    [...list.children].forEach(li=>{
        li.style.display=li.innerText.toLowerCase().includes(value)?"":"none";
    });
};

$("cancelDelete").onclick=()=>{
    $("deletePopup").style.display="none";
    deleting=null;
};

$("confirmDelete").onclick=()=>{
    tasks=tasks.filter(t=>t!==deleting);
    save();
    render();
    $("deletePopup").style.display="none";
    deleting=null;
};

$("cancelEdit").onclick=()=>{
    $("editPopup").style.display="none";
    editing=null;
};

$("confirmEdit").onclick=()=>{
    let text=$("editTaskInput").value.trim();

    if(!text){
        alert("Task cannot be empty!");
        return;
    }

    editing.text=text;
    editing.category=$("editCategoryInput").value;
    editing.priority=$("editPriorityInput").value;
    editing.dueDate=$("editDueDateInput").value;

    save();
    render();

    $("editPopup").style.display="none";
    editing=null;
};

let dark=localStorage.getItem("darkMode")==="true";

function darkMode(){
    document.body.classList.toggle("dark-mode",dark);
    $("darkModeBtn").innerHTML=
        `<i class="fa-solid fa-${dark?"sun":"moon"}"></i>`;
}

darkMode();

$("darkModeBtn").onclick=()=>{
    dark=!dark;
    localStorage.setItem("darkMode",dark);
    darkMode();
};

render();