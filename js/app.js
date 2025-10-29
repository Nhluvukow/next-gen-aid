// app.js - moved from inline script in application.html
// Uses a small path helper so redirects work whether this script is loaded from root or from the pages folder

// DOM Elements (may be null on dashboard pages)
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const closeLoginModal = document.getElementById('closeLoginModal');
const closeSignupModal = document.getElementById('closeSignupModal');
const showSignupModal = document.getElementById('showSignupModal');
const showLoginModal = document.getElementById('showLoginModal');
const patientBtn = document.getElementById('patientBtn');
const doctorBtn = document.getElementById('doctorBtn');
const adminBtn = document.getElementById('adminBtn');
const patientRole = document.getElementById('patientRole');
const doctorRole = document.getElementById('doctorRole');
const adminRole = document.getElementById('adminRole');

// Show Login Modal
loginBtn?.addEventListener('click', () => {
    loginModal.style.display = 'flex';
});

// Show Signup Modal
signupBtn?.addEventListener('click', () => {
    signupModal.style.display = 'flex';
});

// Close Modals
closeLoginModal?.addEventListener('click', () => {
    loginModal.style.display = 'none';
});

closeSignupModal?.addEventListener('click', () => {
    signupModal.style.display = 'none';
});

// Switch between Login and Signup modals
showSignupModal?.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.style.display = 'none';
    signupModal.style.display = 'flex';
});

showLoginModal?.addEventListener('click', (e) => {
    e.preventDefault();
    signupModal.style.display = 'none';
    loginModal.style.display = 'flex';
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
    if (e.target === signupModal) {
        signupModal.style.display = 'none';
    }
});

// Redirection helper: if current page is inside the "pages" folder, links are relative to that folder,
// otherwise they should point into "pages/" from the root.
function pagesPrefix() {
    try {
        const path = window.location.pathname || '';
        // when opened via file:// the path often looks like /C:/.../next%20Gen%20aid/...
        return path.includes('/pages/') ? '' : 'pages/';
    } catch (e) {
        return 'pages/';
    }
}

const redirectMap = {
    patient: 'patient.html',
    doctor: 'doctor.html',
    admin: 'admin.html'
};

const redirectToPortal = (role) => {
    if (!role) return;
    const prefix = pagesPrefix();
    const dest = prefix + (redirectMap[role] || 'index.html');
    alert(`Redirecting to ${role} portal...`);
    window.location.href = dest;
};

// Add event listeners for role buttons
patientBtn?.addEventListener('click', () => redirectToPortal('patient'));
doctorBtn?.addEventListener('click', () => redirectToPortal('doctor'));
adminBtn?.addEventListener('click', () => redirectToPortal('admin'));
patientRole?.addEventListener('click', () => redirectToPortal('patient'));
doctorRole?.addEventListener('click', () => redirectToPortal('doctor'));
adminRole?.addEventListener('click', () => redirectToPortal('admin'));

// Form submission handlers
document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const role = document.getElementById('loginRole').value;
    if (role) {
        alert(`Logging in as ${role}...`);
        loginModal.style.display = 'none';
        redirectToPortal(role);
    } else {
        alert('Please select your role');
    }
});

document.getElementById('signupForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const role = document.getElementById('signupRole').value;
    if (role) {
        alert(`Creating account as ${role}...`);
        signupModal.style.display = 'none';
        redirectToPortal(role);
    } else {
        alert('Please select your role');
    }
});
