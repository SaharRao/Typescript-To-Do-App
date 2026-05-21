import {
    addTodo,
    removeTodo,
    markComplete,
    editTodo,
    listTodos,
    saveTodos
} from "./todo";

console.log("Todo App Started");

addTodo("Learn Typescript");

addTodo("Learn Javascript");

markComplete(1);

editTodo(
    2,
    "Master Javascript"
);

console.log("ALL:");

console.log(
    listTodos()
);

console.log("COMPLETED:");

console.log(
    listTodos("completed")
);

console.log("PENDING:");

console.log(
    listTodos("pending")
);

removeTodo(2);

console.log("AFTER DELETE:");

console.log(
    listTodos()
);

saveTodos();