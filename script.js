// Get Form Elements
const form = document.getElementById("registerForm");

const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirmPassword")
};

// Validation Function
function validateField(field) {

    const value = field.value.trim();
    let error = "";

    if (field.id === "name") {
        if (value.length < 3) {
            error = "Name must contain at least 3 characters.";
        }
    }

    else if (field.id === "email") {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!pattern.test(value)) {
            error = "Enter a valid email address.";
        }
    }

    else if (field.id === "phone") {
        const pattern = /^[0-9]{10}$/;

        if (!pattern.test(value)) {
            error = "Enter a valid 10-digit phone number.";
        }
    }

    else if (field.id === "password") {
        if (value.length < 8) {
            error = "Password must contain at least 8 characters.";
        }
    }

    else if (field.id === "confirmPassword") {
        if (value !== fields.password.value) {
            error = "Passwords do not match.";
        }
    }

    // Display Error Message
    const errorElement = document.getElementById(
        field.id === "confirmPassword"
            ? "confirmError"
            : field.id + "Error"
    );

    errorElement.textContent = error;

    field.classList.toggle("invalid", error !== "");
    field.classList.toggle("valid", error === "" && value !== "");

    return error === "";
}

// Real-Time Validation
Object.values(fields).forEach(function(field) {

    field.addEventListener("input", function() {

        validateField(field);

        // Recheck confirm password when password changes
        if (field.id === "password" &&
            fields.confirmPassword.value !== "") {
            validateField(fields.confirmPassword);
        }

        document.getElementById("success").textContent = "";

    });

    // Validate when user leaves the input
    field.addEventListener("blur", function() {
        validateField(field);
    });

});

// Form Submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let isValid = true;

    Object.values(fields).forEach(function(field) {

        if (!validateField(field)) {
            isValid = false;
        }

    });

    if (isValid) {

        document.getElementById("success").textContent =
            "Account created successfully!";

        form.reset();

        Object.values(fields).forEach(function(field) {
            field.classList.remove("valid", "invalid");
        });

    }

});