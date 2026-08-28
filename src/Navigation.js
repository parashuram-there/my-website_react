import {Link} from "react-router-dom";
function Navigation() {
    return (
        <nav>
            <div>
                <Link to="/">Home</Link>{" "}
                <Link to="/about">About</Link> {" "}
                <Link to="/career">Career</Link>{" "}
                <Link to="/contactus">Contactus</Link> {" "}
            </div>
        </nav>
    );
}

export default Navigation;