import Menu from "./Menu"
import Logo from "../assets/Logo.png"
function Header () {
return (
   <>
   <div className="navbar container d-flex mt-5 justify-content-between align-items-center">
    <Menu>

   </Menu>
 <img src={Logo} alt="UtanSnus" height="40"></img>
 <i className="bi bi-bell me-4  text-white" type="button" aria-label="Notiser"></i>
 </div>
</>
)
}
export default Header