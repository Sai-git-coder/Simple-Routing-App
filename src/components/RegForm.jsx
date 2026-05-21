import React, { useState } from 'react';
import { Col, Container, Form, Row, Button, Card } from 'react-bootstrap';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function RegForm({ getUserData }) {
    const navigate = useNavigate();
    const [userData, setUserData] = useState({
        fName: "",
        email: "",
        pass: "",
        cpass: "",
    });

    const [validationErrors, setValidationErrors] = useState({});

    const handleData = (event) => {
        setUserData({
            ...userData,
            [event.target.name]: event.target.value,
        });
    };

    const validateData = () => {
        let error = {};

        if (!userData.fName.trim()) {
            error.fName = "Full Name is required";
        } else if (!/^[a-zA-Z\s]+$/.test(userData.fName)) {
            error.fName = "Invalid Name format";
        }

        if (!userData.email.trim()) {
            error.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
            error.email = "Invalid email format";
        }

        if (!userData.pass.trim()) {
            error.pass = "Password is required";
        } else if (
            !/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/.test(userData.pass)
        ) {
            error.pass = "Incorrect Password";
        }

        if (!userData.cpass.trim()) {
            error.cpass = "Confirm Password is required";
        } else if (userData.pass.trim() !== userData.cpass.trim()) {
            error.cpass = "Passwords do not match";
        }

        return error;
    };

    const saveData = (e) => {
        e.preventDefault(); // Prevent reload
        const errors = validateData();

        if (Object.keys(errors).length > 0) {
            setValidationErrors(errors);
            toast.error("Please fill the form before submitting");
        } else {
            setValidationErrors({});
            getUserData(userData);


            localStorage.setItem("registeredUser", JSON.stringify(userData));

            toast.success("Signup successful!");
            navigate("/login-page");


            setUserData({
                fName: "",
                email: "",
                pass: "",
                cpass: "",
            });
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <Container>
                <h1 className="text-center mb-4 text-dark">Registration Form Page</h1>
                <Card className="p-4 mx-auto shadow" style={{ maxWidth: '700px' }}>
                    <Form onSubmit={saveData}>

                        <Form.Group as={Row} className="mb-3" controlId="formPlaintextName">
                            <Form.Label column sm="3" className="fw-bold">
                                Full Name
                            </Form.Label>
                            <Col sm="9">
                                <Form.Control
                                    type="text"
                                    name="fName"
                                    placeholder="Full Name"
                                    value={userData.fName}
                                    onChange={handleData}
                                />
                            </Col>
                            {validationErrors.fName && (
                                <p className="text-danger fs-6">{validationErrors.fName}</p>
                            )}
                        </Form.Group>


                        <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
                            <Form.Label column sm="3" className="fw-bold">
                                Email
                            </Form.Label>
                            <Col sm="9">
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="email@example.com"
                                    value={userData.email}
                                    onChange={handleData}
                                />
                            </Col>
                            {validationErrors.email && (
                                <p className="text-danger fs-6">{validationErrors.email}</p>
                            )}
                        </Form.Group>


                        <Form.Group as={Row} className="mb-3" controlId="formPlaintextPassword">
                            <Form.Label column sm="3" className="fw-bold">
                                Password
                            </Form.Label>
                            <Col sm="9">
                                <Form.Control
                                    type="password"
                                    name="pass"
                                    placeholder="**********"
                                    value={userData.pass}
                                    onChange={handleData}
                                />
                            </Col>
                            {validationErrors.pass && (
                                <p className="text-danger fs-6">{validationErrors.pass}</p>
                            )}
                        </Form.Group>

                        <Form.Group as={Row} className="mb-3" controlId="formPlaintextConfirmPassword">
                            <Form.Label column sm="3" className="fw-bold">
                                Confirm Password
                            </Form.Label>
                            <Col sm="9">
                                <Form.Control
                                    type="password"
                                    name="cpass"
                                    placeholder="Confirm Password"
                                    value={userData.cpass}
                                    onChange={handleData}
                                />
                            </Col>
                            {validationErrors.cpass && (
                                <p className="text-danger fs-6">{validationErrors.cpass}</p>
                            )}
                        </Form.Group>

                        <div className="text-center">
                            <Button variant="dark" type="submit" className="px-5">
                                Signup
                            </Button>
                        </div>
                    </Form>

                    <p className="mt-3 text-center">
                        Already have an Account?{' '}
                        <span
                            onClick={() => navigate("/login-page")}
                            style={{
                                color: 'blue',
                                cursor: 'pointer',
                                textDecoration: 'underline',
                            }}
                        >
                            Login
                        </span>
                    </p>
                </Card>
            </Container>
        </div>
    );
}

export default RegForm;
