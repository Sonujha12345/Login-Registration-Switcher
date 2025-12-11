document.addEventListener('DOMContentLoaded', () => {
    // --- Form Switcher Logic ---
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    // Function to switch to the login form
    loginTab.addEventListener('click', () => {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
    });

    // Function to switch to the registration form
    registerTab.addEventListener('click', () => {
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
    });


    // --- Form Validation Logic (Client-Side Example) ---

    // Simple Email Validation function
    const isValidEmail = (email) => {
        // Basic regex for email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Registration Form Submission Handler
    registerForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Stop the form from submitting normally

        const username = document.getElementById('reg-username').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value;

        // Validation Checks
        if (username.length < 3) {
            alert('Username must be at least 3 characters long.');
            return;
        }

        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        if (password.length < 6) {
            alert('Password must be at least 6 characters long.');
            return;
        }

        // If validation passes, you would typically send data to a server:
        // alert('Registration Successful! (Data would now be sent to the server)');
        console.log('Registration Data:', { username, email, password });
        
        // **Important:** For a real application, you would make an AJAX/Fetch request here.
        alert('Client-side validation passed. Check console for data log. (No server connection in this example)');
    });
    
    // Login Form Submission Handler
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Stop the form from submitting normally
        
        // Similar validation checks and server submission logic would go here.
        alert('Login attempted. (No server connection in this example)');
    });

});