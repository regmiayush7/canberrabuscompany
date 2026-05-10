# Canberra Bus Company

## Overview
The Canberra Bus Company is an online bus ticketing and management system designed to streamline the process of booking bus tickets and managing bus operations. The application features role-based dashboards for users, bus drivers, and administrators, ensuring a tailored experience for each user type.

## Features
- **User Authentication**: Secure login and registration using JWT for authentication.
- **Role-Based Dashboards**:
  - **Users (Passengers)**: View available buses, booking history, and notifications.
  - **Bus Drivers**: Access assigned trips, passenger lists, and update trip statuses.
  - **Admins**: Manage users, buses, routes, and view reports.
- **Bus Management**: Admins can add, update, and remove bus details.
- **Ticket Booking**: Users can search for buses and book tickets easily.
- **Notifications**: Users receive notifications regarding their bookings and updates.

## Technology Stack
- **Frontend**: React.js for building user interfaces, with components for different user roles.
- **Backend**: Node.js with Express for handling API requests and managing server-side logic.
- **Database**: MongoDB for storing user, bus, and booking information.
- **Authentication**: JSON Web Tokens (JWT) for secure user authentication.

## Project Structure
```
Canberra-Bus-Company
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   ├── middleware
│   │   └── app.js
│   ├── package.json
│   └── tsconfig.json
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tsconfig.json
├── README.md
└── .gitignore
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the backend directory and install dependencies:
   ```
   cd backend
   npm install
   ```
3. Navigate to the frontend directory and install dependencies:
   ```
   cd frontend
   npm install
   ```
4. Start the backend server:
   ```
   cd backend
   npm start
   ```
5. Start the frontend application:
   ```
   cd frontend
   npm start
   ```

## Usage
- Access the application in your browser at `http://localhost:3000`.
- Use the login page to authenticate as a user, driver, or admin.
- Navigate through the dashboards to access respective functionalities.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.