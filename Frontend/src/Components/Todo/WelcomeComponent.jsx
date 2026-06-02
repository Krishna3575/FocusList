import { useParams,Link } from "react-router-dom";
import { useState } from "react";
import { retrieveHelloWorld,retrieveHelloWorldPathVariable } from "./api/HelloWorldApiService";
import { useAuth } from "./Security/AuthContext";

export default function WelcomeComponent() {

    const {username} = useParams();

    const authContext = useAuth();

    const [message,setMessage] = useState(null);

    function callHelloWorldRestApi(){
        // Axios is a library to make API calls. It is a promise based library.
        retrieveHelloWorld(authContext.token)
            .then( response => successfulResponse(response) )
            .catch( error => errorResponse(error))
            .finally( ()=> console.log('Cleanup'));
    }

    function callHelloWorldPathVariableRestApi(){
        // Axios is a library to make API calls. It is a promise based library.
        retrieveHelloWorldPathVariable(username, authContext.token)
            .then( response => successfulPathVariableResponse(response) )
                .catch( error => errorResponse(error))
            .finally( ()=> console.log('Cleanup'));
    }

    function successfulResponse(response){
        console.log(response);
        setMessage(response.data);
    }

    function successfulPathVariableResponse(response){
        console.log(response);
        setMessage(response.data.message);
    }

    function errorResponse(error){
        console.log(error);
    }

    return (
        <div className="Welcome">
            <h1>Welcome {username}</h1>
            <div>
                <Link to="/todos">View Your Todos</Link>
            </div>
            <div>
                <button className="btn btn-success m-5" onClick={callHelloWorldRestApi}>
                    Call Hello-world
                </button>
                <button className="btn btn-success m-5" onClick={callHelloWorldPathVariableRestApi}>
                    Call Hello-world-Path-Variable
                </button>
            </div>
            <div className="text-info"> {message} </div>
        </div>
    );
}