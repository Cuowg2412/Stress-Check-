// helper functions for custom messages (same as in other pages)
function showAlert(message) {
    const overlay = document.createElement('div');
    overlay.className = 'alert-overlay';
    overlay.innerHTML = `
        <div class="alert-box">
            <h3>StressCheck says</h3>
            <p>${message}</p>
            <button class="alert-button">OK</button>
        </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector('.alert-button').addEventListener('click', () => overlay.remove());
}

function showConfirm(message) {
    return new Promise(resolve => {
        const overlay = document.createElement('div');
        overlay.className = 'alert-overlay';
        overlay.innerHTML = `
            <div class="alert-box">
                <h3>StressCheck says</h3>
                <p>${message}</p>
                <div style="margin-top:20px; display:flex; justify-content:center; gap:20px;">
                    <button class="alert-button ok" id="confirmOk">OK</button>
                    <button class="alert-button cancel" id="confirmCancel">Cancel</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        overlay.querySelector('#confirmOk').addEventListener('click', () => { overlay.remove(); resolve(true); });
        overlay.querySelector('#confirmCancel').addEventListener('click', () => { overlay.remove(); resolve(false); });
    });
}

// === 1. REGISTRATION HANDLER ===
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const pass = document.getElementById('regPass').value;

        let users = JSON.parse(localStorage.getItem('users')) || [];
        
        if (users.find(u => u.email === email)) {
            showAlert('This email is already in use!');
            return;
        }

        users.push({ name, email, password: pass });
        localStorage.setItem('users', JSON.stringify(users));
        showAlert('Registration successful! Please login now.');
        setTimeout(() => window.location.href = 'login.html', 1500);
    });
}

// === 2. LOGIN HANDLER ===
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPass').value;

        let users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === pass);

            if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            showAlert('Login successful!');
            setTimeout(() => window.location.href = 'index.html', 1500);
        } else {
            showAlert('Wrong email or password!');
        }
    });
}

// === 3. DISPLAY USER NAME ON HOME PAGE ===
// This section will run automatically when file loads
window.addEventListener('DOMContentLoaded', () => {
    // Get logged-in user
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const loginBtn = document.getElementById('headerLoginBtn');
    const logoutArea = document.getElementById('logoutArea');
    
    // If user exists and login button found
    if (user && loginBtn) {
        // 1. Replace "Login" button with User Name
        loginBtn.innerHTML = `<i class="fas fa-user"></i> ${user.name}`;
        
        // Adjust style for cleaner look (remove black background)
        loginBtn.style.backgroundColor = 'transparent';
        loginBtn.style.color = '#1F2937';
        loginBtn.style.border = '2px solid #E5E7EB';
        loginBtn.href = '#'; // Clicking doesn't navigate

        // 2. Show logout button next to it
        if (logoutArea) {
            logoutArea.innerHTML = `
                <button onclick="logout()" class="btn" style="background:#FEE2E2; color:#EF4444; margin-left:10px; padding:10px 15px;" title="Logout">
                    <i class="fas fa-sign-out-alt"></i>
                </button>
            `;
        }
    }
});

// Logout function
function logout() {
    showConfirm('Are you sure you want to logout?').then(ok => {
        if(ok) {
            localStorage.removeItem('currentUser');
            window.location.reload();
        }
    });
}