import React, { useEffect, useState } from 'react';
import { getUserProfile, getBookingHistory } from '../services/api';
import Sidebar from './Sidebar';
import Header from './Header';

const UserDashboard = () => {
    const [userProfile, setUserProfile] = useState(null);
    const [bookingHistory, setBookingHistory] = useState([]);

    useEffect(() => {
        const fetchUserData = async () => {
            const profileData = await getUserProfile();
            setUserProfile(profileData);

            const historyData = await getBookingHistory();
            setBookingHistory(historyData);
        };

        fetchUserData();
    }, []);

    return (
        <div className="dashboard-container">
            <Sidebar />
            <div className="dashboard-content">
                <Header title="User Dashboard" />
                {userProfile && (
                    <div className="user-profile">
                        <h2>Welcome, {userProfile.full_name}</h2>
                        <p>Email: {userProfile.email}</p>
                        <p>Phone: {userProfile.phone}</p>
                        <p>Address: {userProfile.address}</p>
                    </div>
                )}
                <div className="booking-history">
                    <h3>Your Booking History</h3>
                    {bookingHistory.length > 0 ? (
                        <ul>
                            {bookingHistory.map((booking) => (
                                <li key={booking.booking_id}>
                                    {booking.schedule_id} - {booking.seat_number} - {booking.booking_status}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No bookings found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;