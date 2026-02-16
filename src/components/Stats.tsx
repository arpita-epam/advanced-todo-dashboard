import type { Todo } from "../types/todo";

interface Props {
    todos: Todo[];

}

function Stats({ todos}:Props) {
    const total=todos.length;
    const completed =todos.filter((t)=>t.completed).length;
    const pending=total - completed;

    return (
        <div style={{marginTop: "15px"}} >
            <h4>Statistics</h4>
            <p>Total:{total}</p>
            <p>Completed:{completed}</p>
            <p>Pending:{pending}</p>
        </div>
    );
}
export default Stats;