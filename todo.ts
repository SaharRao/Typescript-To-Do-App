import fs from "fs";

export interface Todo{
    id:number;
    title:string;
    completed:boolean;
}

let todos:Todo[]=[];

let nextId = 1;



export function addTodo(
    title:string
):Todo{

    const newTodo:Todo={

        id:nextId++,

        title:title,

        completed:false
    };

    todos.push(newTodo);

    return newTodo;
}



export function removeTodo(
    id:number
):boolean{

    const index = todos.findIndex(
        todo => todo.id===id
    );

    if(index===-1){

        return false;
    }

    todos.splice(index,1);

    return true;
}



export function markComplete(
    id:number
):Todo|undefined{

    const todo = todos.find(
        todo => todo.id===id
    );

    if(!todo){

        return undefined;
    }

    todo.completed=true;

    return todo;
}



export function editTodo(
    id:number,
    newTitle:string
): Todo | undefined {

    const todo = todos.find(
        todo => todo.id === id
    );

    if(!todo){
        return undefined;
    }

    todo.title = newTitle;

    return todo;
}



type Filter =
    "all"
    | "completed"
    | "pending";



export function listTodos(
    filter:Filter="all"
):Todo[]{

    switch(filter){

        case "completed":

            return todos.filter(
                todo => todo.completed
            );

        case "pending":

            return todos.filter(
                todo => !todo.completed
            );

        default:

            return todos;
    }
}
export function saveTodos(): void {

    fs.writeFileSync(
        "todos.json",
        JSON.stringify(todos, null, 2)
    );
}