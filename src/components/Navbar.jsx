import { NavLink } from "react-router-dom"

function Navbar () {
    return (
    <> 
    <nav className="fixed-bottom" id="navbarBottom">
       <div className="d-flex w-100 mt-2 montserrat-bold">
            <NavLink to="/" className="nav-link flex-fill d-flex flex-column align-items-center" href="#"> <i className="bi bi-house"></i><span>Start</span></NavLink>
            <NavLink to="/Progress" className="nav-link flex-fill d-flex flex-column align-items-center" href="#"><i className="bi bi-bar-chart"></i> <span>Framsteg</span></NavLink>
            <NavLink to="/Habits" className="nav-link flex-fill d-flex flex-column align-items-center" href="#"><i className="bi bi-calendar"></i> <span>Vanor</span></NavLink>
            <NavLink to="/Health" className="nav-link flex-fill d-flex flex-column align-items-center" href="#"><i className="bi bi-heart"></i> <span>Hälsa</span></NavLink>
            <NavLink to="" className="nav-link flex-fill d-flex flex-column align-items-center" href="#"><i className="bi bi-person"></i> <span>Profil</span></NavLink>
        </div>
    </nav>
    </>

    )
} 
export default Navbar