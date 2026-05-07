import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const Login = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    otp: "",
  });
  const [generatedOtp, setGeneratedOtp] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateOtp = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otp);
    setFormData({ ...formData, otp });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login details:", formData);
    alert("Login submitted: " + JSON.stringify(formData));
  };

  return (
    <div className="login-page" style={{ maxWidth: "520px", margin: "0 auto", padding: "24px" }}>
      <h2 className="mb-4">Login</h2>
      <Form onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Form.Group as={Col} controlId="loginName">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Row>

        <Row className="mb-3">
          <Form.Group as={Col} controlId="loginEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Row>

        <Row className="mb-3">
          <Form.Group as={Col} controlId="loginPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Row>

        <Row className="mb-3 align-items-end">
          <Form.Group as={Col} controlId="loginOtp">
            <Form.Label>One-time Password (OTP)</Form.Label>
            <Form.Control
              type="text"
              name="otp"
              placeholder="Enter OTP"
              value={formData.otp}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Col xs="auto">
            <Button variant="secondary" onClick={generateOtp} className="mt-2">
              Generate OTP
            </Button>
          </Col>
        </Row>

        {generatedOtp && (
          <div className="mb-3">
            <strong>Generated OTP:</strong> {generatedOtp}
          </div>
        )}

        <Button variant="primary" type="submit">
          Login
        </Button>
      </Form>
    </div>
  );
};

export default Login;