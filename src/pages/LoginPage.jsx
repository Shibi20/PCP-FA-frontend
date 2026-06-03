import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Loader from '../components/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const LoginPage = () => {
  const [credentials, setCredentials] = useState({ email: 'admin@placement.local', password: 'admin123' });
  const { loginUser, loading, error } = useAuth();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    await loginUser(credentials);
    navigate('/dashboard');
  };

  return (
    <main className="auth-page">
      <section className="panel">
        <h1>Placement Recruitment Dashboard</h1>
        <form className="form" onSubmit={submit}>
          <label>Email<input data-testid="email-input" value={credentials.email} onChange={(event) => setCredentials({ ...credentials, email: event.target.value })} required /></label>
          <label>Password<input data-testid="password-input" type="password" value={credentials.password} onChange={(event) => setCredentials({ ...credentials, password: event.target.value })} required /></label>
          <button data-testid="login-btn" type="submit" disabled={loading}>Login</button>
        </form>
        {loading && <Loader />}
        <ErrorMessage message={error} />
      </section>
    </main>
  );
};

export default LoginPage;
