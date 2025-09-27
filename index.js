let rootEl = document.getElementById("root");
let userInEl = document.getElementById("userIn");
let msgEl = document.getElementById("msg");



let todoList = [
    {
        id: 1,
        title: "HTML"
    },
    {
        id: 2,
        title: "CSS"
    }, {
        id: 3,
        title: "JAVASCRIPT"
    }, {
        id: 4,
        title: "BOOTSTRAP"
    }
];



function createAppendTodo(todo) {

    let checkboxId = "checkBox" + todo.id;
    // ----------------------------------------------------------> FOR UI
    let listEl = document.createElement("li");
    listEl.classList.add("list-cont");
    rootEl.appendChild(listEl);

    let checkboxEl = document.createElement("input");
    checkboxEl.type = "checkbox";
    checkboxEl.id = checkboxId;
    listEl.appendChild(checkboxEl);

    let labelEl = document.createElement("label");
    labelEl.classList.add("label-cont");
    labelEl.htmlFor = checkboxId;
    listEl.appendChild(labelEl);

    let titleEl = document.createElement("h4");
    titleEl.textContent = todo.title;
    labelEl.appendChild(titleEl);


    let dltBtnEl = document.createElement("button");
    dltBtnEl.classList.add("dlt-btn");
    labelEl.appendChild(dltBtnEl);

    let logoEl = document.createElement("li");
    logoEl.classList.add("fa-solid", "fa-trash-can", "fa-beat");
    dltBtnEl.appendChild(logoEl);


}

for (each of todoList) {
    createAppendTodo(each);
}

function onAdd() {
    let userVal = userInEl.value;
    let uniqueId = todoList.length + 1;
    if (userVal === "") {

        msgEl.textContent = "Please Enter Something!!";

    }
    else {


        let newTodo = {
            id: uniqueId,
            title: userVal
        }
        createAppendTodo(newTodo);

        todoList.push(newTodo);
        msgEl.textContent = "";
    }
    userInEl.value = "";
}

