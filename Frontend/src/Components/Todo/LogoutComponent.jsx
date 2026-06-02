import React from "react";
import { useAuth } from './Security/AuthContext'

export default function LogoutComponent() {

    const authContext = useAuth();
    authContext.logout();
    return (
        <div className="LogoutComponent">
             <h1>You have been logged out!</h1>
            <p>
               Thank you for using our application. We hope to see you again soon.
            </p>
        </div>
    );
}