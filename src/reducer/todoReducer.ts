import type { Todo } from "../types/todo";

export interface State {
    todos:Todo[];
}

export type Action =
| {type:"ADD_TODO";payload:Todo}
| { type: "DELETE_TODO";payload:number}
| { type:"TOGGLE_TODO";payload:number};

export const initialState: State = {
    todos:JSON.parse(localStorage.getItem("todos")||"[]") as Todo[]

};

export function todoReducer(state:State,action:Action):State {
    switch(action.type){
        case"ADD_TODO":
        return{...state,todos:[...state.todos,action.payload]};

        case "DELETE_TODO":
            return{
                ...state,
                todos:state.todos.filter((todo)=>todo.id!==action.payload)

            };

            case "TOGGLE_TODO":
                return{
                    ...state,
                    todos:state.todos.map((todo)=>
                    todo.id===action.payload
                    ?{...todo,completed:!todo.completed}
                    :todo
                )
                };
                default:
                    return state;
    }

}