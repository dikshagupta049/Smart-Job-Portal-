import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={(e) => e.preventDefault()}>
        <h2>Welcome Back!</h2>
        <p>Login to your JobConnect account.</p>

        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" required />

        <label>Password</label>
        <input type="password" placeholder="Enter password" required />

        <button type="submit">Login</button>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;