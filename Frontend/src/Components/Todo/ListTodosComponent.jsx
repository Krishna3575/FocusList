import { useEffect, useState } from "react";
import { retrieveAllTodosForUsernameApi, deleteTodoApi } from "./api/TodoApiService";
import { useAuth } from "./Security/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ListTodosComponent() {

    //const today= new Date();
    //const targetDate = new Date(today.getFullYear()+12, today.getMonth(), today.getDay());
    const authContext= useAuth();
    const username = authContext.username;

    const navigate = useNavigate();
    
    const [todos,setTodos] = useState([]);

    const [message,setMessage] = useState(null);

    useEffect( () => refreshTodos(), [] )
    
    function refreshTodos(){

        retrieveAllTodosForUsernameApi(username)
            .then(response => setTodos(response.data) )
            .catch(error => console.log(error));
        
    }

    function deleteTodo(id){
        console.log('Deleted: '+id)
        deleteTodoApi(username, id)
            .then(() => {
                    refreshTodos()
                    setMessage(`Delete of todo with id = ${id} successful!`)
                }
           )
            .catch(error => console.log(error));

    }

    function updateTodo(id){
        navigate(`/todo/${id}`);
        console.log('Updated: '+id)
        
    }

    function addTodo(){
        navigate(`/todo/-1`);
    }
    
    return (
        <div className="container">
            <h1>Things you want to do!</h1>

            {message && <div className="alert alert-warning">{message}</div>}

            <table className="table">
                <thead>
                    <tr>
                        <th>Description</th>
                        <th>Done</th>
                        <th>Target Date</th>
                        <th>Delete</th>
                        <th>Update</th>
                    </tr>
                </thead>
                <tbody> 
                {
                    todos.map(
                        todo=>(
                            <tr key={todo.id}>
                                <td>{todo.description}</td>
                                <td>{todo.done ? 'Yes' : 'No'}</td>
                                <td>{todo.targetDate.toString()}</td>
                                <td>
                                    <button className="btn btn-warning" onClick={() => deleteTodo(todo.id)}>
                                        Delete
                                    </button>
                                </td>
                                <td>
                                    <button className="btn btn-success" onClick={() => updateTodo(todo.id)}>
                                        Update
                                    </button>
                                </td>
                            </tr>
                        )
                    )
                }
                </tbody>
            </table>
            <div>
                <button className="btn btn-success m-5" onClick={addTodo}>Add New Todos</button>
            </div>
        </div>
    );
}