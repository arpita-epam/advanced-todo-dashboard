import type { Todo } from "../types/todo";
import type { Action } from "../reducer/todoReducer";

interface Props {
    todo:Todo;
    dispatch:React.Dispatch<Action>;
}

function TodoItem({todo,dispatch}:Props){
    return (
        <div style={{margin:"10px 0"}}>
            <span
            style={{
                textDecoration:todo.completed?"Line-through":"none"
            }}
            >
                {todo.title} - {todo.priority}
            </span>

            <button onClick={()=>dispatch({type:"TOGGLE_TODO",payload:todo.id})}>
                Toggle
            </button>

            <button onClick={()=>dispatch({type:"DELETE_TODO",payload:todo.id})}>
                Delete
            </button>
        </div>
    );
}
export default TodoItem;