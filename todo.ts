export interface Todo{
    id:number;
    title:string;
    completed:Boolean;

}
let todos:Todo[]=[];
let nextId=1;

export function addTodo(title:string):Todo{
    throw new Error("Not Implement");
}
export function removeTodo(id:number):void{
    throw new Error("Not Implemented");
}
export function markComplete(id:number):void{
    throw new Error("Not implemented")
}
export function listTodos(filters?:Boolean):Todo[]{
    throw new Error("Not implemented")
}