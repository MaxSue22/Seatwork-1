document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let fullname = document.getElementById("fullname").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let dob = document.getElementById("dob").value;
  let terms = document.getElementById("terms").checked;
  let message = document.getElementById("message");

  // Email pattern
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Password pattern
  let passwordPattern = /^(?=.*[0-9])(?=.*[\W_]).{8,}$/;

  // Required fields
  if (fullname === "" || email === "" || password === "" || dob === "") {
    message.style.color = "red";
    message.textContent = "All fields are required.";
    return;
  }

  // Email validation
  if (!emailPattern.test(email)) {
    message.style.color = "red";
    message.textContent = "Invalid email address.";
    return;
  }

  // Password validation
  if (!passwordPattern.test(password)) {
    message.style.color = "red";
    message.textContent = "Password does not meet requirements.";
    return;
  }

  // Age validation (18+)
  let birthDate = new Date(dob);
  let today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();

  if (age < 18) {
    message.style.color = "red";
    message.textContent = "You must be at least 18 years old.";
    return;
  }

  // Terms validation
  if (!terms) {
    message.style.color = "red";
    message.textContent = "You must agree to the Terms & Conditions.";
    return;
  }

  // Success
  message.style.color = "green";
  message.textContent = "✅ Registration successful!";
});
