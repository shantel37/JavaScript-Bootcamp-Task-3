const form = document.getElementById("signupForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const terms = document.getElementById("terms");

    let valid = true;

    document.getElementById("usernameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("passwordError").textContent = "";
    document.getElementById("termsError").textContent = "";

    username.classList.remove("invalid");
    email.classList.remove("invalid");
    password.classList.remove("invalid");

    if (username.value.trim() === "") {
        document.getElementById("usernameError").textContent =
            "Username is required";
        username.classList.add("invalid");
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value)) {
        document.getElementById("emailError").textContent =
            "Enter a valid email address";
        email.classList.add("invalid");
        valid = false;
    }

    if (password.value.length < 8) {
        document.getElementById("passwordError").textContent =
            "Password must be at least 8 characters";
        password.classList.add("invalid");
        valid = false;
    }

    if (!terms.checked) {
        document.getElementById("termsError").textContent =
            "You must accept the terms";
        valid = false;
    }

    if (valid) {
        alert("Signup Successful!");
    }
});