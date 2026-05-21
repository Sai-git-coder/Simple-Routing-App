import React, { useState } from "react";
import { Col, Container, Form, Row, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function LoginComp() {
    const navigate = useNavigate();
    const [loginData, setLoginData] = useState({
        email: "",
        pass: ""
    });
    

    const handleChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

        if (!storedUser) {
            toast.error("No user found. Please register first.");
            navigate("/signup-page");
            return;
        }


        if (loginData.email === storedUser.email && loginData.pass === storedUser.pass) {
            toast.success(`Welcome back, ${storedUser.fName}!`);
            navigate("/");
        } else {
            toast.error("Invalid password! Please try again.");
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <Container>
                <h1 className="text-center mb-4 text-dark">Login Page</h1>
                <Card className="p-4 mx-auto shadow" style={{ maxWidth: "600px" }}>
                    <Form onSubmit={handleLogin}>

                        <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
                            <Form.Label column sm="3" className="fw-bold">
                                Email Address
                            </Form.Label>
                            <Col sm="9">
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="email@example.com"
                                    value={loginData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </Col>
                        </Form.Group>


                        <Form.Group as={Row} className="mb-4" controlId="formPlaintextPassword">
                            <Form.Label column sm="3" className="fw-bold">
                                Password
                            </Form.Label>
                            <Col sm="9">
                                <Form.Control
                                    type="password"
                                    name="pass"
                                    placeholder="**********"
                                    value={loginData.pass}
                                    onChange={handleChange}
                                    required
                                />
                            </Col>
                        </Form.Group>

                        <div className="text-center">
                            <Button variant="dark" type="submit" className="px-5">
                                Login
                            </Button>
                        </div>
                    </Form>

                    <p className="mt-3 text-center">
                        Don’t have an Account?{" "}
                        <span
                            onClick={() => navigate("/signup-page")}
                            style={{
                                color: "blue",
                                cursor: "pointer",
                                textDecoration: "underline",
                            }}
                        >
                            Register
                        </span>
                    </p>
                </Card>
            </Container>
        </div>
    );
}

export default LoginComp;
