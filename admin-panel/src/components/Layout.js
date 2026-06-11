import { Link } from 'react-router-dom';

function Layout({ children }) {

  const logout = () => {

    localStorage.removeItem('isLoggedIn');

    window.location.href = '/login';

  };

  return (

    <div style={{ display: 'flex' }}>

      <div
        style={{
          width: '250px',
          height: '100vh',
          background: '#343a40',
          color: 'white',
          padding: '20px'
        }}
      >

        <h3>Kalyan School</h3>

        <hr />

        <p>
          <Link to="/" style={{ color: 'white' }}>
            Dashboard
          </Link>
        </p>

        <p>
          <Link to="/students" style={{ color: 'white' }}>
            Students
          </Link>
        </p>

        <p>
          <Link to="/parents" style={{ color: 'white' }}>
            Parents
          </Link>
        </p>

        <p>
          <Link to="/fees" style={{ color: 'white' }}>
            Fees
          </Link>
        </p>

        <p>
          <Link to="/reports" style={{ color: 'white' }}>
            Reports
          </Link>
        </p>

        <hr />

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>

      </div>

      <div
        style={{
          flex: 1,
          padding: '20px'
        }}
      >
        {children}
      </div>

    </div>

  );

}

export default Layout;