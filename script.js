// FEATURE 1: Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn) {
  menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");
  });
}

// FEATURE 2: Form Validation
const form = document.getElementById("bookingForm");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const message = document.getElementById("message");

    if (name === "" || phone === "" || service === "" || date === "") {
      message.textContent = "Please fill in all fields.";
      message.style.color = "red";
    } else {
      message.textContent = "Thank you " + name + "! Your booking for " + service + " on " + date + " has been received. We will call you on " + phone + ".";
      message.style.color = "green";
      form.reset();
    }
  });
}
