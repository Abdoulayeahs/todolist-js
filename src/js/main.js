import { fetchJSON } from "./functions/api.js";
import { todoList } from "./components/todoList.js";
import { createElement } from "./functions/dom.js";

const URL = 'http://localhost:3000/todos/'

try{
    // const todos = await fetchJSON(URL)
    const todos = [
        {
            id: 1234,
            title: "Premiere tache",
            completed: false
        },
        {
            id: 12345,
            title: "Deuxieme tache",
            completed: false
        },
        {
            id: 123456,
            title: "Troixieme tache",
            completed: true
        },
    ]

    const list = new todoList(todos)
    list.appendTo(document.querySelector("#todolist"))
}
catch(error){
    const alertElement = createElement("div", {
        class: 'alert alert-danger m-2',
        role: 'alert'
    })

    alertElement.innerText = 'Impossible de charger les elements'
    document.body.prepend(alertElement)

    console.error(error)
}
