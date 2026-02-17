import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={styles.nav}>
      <Link to="/">Dashboard</Link>
      <Link to="/inventory">Inventory</Link>
      <Link to="/status">Status</Link>
      <Link to="/mapping">Mapping</Link>
      <Link to="/ota">OTA</Link>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    gap: "20px",
    padding: "15px",
    backgroundColor: "#222",
    color: "white"
  }
};

export default Navbar;
