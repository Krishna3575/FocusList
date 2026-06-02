import {BrowserRouter,Routes,Route, Navigate} from 'react-router-dom'

import HeaderComponent from './HeaderComponent';
// import FooterComponent from './FooterComponent';
import LogoutComponent from './LogoutComponent';
import ErrorComponent from './ErrorComponent';
import WelcomeComponent from './WelcomeComponent';
import ListTodosComponent from './ListTodosComponent';
import LoginComponent from './LoginComponent';
import AuthProvider, { useAuth } from './Security/AuthContext';
import TodoComponent from './TodoComponent';
import './TodoApp.css';

function AuthenticatedRoute({ children }) {
    const authContext  = useAuth();
    if(authContext.isAuthenticated){
        return children;
    }
    return <Navigate to="/" />
}

export default function TodoApp() {
    return (
        <div className="TodoApp">
            <AuthProvider>
                <BrowserRouter>
                    <HeaderComponent/>

                    <Routes>
                        <Route path="/" element={<LoginComponent/>}/>
                        <Route path="/login" element={<LoginComponent/>} />
                        <Route path="/welcome/:username" element={<AuthenticatedRoute>
                            <WelcomeComponent/>
                        </AuthenticatedRoute>} />

                        <Route path="/todos" element=
                        {<AuthenticatedRoute>
                            <ListTodosComponent/>
                        </AuthenticatedRoute>} />

                        <Route path="/todo/:id" element=
                        {<AuthenticatedRoute>
                            <TodoComponent/>
                        </AuthenticatedRoute>} />

                        <Route path="/logout" element={<LogoutComponent/>} />
                        <Route path="*" element={<ErrorComponent/>} />
                    </Routes>
                </BrowserRouter>
            </AuthProvider>
        </div>
    );
}