import React, { useState } from 'react';
import { searchBuses, bookTicket } from '../services/api';

const BookTicket = () => {
    const [buses, setBuses] = useState([]);
    const [selectedBus, setSelectedBus] = useState(null);
    const [seatNumber, setSeatNumber] = useState('');
    const [bookingStatus, setBookingStatus] = useState('');

    const handleSearch = async (event) => {
        event.preventDefault();
        const source = event.target.source.value;
        const destination = event.target.destination.value;
        const date = event.target.date.value;

        const result = await searchBuses({ source, destination, date });
        setBuses(result);
    };

    const handleBooking = async () => {
        if (selectedBus && seatNumber) {
            const result = await bookTicket({ scheduleId: selectedBus.bus_id, seatNumber });
            setBookingStatus(result ? 'Booking successful!' : 'Booking failed. Please try again.');
        } else {
            setBookingStatus('Please select a bus and enter a seat number.');
        }
    };

    return (
        <div>
            <h2>Book a Ticket</h2>
            <form onSubmit={handleSearch}>
                <input type="text" name="source" placeholder="Source" required />
                <input type="text" name="destination" placeholder="Destination" required />
                <input type="date" name="date" required />
                <button type="submit">Search Buses</button>
            </form>

            {buses.length > 0 && (
                <div>
                    <h3>Available Buses</h3>
                    <ul>
                        {buses.map(bus => (
                            <li key={bus.bus_id}>
                                <span>{bus.bus_number} - {bus.bus_type}</span>
                                <button onClick={() => setSelectedBus(bus)}>Select</button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {selectedBus && (
                <div>
                    <h4>Selected Bus: {selectedBus.bus_number}</h4>
                    <input 
                        type="text" 
                        value={seatNumber} 
                        onChange={(e) => setSeatNumber(e.target.value)} 
                        placeholder="Enter Seat Number" 
                        required 
                    />
                    <button onClick={handleBooking}>Book Ticket</button>
                </div>
            )}

            {bookingStatus && <p>{bookingStatus}</p>}
        </div>
    );
};

export default BookTicket;
