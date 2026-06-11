import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#343a40",
        color: "white",
        padding: "20px"
      }}
    >
      <h3>Kalyan School</h3>

      <hr />

      <p><Link to="/">Dashboard</Link></p>

      <p><Link to="/parents">Parents</Link></p>

      <p><Link to="/students">Students</Link></p>

      <p><Link to="/fees">Fees</Link></p>

      <p><Link to="/reports">Reports</Link></p>

    </div>
  );
}

export default Sidebar;