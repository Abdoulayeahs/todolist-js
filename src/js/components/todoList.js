import { CURRENT_PAGINATION, CURRENT_URL, DEFAULT_PAGINATION, fetchJSON, loadTodos, URL } from "../functions/api.js"
import { createElement } from "../functions/dom.js"
import { PaginationLinks } from "./pagination.js"

/**
 * @typedef {object} Todo
 * @property {number} id
 * @property {string} title
 * @property {boolean} completed
 */
export class todoList {

    /**
     * @type {Todo[]}
     */
    #todos = []
    #todosFilterUrl 

    /**
     * @type {HTMLUListElement}
     */
    #listElement = []

    /**
     * @param {Todo[]}
     */
    constructor(todos){
        // On verifie si l'objet todos de type pagination ou non puis on recupere le tabelau coontenant les taches
        if(todos.data){
            this.#todos = todos.data
        }
        else{
            this.#todos = todos
        }
    }

    /**
     * 
     * @param {HTMLElement} element 
     */
    appendTo(element){
        element.innerHTML = `
            <form class="d-flex pb-4">
                <input required="" class="form-control" type="text" placeholder="Ajouter une tache..." name="title">
                <button class="btn btn-primary">Ajouter</button>
            </form>
            <main>
                <div class="btn-group mb-4 filter" role="group" id="filter">
                    <button type="button" class="btn btn-outline-primary active" data-filter="all">Toutes</button>
                    <button type="button" class="btn btn-outline-primary" data-filter="todo">A faire</button>
                    <button type="button" class="btn btn-outline-primary" data-filter="done">Faites</button>
                </div>
                    <ul class="list-group">
                    </ul>
            </main>
                <nav aria-label="Page navigation">
                    <ul class="pagination justify-content-end" id="pagination">
                    </ul>
                </nav>
        `
        this.#listElement = element.querySelector(".list-group")
        for(let todo of this.#todos){
            const task = new todoListItem(todo)
            this.#listElement.append(task.element)
        }
        element.querySelector("form").addEventListener("submit", (event) => this.#onSubmit(event))
        element.querySelectorAll('.btn-group button').forEach(button => {
            button.addEventListener('click', (event) => this.#toggleFilter(event))
        })
    }

    /**
     * 
     * @param {SubmitEvent} event 
     */
    #onSubmit(event){
        event.preventDefault()
        const form = event.currentTarget
        const title = new FormData(form).get("title").toString().trim()
        if(title === ""){
            return
        }
        const todo = {
            id: `${Date.now()}`,
            title: title,
            completed: false
        }
        const item = new todoListItem(todo)
        this.#addTodo(todo)
        // this.#listElement.prepend(item.element)
        form.reset()
    }

    async #addTodo(todo){
        const res = await fetchJSON(`${URL}`,{}, {
            method: 'POST',
            body: JSON.stringify(todo)
        });
    }

    /**
     * 
     * @param {PointerEvent} event 
     */
   async  #toggleFilter (event){
        event.preventDefault()
        const filter = event.currentTarget.getAttribute("data-filter")
        // event.currentTarget.parentElement.querySelector(".active").classList.remove('active')
        // event.currentTarget.classList.add("active")


        if(filter === 'todo'){
            // this.#listElement.classList.add("hide-completed")
            // this.#listElement.classList.remove("hide-todo")

           const url = `${URL}?completed=false`
            loadTodos(url)

        }
        else if(filter === 'done'){
            // this.#listElement.classList.add("hide-todo")
            // this.#listElement.classList.remove("hide-completed")

            const url = `${URL}?completed=true`
            loadTodos(url)
        }
        else{
            // this.#listElement.classList.remove("hide-todo")
            // this.#listElement.classList.remove("hide-completed")

            loadTodos(URL, DEFAULT_PAGINATION)
        }
    }

    filter(CurrentUrl){
        const filter = document.querySelectorAll(".btn-group button").forEach(button => {
            const active = button.classList.contains("active")
            if(active){
                button.classList.remove("active")
            }
            if(button.getAttribute("data-filter") === "all" && !CurrentUrl.includes('completed')){
                button.classList.add('active')

            }
            if(button.getAttribute("data-filter") === "done" && CurrentUrl.includes('completed=true')){
                button.classList.add('active')

            }
            if(button.getAttribute("data-filter") === "todo" && CurrentUrl.includes('completed=false')){
                button.classList.add('active')
            }
        })
    }
}


class todoListItem {

    /**
     * @type {HTMLElement}
     */
    #element 
    #todo_id 
    #todo_title

    /**
     * 
     * @param {Todo} todo 
     */
    constructor(todo){
        const id = `todo-${todo.id}`
        this.#todo_id = todo.id
        this.#todo_title = todo.title

        const li = createElement("li", {
            class: "todo list-group-item d-flex align-items-center"
        })
        this.#element = li

        const checkbox = createElement("input", {
            type: "checkbox",
            class: "form-check-input",
            name: id,
            id: id,
            checked: todo.completed ? '' : null
        })
        const label = createElement("label", {
            for: id,
            class: "ms-2 form-check-label"
        })
        label.innerText = todo.title
        const button = createElement("button", {
            class: "ms-auto btn btn-danger btn-sm"
        })
        button.innerHTML = '<i class="bi-trash"></i>'

        li.append(checkbox)
        li.append(label)
        li.append(button)

        this.toggle(checkbox)

        button.addEventListener("click", (event) => this.remove(event))
        // checkbox.addEventListener("change", (event) => this.toggle(event.currentTarget))
        checkbox.addEventListener("change", (event) => this.updateTodoStatus(this.#todo_id, event.currentTarget.checked))

    }

    /**
     * 
     * @return {HTMLElement} 
     */
    get element(){
        return this.#element
    }

    /**
     * 
     * @param {PointerEvent} event 
     */
    async remove(event){
        event.preventDefault()
        try{
            console.log(this.#todo_id)
            const delelte = await fetchJSON(`${URL}/${this.#todo_id}`,{}, { method: 'DELETE'})
        } 
        catch(e){
            console.log("Error: ", e)
        }
        // this.#element.remove()
    }

    /**
     * Change l'etat de la tache (A faire / Faite)
     * 
     * @param {HTMLInputElement} checkbox 
     */
    toggle(checkbox){
        if(checkbox.checked){
            this.#element.classList.add('is-completed')
        }
        else{
            this.#element.classList.remove('is-completed')
        }
    }
    
    /**
     * 
     * @param {timestamp} id 
     * @param {boolean} completed 
     */
    async updateTodoStatus(id, completed) {   
        const res = await fetchJSON(`${URL}/${this.#todo_id}`, CURRENT_PAGINATION, {
            method: 'PATCH',
            body: JSON.stringify({ completed })
        });
        console.log(res)
        if (res) {
            const r = await fetchJSON(`${URL}`)
            console.log(`La tache ${id} a ete mis à jour a ${completed}`);
        } else {
            console.error("Erreur lors de la mise à jour");
        }
    }

}
