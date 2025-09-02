import { PaginationLinks } from "../components/pagination.js"
import { todoList } from "../components/todoList.js"

const page = 1
const per_page = 5

const sort = `_sort=-id` // trier par ordre decroissant (_sort=id pour croissant)
export const URL = `http://localhost:3000/todos`
export let CURRENT_URL = ''
export let CURRENT_PAGINATION = {}
export const DEFAULT_PAGINATION = { page: page, per_page: per_page}

const links = new PaginationLinks()


export async function fetchJSON(url, pagination = {}, options = {}) {
    let response = ''

    if(Object.keys(pagination).length === 0){
        const urlSoert = `${url}?${sort}`
        const headers = { Accept: 'application/json', ...options.headers}
        response = await fetch(url, {...options, headers})
    }
    else{
        const pagination_url = `${url}?_page=${pagination.page}&_per_page=${pagination.per_page}&${sort}`
        const headers = { Accept: 'application/json', ...options.headers}
        response = await fetch(pagination_url, {...options, headers})
    }

    if(response.ok){
        // const todos = await response.json();
        // const data = {
        //     url: response.url,
        //     todos: todos
        // };     
        
        // const data = await response.json();
        // data.url = response.url;
        // return data

        CURRENT_URL = response.url
        return response.json()
    }
    throw new Error('Erreur serveur', {cause: response})
}

export  async function loadTodos(url, paginate = {}){
        const todos = await fetchJSON(url, paginate)
        const todosFilterUrl = todos.url
        const todosList = document.querySelector("#todolist")
        const list = new todoList(todos, todosFilterUrl)
        list.appendTo(todosList)

        const pagination = links.generateLinks(todos)
        list.filter(CURRENT_URL)
        CURRENT_PAGINATION = links.getPagination
    }