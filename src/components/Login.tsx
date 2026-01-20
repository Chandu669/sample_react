import React, { useState } from 'react';
import { Button, Form, FormGroup, Input, Label } from 'reactstrap';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [userInput, setUserInput] = useState<string>('');

  const handleLogin = () => {
    navigate('/dashboard');
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100" style={{ background: 'linear-gradient(to right, #7F00FF, #E100FF)' }}>
      <div className="p-4" style={{ maxWidth: '400px', width: '100%', backgroundColor: '#fff', borderRadius: '8px', textAlign: 'center' }}>
        <h2 className="my-3">Login</h2>

        <Form>
          <FormGroup>
            <Input type="text" id="letters" placeholder="6-16 letters or numbers" />
          </FormGroup>

          <FormGroup>
            <Input type="password" id="alphanumeric" placeholder="6-16 alphanumeric password" />
          </FormGroup>

          <FormGroup>
            <div className="d-flex align-items-center">
              <Input
                type="text"
                id="verificationCode"
                placeholder="Verification Code"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                style={{ flex: 1 }}
              />
            </div>
          </FormGroup>

          <FormGroup className="d-flex justify-content-between align-items-center mt-3">
            <div>
              <Input type="checkbox" id="rememberPassword" style={{ marginRight: '5px' }} />
              <Label for="rememberPassword" style={{ margin: '0' }}>
                Remember password
              </Label>
            </div>

            <a href="/forgot-password" style={{ textDecoration: 'none', color: '#007bff' }}>
              Forget password
            </a>
          </FormGroup>

          <Button color="primary" block onClick={handleLogin}>Login</Button>

          <div className="mt-3">
            <p>Don't have an account? <a href="/register">Register here</a></p>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default Login;