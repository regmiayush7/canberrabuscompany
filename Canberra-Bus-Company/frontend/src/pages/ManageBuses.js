import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageBuses = () => {
    const [buses, setBuses] = useState([]);
    const [busNumber, setBusNumber] = useState('');
    const [busType, setBusType] = useState('');
    const [totalSeats, setTotalSeats] = useState('');
    const [status, setStatus] = useState('active');

    useEffect(() => {
        fetchBuses();
    }, []);

    const fetchBuses = async () => {
        try {
            const response = await axios.get('/api/admin/manage-buses');
            setBuses(response.data);
        } catch (error) {
            console.error('Error fetching buses:', error);
        }
    };

    const handleAddBus = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/admin/manage-buses', {
                bus_number: busNumber,
                bus_type: busType,
                total_seats: totalSeats,
                status: status,
            });
            fetchBuses();
            setBusNumber('');
            setBusType('');
            setTotalSeats('');
            setStatus('active');
        } catch (error) {
            console.error('Error adding bus:', error);
        }
    };

    const handleDeleteBus = async (busId) => {
        try {
            await axios.delete(`/api/admin/manage-buses/${busId}`);
            fetchBuses();
        } catch (error) {
            console.error('Error deleting bus:', error);
        }
    };

    return (
        <div>
            <h1>Manage Buses</h1>
            <form onSubmit={handleAddBus}>
                <input
                    type="text"
                    placeholder="Bus Number"
                    value={busNumber}
                    onChange={(e) => setBusNumber(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Bus Type"
                    value={busType}
                    onChange={(e) => setBusType(e.target.value)}
                    required
                />
                <input
                    type="number"
                    placeholder="Total Seats"
                    value={totalSeats}
                    onChange={(e) => setTotalSeats(e.target.value)}
                    required
                />
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
                <button type="submit">Add Bus</button>
            </form>
            <h2>Current Buses</h2>
            <ul>
                {buses.map((bus) => (
                    <li key={bus.bus_id}>
                        {bus.bus_number} - {bus.bus_type} - {bus.total_seats} seats - {bus.status}
                        <button onClick={() => handleDeleteBus(bus.bus_id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ManageBuses;