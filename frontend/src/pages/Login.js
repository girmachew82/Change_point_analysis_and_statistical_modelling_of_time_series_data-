import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { Form, Button, Card } from 'react-bootstrap';

const Login = () => {
  const { isAuthenticated, login } = useAuth();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState(false);

  if (isAuthenticated) return <Navigate to="/" />;

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(form.username, form.password);
    if (!success) setError(true);
  };

  return (
    <div className="d-flex vh-100 justify-content-center align-items-center">
      <Card className="p-4" style={{ width: '350px' }}>
        <h3 className="mb-3">Login</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control type="text" onChange={(e) => setForm({ ...form, username: e.target.value })} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </Form.Group>
          {error && <p className="text-danger">Invalid credentials</p>}
          <Button type="submit" variant="primary" className="w-100">Login</Button>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
