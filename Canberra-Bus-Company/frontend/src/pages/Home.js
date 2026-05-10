import React from 'react';

const Home = () => {
    return (
        <div className="home">
            <header className="home-header">
                <h1>Welcome to Canberra Bus Company</h1>
                <p>Your one-stop solution for online bus ticketing and management.</p>
            </header>
            <main className="home-content">
                <section className="home-services">
                    <h2>Our Services</h2>
                    <ul>
                        <li>Search and Book Bus Tickets</li>
                        <li>Manage Your Bookings</li>
                        <li>Driver and Admin Dashboards</li>
                    </ul>
                </section>
                <section className="home-contact">
                    <h2>Contact Us</h2>
                    <p>If you have any questions, feel free to reach out!</p>
                </section>
            </main>
        </div>
    );
};

export default Home;