const API_URL = 'http://localhost:5000';

function toggleForm() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const messageEl = document.getElementById('alert-message');
    
    // Clear messages
    messageEl.className = 'message';
    messageEl.innerText = '';
    
    // Reset forms
    loginForm.reset();
    signupForm.reset();

    if (loginForm.classList.contains('active-form')) {
        loginForm.classList.remove('active-form');
        loginForm.classList.add('hidden-form');
        signupForm.classList.remove('hidden-form');
        signupForm.classList.add('active-form');
    } else {
        signupForm.classList.remove('active-form');
        signupForm.classList.add('hidden-form');
        loginForm.classList.remove('hidden-form');
        loginForm.classList.add('active-form');
    }
}

function showMessage(msg, type) {
    const messageEl = document.getElementById('alert-message');
    messageEl.innerText = msg;
    messageEl.className = `message ${type}`;
}

// Signup handler
document.getElementById('signup-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const age = document.getElementById('signup-age').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long!', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, age, email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showMessage(data.message || 'Signup successful! Please login.', 'success');
            setTimeout(() => {
                toggleForm();
            }, 2000);
        } else {
            showMessage(data.error || 'Signup failed', 'error');
        }
    } catch (err) {
        showMessage('Server error. Is the backend running?', 'error');
    }
});

// Login handler
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showMessage('Login successful! Welcome back Guardian! 🌍🚀', 'success');
            localStorage.setItem("eco_user", JSON.stringify(data.user));
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);
        } else {
            showMessage(data.error || 'Login failed', 'error');
        }
    } catch (err) {
        showMessage('Server error. Is the backend running?', 'error');
    }
});
