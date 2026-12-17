import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Container, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import axiosInstance from '../services/axiosInstance';

const Registration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const submitRegistration = async (event) => {
    event.preventDefault();
    setError('');

    if (Object.values(formData).some((value) => !value.trim())) {
      setError('Please complete all fields.');
      return;
    }

    setSubmitting(true);
    try {
      await axiosInstance.post('http://localhost:8080/register', formData);
      toast.success('Registration successful. Please log in.');
      navigate('/login');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to register. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: '560px' }}>
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h2 className="mb-4">Create an account</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={submitRegistration}>
            <Form.Group className="mb-3" controlId="registrationUsername">
              <Form.Label>Username</Form.Label>
              <Form.Control name="username" value={formData.username} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3" controlId="registrationFirstName">
              <Form.Label>First name</Form.Label>
              <Form.Control name="firstName" value={formData.firstName} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3" controlId="registrationLastName">
              <Form.Label>Last name</Form.Label>
              <Form.Control name="lastName" value={formData.lastName} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-4" controlId="registrationPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} required />
            </Form.Group>
            <div className="d-grid">
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Registering...' : 'Register'}
              </Button>
            </div>
          </Form>
          <p className="text-center mt-3 mb-0">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Registration;
