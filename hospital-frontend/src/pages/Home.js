import React from "react";
import { Container, Navbar, Nav, Button, Row, Col, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  return (
    <>
      {/* Navbar */}
      {/* <Navbar bg="primary" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="/">City Hospital</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="/doctors">Doctors</Nav.Link>
              <Nav.Link href="/appointments">Appointments</Nav.Link>
              <Nav.Link href="/contact">Contact Us</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar> */}

      {/* Hero Section */}
      <Container fluid className="text-center bg-light py-5">
        <h1>Welcome to City Hospital</h1>
        <p className="lead">Providing quality healthcare services for you and your family.</p>
        <Button variant="primary" href="/appointments">Book an Appointment</Button>
      </Container>

      {/* Services Section */}
      <Container className="py-5">
        <h2 className="text-center mb-4">Our Services</h2>
        <Row className="g-4">
          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Emergency Care</Card.Title>
                <Card.Text>24/7 emergency services with top medical staff.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Outpatient Services</Card.Title>
                <Card.Text>Consultations, diagnostics, and minor treatments.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="shadow">
              <Card.Body>
                <Card.Title>Surgical Procedures</Card.Title>
                <Card.Text>Advanced surgical services with state-of-the-art technology.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Home;
