/**
 * 
 * @param {string} tagName 
 * @param {object} attributes 
 * @returns {HTMLElement}
 */
export function createElement(tagName, attributes = {}){
    const element = document.createElement(tagName)
    for(const [attribute, value] of Object.entries(attributes)){
        if( value !== null){
            element.setAttribute(attribute, value)
        }
    }

    return element
}

export async  function generateLinks(todos){
        const todos_links = {
            first: todos.first,
            prev: todos.prev,
            currentPage: currentPage,
            next: todos.next,
            last: todos.last,
        }

        let pagination = document.querySelector('#pagination')

        for(let link in todos_links){
            let pageLabel = link
            switch(link){
                case'first' : pageLabel = "|<";
                    break;
                case 'last' : pageLabel = ">|";
                    break;
                case 'currentPage' : pageLabel = todos_links[link];
                    break;
                case 'next' : pageLabel = todos_links["next"];
                    break;
                case 'prev' : pageLabel = todos_links["prev"] ? todos_links["prev"] : '<';
                    break;
            }

            const li = createElement("li", {
            class: `page-item 
                    ${todos_links["currentPage"] === todos_links[link] 
                            && link !== "first" && link !== "last" && link !== "next" && link !== "prev"
                            ? "active" : ''} 
                    ${(todos_links["currentPage"] === todos_links["first"]
                        && link === "first")
                        || (todos_links["currentPage"] === todos_links["last"]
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

            if((todos_links["currentPage"] === todos_links["first"] && link === "prev")
                || (todos_links["currentPage"] === todos_links["last"] && link === "next"))
            {
                li.innerHTML = ''
            }

            pagination.append(li)

            li.addEventListener('click', (e) => {
                currentPage =  todos_links[link]
                e.preventDefault()
                const pages = {
                    page: currentPage,
                    per_page: per_page
                }

                loadTodos(URL, pages);
            })
        }
    }