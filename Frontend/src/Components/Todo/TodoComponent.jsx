import { useNavigate, useParams } from "react-router-dom"
import { retrieveTodoApi, updateTodoApi, createTodoApi} from "./api/TodoApiService"
import { useAuth } from "./Security/AuthContext";
import { useEffect, useState } from "react";
import {Formik, Form, Field, ErrorMessage} from 'formik';

export default function TodoComponent() {

    const authContext= useAuth();
    const username = authContext.username;

    const {id} = useParams()
    const numericId = parseInt(id,10)

    const navigate= useNavigate();

    const [description,setDesription] = useState('')
    const [targetDate,setTargetDate] = useState('')

    useEffect( () => retrieveTodos(), [id] )

    function retrieveTodos() {
        if(numericId !== -1){
            retrieveTodoApi(username, id)
                .then(response => {
                    setDesription(response.data.description)
                    setTargetDate(response.data.targetDate)
                } )
            .catch(error => console.log(error));
        }
    }

    function onSubmit(values){
        const todo = {
            id: numericId,
            username: username,
            description: values.description,
            targetDate: values.targetDate,
            done: false
        }
        if(numericId === -1){
            createTodoApi(username, todo)
                .then(response => navigate('/todos') )
                .catch(error => console.log(error));
        }
        else{
        updateTodoApi(username, id, todo)
            .then(response => navigate('/todos') )
            .catch(error => console.log(error)); 
        }    
    }

    function validate(values) {
        let errors = {}
        if(values.description.length<5){
            errors.description = 'Enter atleast 5 characters in description'
        }
        if(!values.targetDate){
            errors.targetDate = 'Enter a valid target date'
        }
        return errors;
    }

    return (
        <div className="container">
            <h1>Enter Todo Details </h1>
            <div>
                <Formik initialValues={ { description, targetDate } }
                    enableReinitialize={true}
                    onSubmit= {onSubmit}
                    validate= {validate}
                    validateOnBlur= {false}
                    validateOnChange= {false} 
                >
                    {
                        (props) => (
                            <Form>
                                <ErrorMessage
                                    name="description"
                                    component="div"
                                    className="alert alert-warning"
                                />

                                <ErrorMessage
                                    name="targetDate"
                                    component="div"
                                    className="alert alert-warning"
                                />

                                <fieldset className="form-group">
                                    <label> Description</label>
                                    <Field type="text" className="form-control" name="description"/>
                                </fieldset>
                                <fieldset className="form-group">
                                    <label> Target Date</label>
                                    <Field type="date" className="form-control" name="targetDate"/>
                                </fieldset>
                                <div>
                                    <button className="btn btn-success m-5" type="submit">Save</button>
                                </div>
                            </Form>
                        )
                    }
                </Formik>
            </div>
        </div>
    )
}