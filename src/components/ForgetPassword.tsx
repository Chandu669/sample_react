import React, { useState } from 'react';
import { Button, Form, FormGroup, Input, Label } from 'reactstrap';
import { useNavigate } from 'react-router-dom';

const ForgetPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to handle password reset, e.g., send reset link to the email
    console.log(`Password reset link sent to ${email}`);
  };


  const handleRecoverPassword = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/recover-password');
  };
  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: 'linear-gradient(to right, #7F00FF, #E100FF)' }}
    >
      <div
        className="p-4"
        style={{
          maxWidth: '400px',
          width: '100%',
          backgroundColor: '#fff',
          borderRadius: '8px',
          textAlign: 'center',
        }}
      >
        <h2 className="my-3">Forget Password</h2>
        <p>Enter your email address to receive a password reset link.</p>

        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormGroup>

          <Button color="primary" block type="submit" recover-password onClick={handleRecoverPassword}>
            Send Reset Link
          </Button>
        </Form>

        <div className="mt-3">
          <a href="/" style={{ textDecoration: 'none', color: '#007bff' }}>
            Back to Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;