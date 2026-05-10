import React, { useEffect, useState } from 'react';
import { getDriverProfile, viewAssignedTrips } from '../services/api';

const DriverDashboard = () => {
    const [driverProfile, setDriverProfile] = useState(null);
    const [assignedTrips, setAssignedTrips] = useState([]);

    useEffect(() => {
        const fetchDriverData = async () => {
            const profileData = await getDriverProfile();
            setDriverProfile(profileData);

            const tripsData = await viewAssignedTrips();
            setAssignedTrips(tripsData);
        };

        fetchDriverData();
    }, []);

    return (
        <div className="driver-dashboard">
            <h1>Welcome, {driverProfile ? driverProfile.full_name : 'Loading...'}</h1>
            <h2>Your Assigned Trips</h2>
            <ul>
                {assignedTrips.length > 0 ? (
                    assignedTrips.map(trip => (
                        <li key={trip.trip_id}>
                            <p>Route: {trip.route}</p>
                            <p>Departure: {trip.departure_time}</p>
                            <p>Status: {trip.status}</p>
                        </li>
                    ))
                ) : (
                    <p>No assigned trips at the moment.</p>
                )}
            </ul>
        </div>
    );
};

export default DriverDashboard;