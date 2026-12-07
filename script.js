
// ==============================
// MY RESUME WEBSITE JAVASCRIPT
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    // Automatic year in footer

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


// ==============================
// CONTACT FORM
// ==============================

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get user information
        const name = document.getElementById("visitorName").value.trim();
        const email = document.getElementById("visitorEmail").value.trim();
        const message = document.getElementById("visitorMessage").value.trim();

        // Your receiving email address
        const yourEmail = "imannafisah7@email.com";

        // Email subject
        const subject = encodeURIComponent(
            "Resume Website Enquiry from " + name
        );

        // Email content
        const body = encodeURIComponent(
            "From: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        // Show notification
        document.getElementById("formMessage").textContent =
            "Opening your email application...";

        // Open email application
        window.location.href =
            `mailto:${yourEmail}?subject=${subject}&body=${body}`;

    });

}
