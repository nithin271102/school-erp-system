import { useState } from 'react';
import axios from 'axios';

function Login() {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {

    try {

      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/admin-login`,
        {
          username,
          password
        }
      );

      if (res.data.success) {

        localStorage.setItem(
          'isLoggedIn',
          'true'
        );

        alert('Login Successful');

        window.location.href = '/';

      } else {

        alert(
          res.data.message || 'Invalid Credentials'
        );

      }

    } catch (err) {

      console.error(err);

      if (err.response) {
        alert(`Error: ${err.response.status}`);
      } else {
        alert('Unable to connect to server');
      }

    }

  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ height: '100vh' }}
    >

      <div
        className="card shadow p-4"
        style={{ width: '400px' }}
      >

        <h2 className="text-center mb-4">
          Admin Login
        </h2>

        <input
          className="form-control"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <br />

        <input
          type="password"
          className="form-control"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <br />

        <button
          className="btn btn-primary"
          onClick={login}
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;