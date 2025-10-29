// app.js - moved from inline script in application.html
// Use optional chaining (?.) so this file can be safely included on all pages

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

// Role-based redirection (points to new static pages created)
const redirectMap = {
    patient: 'patient.html',
    doctor: 'doctor.html',
    admin: 'admin.html'
};

const redirectToPortal = (role) => {
    // keep a small notification for demo then redirect
    if (!role) return;
    const dest = redirectMap[role] || 'index.html';
    // optional alert for demo purposes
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
