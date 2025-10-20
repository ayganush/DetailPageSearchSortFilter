import Logo from "../logo/Logo";
import "./Navbar.css";
import Navlist from "../navlist/Navlist";
import Wrapper from "../wrapper/Wrapper";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Logo />
        <Navlist />
        <Wrapper />
      </div>
    </nav>
  );
};

export default Navbar;

