import { Link } from "react-router-dom"

const HeaderComponent=()=>{
    return(
        <>
            <header className="header bg-dark shadow">
                <nav className="navbar navbar-expand-md navbar-dark container-fluid">
                    <div><Link className="navbar-brand text-warning" to={'/'}>Employee Management</Link></div>
                    <div><Link to={'/add-employee/-1'} className="btn btn-success">add employee</Link></div>
                </nav>
            </header>
        </>
    )
}

export default HeaderComponent;