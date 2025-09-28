let rootEl = document.getElementById("root");
let userInEl = document.getElementById("userIn");
let msgEl = document.getElementById("msg");


function getTodoList() {
    let localStorageData = localStorage.getItem("myList");

    if (localStorageData === null) {
        return [];
    }
    else {
        let parsedData = JSON.parse(localStorageData);
        return parsedData;
    }
}


let todoList = getTodoList();

// let todoList = JSON.parse(localStorage.getItem("myList"));

function onStatusChanged(checkedId, titleId, todoId) {
    let myCheckedbox = document.getElementById(checkedId);
    let myTitle = document.getElementById(titleId);

    if (myCheckedbox.checked) {
        myTitle.style.textDecoration = "line-through";
    }
    else {
        myTitle.style.textDecoration = "none";

    }

    for (each of todoList) {
        if (each.id === todoId) {
            if (each.isChecked === true) {
                each.isChecked = false;
            }
            else {
                each.isChecked = true;
            }
        }
    }

}


function onDelete(todoId) {
    let mytodo = document.getElementById(todoId);

    rootEl.removeChild(mytodo);


}



function createAppendTodo(todo) {

    let checkboxId = "checkBox" + todo.id; //checkbox1 ,checkbox2...
    let titleId = "title" + todo.id; //title1,title2....
    let todoId = "todo" + todo.id; //todo1,todo2....

    // ----------------------------------------------------------> FOR UI
    let listEl = document.createElement("li");
    listEl.classList.add("list-cont");
    listEl.id = todoId;
    rootEl.appendChild(listEl);

    let checkboxEl = document.createElement("input");
    checkboxEl.type = "checkbox";
    checkboxEl.id = checkboxId;
    if (todo.isChecked) {
        checkboxEl.checked = true;

    }

    checkboxEl.onclick = function () {
        onStatusChanged(checkboxId, titleId, todo.id);
    }

    listEl.appendChild(checkboxEl);

    let labelEl = document.createElement("label");
    labelEl.classList.add("label-cont");
    labelEl.htmlFor = checkboxId;
    listEl.appendChild(labelEl);

    let titleEl = document.createElement("h4");
    titleEl.textContent = todo.title;
    titleEl.id = titleId;
    if (todo.isChecked) {
        titleEl.style.textDecoration = "line-through";
    }
    labelEl.appendChild(titleEl);


    let dltBtnEl = document.createElement("button");
    dltBtnEl.classList.add("dlt-btn");

    dltBtnEl.onclick = function () {
        onDelete(todoId);
    }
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
            title: userVal,
            isChecked: false
        }
        createAppendTodo(newTodo);

        todoList.push(newTodo);
        msgEl.textContent = "";
    }
    userInEl.value = "";
}

function onSaveTodo() {
    let stringifyTodo = JSON.stringify(todoList);
    localStorage.setItem("myList", stringifyTodo);

}

