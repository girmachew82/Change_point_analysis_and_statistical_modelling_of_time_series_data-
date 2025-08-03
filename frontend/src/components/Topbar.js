import React from 'react';
import { Navbar, Container, Button, Dropdown } from 'react-bootstrap';
import { FaBars, FaUserCircle } from 'react-icons/fa';
import { useAuth } from '../auth/AuthProvider';

const Topbar = ({ onToggle }) => {
  const { logout } = useAuth();

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container fluid>
        <Button variant="outline-secondary" onClick={onToggle}>
          <FaBars />
        </Button>
        <Navbar.Brand className="ms-3">Admin Dashboard</Navbar.Brand>

        <Dropdown className="ms-auto">
          <Dropdown.Toggle variant="light" id="dropdown-basic">
            <FaUserCircle size={22} className="me-2" />
            Admin
          </Dropdown.Toggle>

          <Dropdown.Menu align="end">
            <Dropdown.Item onClick={logout}>Logout</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Container>
    </Navbar>
  );
};

export default Topbar;
