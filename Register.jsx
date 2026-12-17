import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={(e) => e.preventDefault()}>
        <h2>Create Account</h2>
        <p>Join JobConnect and find your next opportunity.</p>

        <label>Full Name</label>
        <input type="text" placeholder="Enter your name" required />

        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" required />

        <label>Password</label>
        <input type="password" placeholder="Create password" required />

        <label>Account Type</label>
        <select defaultValue="jobseeker">
          <option value="jobseeker">Job Seeker</option>
          <option value="recruiter">Recruiter</option>
        </select>

        <button type="submit">Create Account</button>

        <p>
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;