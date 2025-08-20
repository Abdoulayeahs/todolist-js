let todos = [
    {
        title: "Premiere tache",
        date: 123456,
        completed: true
    },
    {
        title: "Deuxieme tache",
        date: 123465,
        completed: true
    },
];

export function showTodos(todos){
    const ul = document.querySelector("#todos")
    ul.innerHTML = ''
    for(let i = 0; i < todos.length; i++){
        const todo = todos[i]
        const li = document.createElement("li")
        li.innerText = todo.title
        const deleteBtn = document.createElement("button")
        deleteBtn.innerText = "Supprimer"
        deleteBtn.setAttribute("id", `todo-${todo.date}`)
        li.appendChild(deleteBtn)

        ul.prepend(li)
    }
};

export function addTodo(todos, title){
    const todo = {
        title: title,
        date: Date.now(),
        completed: false,
    }

    todos.push(todo)
    showTodos(todos)
}

export function addNewTodoListener(){
    const addTodoButton = document.querySelector("#addNewTodo")

    addTodoButton.addEventListener("submit", function(event){
        event.preventDefault()
        const form = event.currentTarget
        const data = new FormData(form)
        const title = data.get("title")

        if(title !== ""){
            let todo = {
                title:title,
                date: Date.now(),
                completed: false,
            }
            todos.push(todo)
            showTodos(todos)
            document.querySelector('#title').value = ""
        }
        
    })

}

export function deleteTodoListener(){
    let todosListe = []
    for(let i = 0; i < todos.length; i++){
        todosListe[i] = document.querySelector(`#todo-${todos[i].date}`)
        
        // todosListe[i].addEventListener("click", function(){
        //     // todos.splice(i, 1)
        //     console.log(todosListe)
            
        // })
        todosListe[0].addEventListener('click', function(){
            console.log(todosListe)
        })
    }
    showTodos(todos)
}