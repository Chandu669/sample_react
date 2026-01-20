import React, { useState } from 'react';
import { Button, Form, FormGroup, Input, Label } from 'reactstrap';
import { useNavigate } from 'react-router-dom';

const RecoverPassword: React.FC = () => {
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate if passwords match
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    // Clear any previous error
    setError('');

    // Backend logic to update the password
    console.log('Password updated successfully!');

    // Redirect user to login page
    navigate('/login');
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
        <h2 className="my-3">Recover Password</h2>
        <p>Set your new password below:</p>

        <Form onSubmit={handleSubmit}>

        <FormGroup>
            <Input
              type="text"
              id="verificationCode"
              placeholder="Enter verification code"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              required
            />
          </FormGroup>

          <FormGroup>
            <Input
              type="password"
              id="newPassword"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </FormGroup>

          <FormGroup>
            <Input
              type="password"
              id="confirmPassword"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </FormGroup>

          {error && (
            <p style={{ color: 'red', fontSize: '14px', marginBottom: '10px' }}>
              {error}
            </p>
          )}

          <Button color="primary" block type="submit">
            Reset Password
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

export default RecoverPassword;
