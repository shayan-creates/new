document.getElementById('userForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission

    // Clear previous errors
    document.getElementById('firstNameError').textContent = '';
    document.getElementById('lastNameError').textContent = '';
    document.getElementById('phoneNumberError').textContent = '';
    document.getElementById('emailError').textContent = '';

    let isValid = true;

    // First Name validation
    const firstName = document.getElementById('firstName').value.trim();
    const firstNameRegex = /^[a-zA-Z]+$/;
    if (!firstNameRegex.test(firstName)) {
        document.getElementById('firstNameError').textContent = 'First name must contain only letters.';
        isValid = false;
    }

    // Last Name validation
    const lastName = document.getElementById('lastName').value.trim();
    const lastNameRegex = /^[a-zA-Z]+$/;
    if (!lastNameRegex.test(lastName)) {
        document.getElementById('lastNameError').textContent = 'Last name must contain only letters.';
        isValid = false;
    }

    // Phone Number validation
    const phoneNumber = document.getElementById('phoneNumber').value.trim();
    const phoneRegex = /^\d{11}$/; // Assuming 10-digit US phone number
    if (!phoneRegex.test(phoneNumber)) {
        document.getElementById('phoneNumberError').textContent = 'Phone number must be 11 digits.';
        isValid = false;
    }

    // Email validation (general email format)
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = 'Email must be a valid email address.';
        isValid = false;
    }

    if (isValid) {
        alert('Form submitted successfully!');
        // Here you can add code to actually submit the form or handle the data
    }
});

