import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => (
    <nav className="sidebar">
        <Link to="/">Home</Link>
        <Link to="/book-ticket">Book Ticket</Link>
        <Link to="/user-dashboard">User Dashboard</Link>
        <Link to="/driver-dashboard">Driver Dashboard</Link>
        <Link to="/admin-dashboard">Admin Dashboard</Link>
        <Link to="/manage-buses">Manage Buses</Link>
    </nav>
);

export default Sidebar;
