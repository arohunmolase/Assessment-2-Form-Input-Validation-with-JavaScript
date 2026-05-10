const regForm = document.getElementById('regForm');

regForm.addEventListener('submit', function(event) {
    event.preventDefault();

    
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const age = document.getElementById('age').value;

    // 1. Full Name: Must not be empty and contain at least 2 words
    const nameWords = fullName.split(' ').filter(word => word !== "");
    if (fullName === "" || nameWords.length < 2) {
        alert("Invalid Name: Please enter your full name (at least two words).");
        return;
    }

    // 2. Email: Must follow a valid email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Invalid Email: Please enter a valid email address (e.g. name@domain.com).");
        return;
    }

    // 3. Password: 8+ chars, 1 uppercase, 1 number, 1 special character
    const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passRegex.test(password)) {
        alert("Invalid Password: Must be 8+ characters with an uppercase letter, a number, and a special character.");
        return;
    }

    // 4. Confirm Password: Must match Password
    if (password !== confirmPassword) {
        alert("Error: Passwords do not match.");
        return;
    }

    // 5. Age: Must be 18 or older
    if (age === "" || Number(age) < 18) {
        alert("Invalid Age: You must be 18 years or older.");
        return;
    }

    // --- SUCCESS ---
    alert("Success! Your registration form is valid and submitted.");
});