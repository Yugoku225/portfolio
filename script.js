document.getElementById('contactForm').addEventListener('submit', function(event) {
    // Prevent the form from actually submitting
    event.preventDefault();

    let isValid = true;

    // Get input values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Reset error messages
    document.getElementById('nameError').style.display = 'none';
    document.getElementById('emailError').style.display = 'none';
    document.getElementById('messageError').style.display = 'none';

    // Validate Name
    if (name === "") {
        document.getElementById('nameError').innerText = "Name is required.";
        document.getElementById('nameError').style.display = 'block';
        isValid = false;
    }

    // Validate Email (Simple check)
    if (email === "" || !email.includes('@')) {
        document.getElementById('emailError').innerText = "Please enter a valid email.";
        document.getElementById('emailError').style.display = 'block';
        isValid = false;
    }

    // Validate Message
    if (message === "") {
        document.getElementById('messageError').innerText = "Message cannot be empty.";
        document.getElementById('messageError').style.display = 'block';
        isValid = false;
    }

    // If all valid, show success alert
    if (isValid) {
        alert("Thank you, " + name + "! Your message has been sent (simulated).");
        document.getElementById('contactForm').reset();
    }
});