document.addEventListener('DOMContentLoaded',()=>{
    const todoinput=document.getElementById("todo-input");
    const todobtn=document.getElementById("add-task-btn")
    const todolist=document.getElementById("todo-list");

    let tasks=JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => {rendertasks(task)});

    todobtn.addEventListener('click',()=>{
        const value=todoinput.value.trim();
        if(value==="") return;
        const newtask ={
            id:Date.now(),
            text:value,
            completed:false,
        }
        tasks.push(newtask);
        saveTask();
        rendertasks(newtask);
        todoinput.value="";
        console.log(tasks);
    })
    function rendertasks(task){
        console.log(task.text);
        const li=document.createElement('li');
        li.setAttribute('data-id',task.id);
        if(task.completed) li.classList.add('completed'); 
        li.innerHTML=`<span>${task.text}</span>
        <button>delete</button>`;
        li.addEventListener('click',(e)=>{
            if(e.target.tagName==='BUTTON') return;
            task.completed= !task.completed;
            li.classList.toggle('completed');
            saveTask();
        })
        li.querySelector('button').addEventListener('click',(e)=>{
            e.stopPropagation();
            tasks=tasks.filter(t=> t.id!==task.id);
            li.remove();
            saveTask();
        })
        todolist.appendChild(li);
    }
    function saveTask(){
        localStorage.setItem('tasks',JSON.stringify(tasks));
    }
})