import { createElement } from "../functions/dom.js"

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

    /**
     * @type {HTMLUListElement}
     */
    #listElement = []

    /**
     * @param {Todo[]}
     */
    constructor(todos){
        this.#todos = todos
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
                <div class="btn-group mb-4 filter" role="group">
                    <button type="button" class="btn btn-outline-primary active" data-filter="all">Toutes</button>
                    <button type="button" class="btn btn-outline-primary" data-filter="todo">A faire</button>
                    <button type="button" class="btn btn-outline-primary" data-filter="done">Faites</button>
                </div>
                <ul class="list-group">
                </ul>
            </main>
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
            id: Date.now(),
            title: title,
            completed: false
        }
        const item = new todoListItem(todo)
        this.#listElement.prepend(item.element)
        form.reset()
    }

    /**
     * 
     * @param {PointerEvent} event 
     */
    #toggleFilter (event){
        event.preventDefault()
        const filter = event.currentTarget.getAttribute("data-filter")
        event.currentTarget.parentElement.querySelector(".active").classList.remove('active')
        event.currentTarget.classList.add("active")

        if(filter === 'todo'){
            this.#listElement.classList.add("hide-completed")
            this.#listElement.classList.remove("hide-todo")
        }
        else if(filter === 'done'){
            this.#listElement.classList.add("hide-todo")
            this.#listElement.classList.remove("hide-completed")
        }
        else{
            this.#listElement.classList.remove("hide-todo")
            this.#listElement.classList.remove("hide-completed")
        }
    }
}


class todoListItem {

    /**
     * @type {HTMLElement}
     */
    #element 

    /**
     * 
     * @param {Todo} todo 
     */
    constructor(todo){
        const id = `todo-${todo.id}`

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
        checkbox.addEventListener("change", (event) => this.toggle(event.currentTarget))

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
    remove(event){
        event.preventDefault()
        this.#element.remove()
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
}