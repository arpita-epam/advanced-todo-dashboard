import type {Todo} from "../types/todo";
import type { Action } from "../reducer/todoReducer";
import TodoItem from "./TodoItem";

interface Props {
    todos:Todo[];
    dispatch:React.Dispatch<Action>;
}

function TodoList({ todos,dispatch }:Props) {
    return (
        <div>
            {todos.map((todo)=>(
                <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />

            ))}
        </div>
    );
}
export default TodoList;
