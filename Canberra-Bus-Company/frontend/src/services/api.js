import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('token');

const authHeaders = () => ({
    Authorization: `Bearer ${getToken()}`
});

// Function to handle user login
export const login = async ({ email, password }) => {
    try {
        const response = await axios.post(`${API_URL}/auth/login`, { email, password });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

// Function to handle user registration
export const register = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/auth/register`, userData);
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

// Function to get user profile
export const getUserProfile = async () => {
    try {
        const response = await axios.get(`${API_URL}/user/profile`, {
            headers: authHeaders()
        });
        return response.data.user;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const getBookingHistory = async () => {
    return [];
};

export const getDriverProfile = async () => {
    try {
        const response = await axios.get(`${API_URL}/driver/profile`, {
            headers: authHeaders()
        });
        return response.data.driver || response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const viewAssignedTrips = async () => {
    try {
        const response = await axios.get(`${API_URL}/driver/trips`, {
            headers: authHeaders()
        });
        return response.data.trips || response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const getUsers = async () => {
    try {
        const response = await axios.get(`${API_URL}/admin/users`, {
            headers: authHeaders()
        });
        return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const getBuses = async () => {
    return [];
};

export const getReports = async () => {
    try {
        const response = await axios.get(`${API_URL}/admin/reports`, {
            headers: authHeaders()
        });
        return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
        throw error.response?.data || error;
    }
};

// Function to search for buses
export const searchBuses = async (searchCriteria) => {
    try {
        const response = await axios.post(`${API_URL}/user/search-buses`, searchCriteria, {
            headers: authHeaders()
        });
        return response.data.buses || [];
    } catch (error) {
        throw error.response?.data || error;
    }
};

// Function to book a ticket
export const bookTicket = async (ticketData) => {
    try {
        const response = await axios.post(`${API_URL}/user/book-ticket`, ticketData, {
            headers: authHeaders()
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};
