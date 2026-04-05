import {Link} from "react-router-dom";
import logo from "../assets/Logo.png"
export function Navbar(){
    const nav=[{name: "Home", path:"/"},
  {name:"Login", path:"/login"}, 
  {name: "Favourites", path:"/favourites"}];

    return(
               
            <nav className="header">
            <img src={logo} alt="logo" className="logo"/>
            <ul className="navlist">
                {nav.map(item => (
                <li key={item.path}>
                
                <Link to={item.path}>{item.name}</Link>
                </li>
            ))}
            </ul>
            </nav>
        
    )
}