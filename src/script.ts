const TODO_LIST_CONTENT: Card[] = []
const PAGE_TITLE = document.querySelector(".page-title") as HTMLHeadElement
const CARDS = document.querySelector("#cards") as HTMLElement
const INPUT_TITLE = document.querySelector(".input.input-title") as HTMLInputElement
const INPUT_BODY = document.querySelector(".input.input-body") as HTMLInputElement
const BTN_ADD = document.querySelector(".btn.add") as HTMLElement
const NAV_BAR = document.querySelector("#card-buttons") as HTMLElement


PAGE_TITLE.textContent = "Basic Todo List"

class Card {
    public title: string;
    public body: string;
    public date: string;

    constructor(title: string, body: string, date: string) {
        this.title = title
        this.body = body
        this.date = date
    }
}

function createCard(title: string, body: string) {
    const DATE = `${new Date().getDay()}/${new Date().getMonth()}/${new Date().getFullYear()}`
    console.log(DATE)

    TODO_LIST_CONTENT.unshift(new Card(title, body, DATE))
}

if (NAV_BAR) NAV_BAR.addEventListener("click", (e) => {
    const target = e.target as HTMLElement
    const NAME_CLASS = target.className

    switch (NAME_CLASS) {
        case "btn add":
            createCard(INPUT_TITLE.value, INPUT_BODY.value)
            INPUT_TITLE.value = ""
            INPUT_BODY.value = ""
            break
        case "btn-add-icon":
            createCard(INPUT_TITLE.value, INPUT_BODY.value)
            INPUT_TITLE.value = ""
            INPUT_BODY.value = ""
            break
    }

    CARDS.innerHTML = ""
    TODO_LIST_CONTENT.forEach(item => {
        CARDS.innerHTML += `
    <div class="card">
        <h4 class="card-title">${item.title}</h4>
            <div class="card-body">
                ${item.body}
            </div>
        <span class="date-card">${item.date}</span>
    </div>`
    });
})