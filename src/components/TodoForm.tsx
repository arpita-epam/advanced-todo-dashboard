import  { useState,useRef,useEffect } from "react";
import type {Action} from "../reducer/todoReducer";
import type { Priority } from "../types/todo";


interface Props {
    dispatch: React.Dispatch<Action>;
}

function TodoForm({dispatch}:Props) {
    const [title,setTitle]=useState<string>("");
    const[priority,setPriority]=useState<Priority>("low");

    const inputRef=useRef<HTMLInputElement>(null);

    useEffect(()=>{
        inputRef.current?.focus();
    },[]);

    const handleSubmit=(e:React.SyntheticEvent<HTMLFormElement>)=>{
        e.preventDefault();
        if(!title.trim())return;


        dispatch({
            type:"ADD_TODO",
            payload:{
                id:Date.now(),
                title,
                priority,
                completed:false

            }

        });
        setTitle("");
        setPriority("low");
        inputRef.current?.focus();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
            ref={inputRef}
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            placeholder="Enter todo"
            />

            <select
            value={priority}
            onChange={(e)=>setPriority(e.target.value as Priority)}
            >

                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <button type="submit">Add</button>

            </form>
    );
}

export default TodoForm;