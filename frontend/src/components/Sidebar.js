import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaTachometerAlt, FaUsers, FaCog } from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = ({ collapsed }) => (
  <div className={`sidebar bg-black text-white p-3 ${collapsed ? 'collapsed' : ''}`}>
    <h5 className="text-white">{!collapsed && 'Admin'}</h5>
    <Nav className="flex-column mt-4">
      <Nav.Link as={Link} to="/" className="text-white"><FaTachometerAlt /> {!collapsed && 'Dashboard'}</Nav.Link>
      <Nav.Link as={Link} to="/users" className="text-white"><FaUsers /> {!collapsed && 'Users'}</Nav.Link>
      <Nav.Link as={Link} to="/settings" className="text-white"><FaCog /> {!collapsed && 'Settings'}</Nav.Link>
    </Nav>
  </div>
);

export default Sidebar;
