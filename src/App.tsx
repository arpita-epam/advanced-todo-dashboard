import { useReducer, useEffect } from "react";
import { todoReducer,initialState } from "./reducer/todoReducer";
import TodoForm from "./components/TodoForm";
import TodoList  from "./components/TodoList";
import Stats from "./components/Stats";

function App(){
  const [state,dispatch]=useReducer(todoReducer,initialState);


  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(state.todos));
    console.log("Todos Updated:",state.todos);
  },[state.todos]);


  return(
    <div className="app-container">
      <h2>Advanced Todo Dashboard</h2>
      <TodoForm dispatch={dispatch}/>
      <Stats todos={state.todos}/>
      <TodoList todos={state.todos}dispatch={dispatch}/>
    </div>
  );

  
}
export default App;