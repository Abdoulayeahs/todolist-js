import { DEFAULT_PAGINATION, loadTodos, URL } from "../functions/api.js";
import { createElement } from "../functions/dom.js";

export class PaginationLinks{

    #links = {}

     constructor(){
        this._currentPage = 1
        this._currentPagination = DEFAULT_PAGINATION
     }

    generateLinks(todos){
        // On verifie s'il ya l'element data[] dans l'objet - si non on ne genere pas de liens de pagination
        if(todos.data){
            this.#links = {
                first: todos.first,
                prev: todos.prev,
                currentPage: this._currentPage,
                next: todos.next,
                last: todos.last,
            }
        }
        else{
            return
        }

        let pagination = document.querySelector('#pagination')
        pagination.innerHTML = ''

        for(let link in this.#links){
            let pageLabel = link
            // todos_links['currentPage'] = this.#currentPage

            switch(link){
                case 'first' : pageLabel = "|<";
                    break;
                case 'last' : pageLabel = ">|";
                    break;
                case 'currentPage' : pageLabel = this._currentPage;
                    break;
                case 'next' : pageLabel = this.#links["next"];
                    break;
                case 'prev' : pageLabel = this.#links["prev"] ? this.#links["prev"] : '<';
                    break;
            }
            const li = createElement("li", {
                id: `link-${this.#links["id"]}`,
                class: `page-item ${this.#links["currentPage"] === this.#links[link] && link !== "first" && link !== "last" && link !== "next" && link !== "prev" ? "active" : ''} 
                        ${(this.#links["currentPage"] === this.#links["first"]
                            && link === "first")
                            || (this.#links["currentPage"] === this.#links["last"]
                            && link === "last")
                            ? "disabled" : ''}
                        `
            })
            const a = createElement("a", {
                class: 'page-link',
                href: '#'
            })
                a.innerText = pageLabel
                li.append(a)

            if((this.#links["currentPage"] === this.#links["first"] && link === "prev")
                || (this.#links["currentPage"] === this.#links["last"] && link === "next"))
            {
                li.innerHTML = ''
            }

            pagination.append(li)

            li.addEventListener('click', (e) => {
                e.preventDefault()
                this._currentPage = this.#links[link]
                
                this.#links["currentPage"] = this.#links[link]
                this._currentPagination = {
                    page: this.#links["currentPage"],
                    per_page: DEFAULT_PAGINATION.per_page
                }
                loadTodos(URL, this._currentPagination);
            })
        }
    }  

    // appendTo(){

    // }

    get getCurrentPage() {
        return this._currentPage;
    }

    get getPagination(){
        return this._currentPagination
    }
}