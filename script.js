document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    const contactInput = document.getElementById("contact");
    const emailInput = document.getElementById("email");
    const nameInput = document.getElementById("fname");

    if (contactInput) contactInput.addEventListener("input", validateContact);
    if (emailInput) emailInput.addEventListener("input", validateEmail);
    if (nameInput) nameInput.addEventListener("input", validateName);
    contactForm.addEventListener("submit", validateForm);

    const testButton = document.createElement("button");
    testButton.type = "button";
    testButton.textContent = "Run Tests";
    testButton.className = "test-btn";
    testButton.addEventListener("click", testValidationFunctions);
    contactForm.insertAdjacentElement("afterend", testButton);
});

function validateContact() {
    const contactInput = document.getElementById("contact");
    const contactError = document.getElementById("contactError");
    if (!contactInput || !contactError) return;

    if (/[a-zA-Z]/.test(contactInput.value)) {
        contactError.style.display = "block";
        console.log("Test Failed: Contact should not contain letters");
    } else {
        contactError.style.display = "none";
        console.log("Test Passed: Contact is valid");
    }
}

function validateEmail() {
    const emailInput = document.getElementById("email");
    const emailError = document.getElementById("emailError");
    if (!emailInput || !emailError) return;

    if (/^\S+@gmail\.com$/.test(emailInput.value)) {
        emailError.style.display = "none";
        console.log("Test Passed: Valid Gmail");
    } else {
        emailError.style.display = "block";
        console.log("Test Failed: Invalid email format");
    }
}

function validateName() {
    const nameInput = document.getElementById("fname");
    const nameError = document.getElementById("nameError");
    if (!nameInput || !nameError) return;

    const trimmed = nameInput.value.trim();
    if (/^[a-zA-Z ]{1,50}$/.test(trimmed)) {
        const spaceCount = (trimmed.match(/ /g) || []).length;
        if (spaceCount >= 1 && spaceCount <= 3) {
            nameError.style.display = "none";
            console.log("Test Passed: Valid full name");
        } else {
            nameError.style.display = "block";
            console.log("Test Failed: Name does not meet space criteria");
        }
    } else {
        nameError.style.display = "block";
        console.log("Test Failed: Invalid name format");
    }
}

function validateForm(event) {
    validateContact();
    validateEmail();
    validateName();

    const errors = document.querySelectorAll(".error");
    for (const error of errors) {
        if (error.style.display === "block") {
            event.preventDefault();
            console.log("Form Submission Blocked: Errors Found");
            return;
        }
    }
    console.log("Form Submitted Successfully");
}

function testValidationFunctions() {
    const nameInput = document.getElementById("fname");
    const contactInput = document.getElementById("contact");
    const emailInput = document.getElementById("email");

    const prev = {
        name: nameInput.value,
        contact: contactInput.value,
        email: emailInput.value
    };

    nameInput.value = "Govind Batala";
    contactInput.value = "9848613800";
    emailInput.value = "student@gmail.com";
    validateName();
    validateContact();
    validateEmail();

    nameInput.value = prev.name;
    contactInput.value = prev.contact;
    emailInput.value = prev.email;
}
