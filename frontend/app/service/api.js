// src/services/api.js

const API_BASE_URL = 'http://localhost:8000';

class ApiService {
    // Get token from session storage
    getToken() {
        return sessionStorage.getItem('token');
    }

    // Set token in session storage
    setToken(token) {
        sessionStorage.setItem('token', token);
    }

    // Remove token from session storage
    removeToken() {
        sessionStorage.removeItem('token');
    }

    // Create headers with authorization
    getHeaders() {
        const token = this.getToken();
        return {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        };
    }

    // Login
    async login(username, password) {
        const response = await fetch(`${API_BASE_URL}/api/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        if (!response.ok) {
            throw new Error('Invalid credentials');
        }

        const data = await response.json();
        this.setToken(data.token);
        return data;
    }

    // Get user info
    async getUserInfo() {
        const response = await fetch(`${API_BASE_URL}/api/user-info`, {
            headers: this.getHeaders()
        });

        if (response.status === 401 || response.status === 403) {
            this.removeToken();
            throw new Error('Unauthorized');
        }

        if (!response.ok) {
            throw new Error('Failed to fetch user info');
        }

        return response.json();
    }

    // Get user activity for a period
    async getUserActivity(startWeek, endWeek) {
        const params = new URLSearchParams({
            startWeek: startWeek,
            endWeek: endWeek
        });

        const response = await fetch(
            `${API_BASE_URL}/api/user-activity?${params}`,
            { headers: this.getHeaders() }
        );

        if (response.status === 401 || response.status === 403) {
            this.removeToken();
            throw new Error('Unauthorized');
        }

        if (!response.ok) {
            throw new Error('Failed to fetch user activity');
        }

        return response.json();
    }

    // Logout
    logout() {
        this.removeToken();
    }
}

export default new ApiService();