import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Container, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useAuth } from '../services/AuthProvider';
import axiosInstance from '../services/axiosInstance';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setCredentials((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await axiosInstance.post('http://localhost:8080/login', credentials);
      login();
      toast.success('Login successful.');
      navigate('/');
    } catch (requestError) {
      setError(
        requestError.response?.status === 401
          ? 'Invalid username or password.'
          : 'Unable to log in. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: '560px' }}>
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h2 className="mb-4">Log in</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="loginUsername">
              <Form.Label>Username</Form.Label>
              <Form.Control name="username" value={credentials.username} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-4" controlId="loginPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" name="password" value={credentials.password} onChange={handleChange} required />
            </Form.Group>
            <div className="d-grid">
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Logging in...' : 'Log in'}
              </Button>
            </div>
          </Form>
          <p className="text-center mt-3 mb-0">
            Need an account? <Link to="/register">Register</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Login;
