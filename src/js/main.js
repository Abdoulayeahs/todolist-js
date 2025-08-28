import { CURRENT_PAGINATION, DEFAULT_PAGINATION, fetchJSON, loadTodos, URL } from "./functions/api.js";
import { todoList } from "./components/todoList.js";
import { createElement, generateLinks } from "./functions/dom.js";
import { PaginationLinks } from "./components/pagination.js";

try{
    // const page = 1
    // const per_page = 5
    // // let currentPage = page
    // const paginate = { page: page, per_page: per_page}

    // async function loadTodos(url, paginate = {}){
    //     const todos = await fetchJSON(url, paginate)
    //     const todosList = document.querySelector("#todolist")
    //     const list = new todoList(todos)
    //     list.appendTo(todosList)

    //     const links = new paginationLinks()

    //     const pagination = links(todos)
    //     todosList.append(pagination)
    // }
    
    // function generateLinks(todos){
    //     const todos_links = {
    //         first: todos.first,
    //         prev: todos.prev,
    //         currentPage: currentPage,
    //         next: todos.next,
    //         last: todos.last,
    //     }

    //     let pagination = document.querySelector('#pagination')

    //     for(let link in todos_links){
    //         let pageLabel = link
    //         switch(link){
    //             case'first' : pageLabel = "|<";
    //                 break;
    //             case 'last' : pageLabel = ">|";
    //                 break;
    //             case 'currentPage' : pageLabel = todos_links[link];
    //                 break;
    //             case 'next' : pageLabel = todos_links["next"];
    //                 break;
    //             case 'prev' : pageLabel = todos_links["prev"] ? todos_links["prev"] : '<';
    //                 break;
    //         }

    //         const li = createElement("li", {
    //         class: `page-item 
    //                 ${todos_links["currentPage"] === todos_links[link] 
    //                         && link !== "first" && link !== "last" && link !== "next" && link !== "prev"
    //                         ? "active" : ''} 
    //                 ${(todos_links["currentPage"] === todos_links["first"]
    //                     && link === "first")
    //                     || (todos_links["currentPage"] === todos_links["last"]
    //                     && link === "last")
    //                     ? "disabled" : ''}
    //                 `
    //         })
    //         const a = createElement("a", {
    //                 class: 'page-link',
    //                 href: '#'
    //             })
    //             a.innerText = pageLabel
    //             li.append(a)

    //         if((todos_links["currentPage"] === todos_links["first"] && link === "prev")
    //             || (todos_links["currentPage"] === todos_links["last"] && link === "next"))
    //         {
    //             li.innerHTML = ''
    //         }

    //         pagination.append(li)

    //         li.addEventListener('click', (e) => {
    //             currentPage =  todos_links[link]
    //             e.preventDefault()
    //             CURRENT_PAGINATE = {
    //                 page: currentPage,
    //                 per_page: per_page
    //             }
    //             console.log(CURRENT_PAGINATE)

    //             loadTodos(URL, CURRENT_PAGINATE);
    //         })
    //     }
    // }
    
    loadTodos(URL, DEFAULT_PAGINATION)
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
