const API_BASE = 'http://localhost:5000/api';
let token = '';

function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

async function makeRequest(url, options = {}) {
    try {
        const response = await fetch(url, options);
        const data = await response.json();
        return { success: response.ok, data, status: response.status };
    } catch (error) {
        return { success: false, data: { message: error.message } };
    }
}

async function register() {
    const response = await makeRequest(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: document.getElementById('reg-username').value,
            email: document.getElementById('reg-email').value,
            password: document.getElementById('reg-password').value,
            role: document.getElementById('reg-role').value
        })
    });

    const responseDiv = document.getElementById('register-response');
    responseDiv.textContent = JSON.stringify(response.data, null, 2);
    responseDiv.className = response.success ? 'response success' : 'response error';
}

async function login() {
    const response = await makeRequest(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email: document.getElementById('login-email').value,
            password: document.getElementById('login-password').value
        })
    });

    const responseDiv = document.getElementById('login-response');
    responseDiv.textContent = JSON.stringify(response.data, null, 2);
    responseDiv.className = response.success ? 'response success' : 'response error';

    if (response.success && response.data.token) {
        token = response.data.token;
        document.getElementById('token').value = token;
    }
}

async function getUsers() {
    const response = await makeRequest(`${API_BASE}/admin/users`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });

    const responseDiv = document.getElementById('admin-response');
    responseDiv.textContent = JSON.stringify(response.data, null, 2);
    responseDiv.className = response.success ? 'response success' : 'response error';
}

async function getContent() {
    const response = await makeRequest(`${API_BASE}/editor/content`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });

    const responseDiv = document.getElementById('editor-response');
    responseDiv.textContent = JSON.stringify(response.data, null, 2);
    responseDiv.className = response.success ? 'response success' : 'response error';
}

async function createContent() {
    const response = await makeRequest(`${API_BASE}/editor/content`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({
            title: document.getElementById('content-title').value,
            body: document.getElementById('content-body').value
        })
    });

    const responseDiv = document.getElementById('editor-response');
    responseDiv.textContent = JSON.stringify(response.data, null, 2);
    responseDiv.className = response.success ? 'response success' : 'response error';
}

async function getViewerContent() {
    const response = await makeRequest(`${API_BASE}/viewer/content`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });

    const responseDiv = document.getElementById('viewer-response');
    responseDiv.textContent = JSON.stringify(response.data, null, 2);
    responseDiv.className = response.success ? 'response success' : 'response error';
}

async function getProfile() {
    const response = await makeRequest(`${API_BASE}/viewer/profile`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });

    const responseDiv = document.getElementById('viewer-response');
    responseDiv.textContent = JSON.stringify(response.data, null, 2);
    responseDiv.className = response.success ? 'response success' : 'response error';
}
