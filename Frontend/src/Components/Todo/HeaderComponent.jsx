import { Link } from "react-router-dom";
import { useAuth } from './Security/AuthContext'

function HeaderComponent() {

    const authContext = useAuth();
    const isAuthenticated=authContext.isAuthenticated;
    
    return (
        <header className="border-bottom border-light border-5 mb-5 p-2">
            <div className="container">
                <div className="row">
                    <nav className="navbar navbar-expand-lg">
                        <a className="navbar-brand ms-2 fs-2 fw-bold text-black" href="https://www.linkedin.com/in/krishna-bagla-9100aa281/" target="_blank" rel="noopener noreferrer">Krishna Bagla</a>
                        <div className="collapse navbar-collapse">
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    {isAuthenticated 
                                        && <Link className="nav-link" to="/welcome/Krishna" >Home</Link>}
                                </li>
                                <li className="nav-item">
                                    {isAuthenticated
                                        && <Link className="nav-link" to="/todos" >View Todos</Link>}
                                </li>
                            </ul>
                        </div>
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                {!isAuthenticated 
                                    && <Link className="nav-link" to="/" >Login</Link>}
                            </li>
                            <li className="nav-item">
                                {isAuthenticated 
                                    && <Link className="nav-link" to="/logout" >Logout</Link>}
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default HeaderComponent;