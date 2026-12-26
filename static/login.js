document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault(); 

    const formData = {
        fname: document.getElementById('firstName').value,
        lname: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
    };

    try {
        const response = await fetch('/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        const result = await response.json(); // Fixed: Removed the second duplicate line

        if (response.ok) {
            alert("Registration Successful! Redirecting to your Dashboard...");
            window.location.href = "/dashboard"; 
        } else {
            alert("Error: " + result.error);
        }
        
    } catch (error) {
        console.error("Connection Error:", error);
        alert("Failed to connect to the server.");
    }
});