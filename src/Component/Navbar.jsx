
import { Link } from "react-router-dom";
import "./Navbar.css";
import Home from "../Newpages/Home";
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=check_circle" />
const Navbar = () => {
  return (
    <div>
      <nav className="Navbar">
        <div className="logo">REYNA</div>
        <div className="navStyling">
          <div className="navbut">
            <Link className="link1" to="/Home">
              Home
            </Link>
            <Link className="link1" to="/Services">
              Services
            </Link>
            <Link className="link1" to="/Solutions">
              Solutions
            </Link>
            <Link className="link1" to="Company">
              Company
            </Link>
            <Link className="link1" to="Contact Us">
              Contact Us
            </Link>
          </div>
          <div className="btnStyle">Lets Button</div>
        </div>
      </nav>
   
    </div>
  );
};

export default Navbar;
