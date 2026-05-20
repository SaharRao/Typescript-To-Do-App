export interface Todo {
    id: number;
    title: string;
    completed: boolean;
}
export declare let todos: Todo[];
/**
 * Adds a new task to the todo list array.
 * @param title The description of the task
 * @returns The newly created Todo object
 */
export declare function addTodo(title: string): Todo;
/**
 * Removes a task from the todo list by its unique ID.
 * @param id The ID of the task to delete
 * @returns boolean indicating if the deletion was successful
 */
export declare function removeTodo(id: number): boolean;
/**
 * Marks a specific task as completed.
 * @param id The ID of the task to update
 * @returns The updated Todo object, or undefined if not found
 */
export declare function markComplete(id: number): Todo | undefined;
/**
 * Lists the tasks, optionally filtered by their completion status.
 * @param filter 'all', 'completed', or 'pending'
 * @returns An array of filtered Todo items
 */
export declare function listTodos(filter?: 'all' | 'completed' | 'pending'): Todo[];
//# sourceMappingURL=todo.d.ts.map