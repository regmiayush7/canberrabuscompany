import React, { useEffect, useState } from 'react';
import { getUsers, getBuses, getReports } from '../services/api';
import Sidebar from './Sidebar';
import Header from './Header';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [buses, setBuses] = useState([]);
    const [reports, setReports] = useState([]);

    useEffect(() => {
        fetchUsers();
        fetchBuses();
        fetchReports();
    }, []);

    const fetchUsers = async () => {
        const response = await getUsers();
        setUsers(response.data);
    };

    const fetchBuses = async () => {
        const response = await getBuses();
        setBuses(response.data);
    };

    const fetchReports = async () => {
        const response = await getReports();
        setReports(response.data);
    };

    return (
        <div className="admin-dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Header title="Admin Dashboard" />
                <div className="dashboard-cards">
                    <div className="card">
                        <h3>Total Users</h3>
                        <p>{users.length}</p>
                    </div>
                    <div className="card">
                        <h3>Total Buses</h3>
                        <p>{buses.length}</p>
                    </div>
                    <div className="card">
                        <h3>Reports</h3>
                        <p>{reports.length}</p>
                    </div>
                </div>
                <div className="user-management">
                    <h2>User Management</h2>
                    {/* User management table will go here */}
                </div>
                <div className="bus-management">
                    <h2>Bus Management</h2>
                    {/* Bus management table will go here */}
                </div>
                <div className="reports-section">
                    <h2>Reports</h2>
                    {/* Reports table will go here */}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;