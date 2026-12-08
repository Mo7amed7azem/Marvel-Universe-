// ===== MARVEL UNIVERSE: Sign-up form (Password Requirements + Form Validation) =====

// 1) Get the elements from the page
var form = document.getElementById("signup-form");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var confirmInput = document.getElementById("confirm");
var successMsg = document.getElementById("success-msg");

// 2) Password requirements: each rule has a test that returns true or false
var rules = [
  { id: "rule-length",  test: function (p) { return p.length >= 8; } },
  { id: "rule-upper",   test: function (p) { return /[A-Z]/.test(p); } },
  { id: "rule-lower",   test: function (p) { return /[a-z]/.test(p); } },
  { id: "rule-number",  test: function (p) { return /[0-9]/.test(p); } },
  { id: "rule-special", test: function (p) { return /[^A-Za-z0-9]/.test(p); } }
];

// Check every rule and color the list item green (met) or leave it gray
function checkPasswordRules() {
  var allMet = true;
  for (var i = 0; i < rules.length; i++) {
    var item = document.getElementById(rules[i].id);
    if (rules[i].test(passwordInput.value)) {
      item.classList.add("met");
    } else {
      item.classList.remove("met");
      allMet = false;
    }
  }
  return allMet;
}

// Update the list live while the user types the password
passwordInput.addEventListener("input", checkPasswordRules);

// 3) Small helpers to show / clear an error message under a field
function showError(input, message) {
  document.getElementById(input.id + "-error").textContent = message;
  input.classList.add("invalid");
}
function clearError(input) {
  document.getElementById(input.id + "-error").textContent = "";
  input.classList.remove("invalid");
}

// 4) Form validation: runs when the user clicks "Join Now"
form.addEventListener("submit", function (event) {
  event.preventDefault();          // stop the page from reloading
  successMsg.textContent = "";
  var valid = true;

  // Name: at least 3 characters
  if (nameInput.value.trim().length < 3) {
    showError(nameInput, "Name must be at least 3 characters.");
    valid = false;
  } else {
    clearError(nameInput);
  }

  // Email: must look like name@site.com
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, "Please enter a valid email address.");
    valid = false;
  } else {
    clearError(emailInput);
  }

  // Password: must meet all the requirements
  if (!checkPasswordRules()) {
    showError(passwordInput, "Password does not meet all the requirements.");
    valid = false;
  } else {
    clearError(passwordInput);
  }

  // Confirm password: must match the password
  if (confirmInput.value === "" || confirmInput.value !== passwordInput.value) {
    showError(confirmInput, "Passwords do not match.");
    valid = false;
  } else {
    clearError(confirmInput);
  }

  // If everything is correct, show a success message
  if (valid) {
    successMsg.textContent = "Welcome to the Marvel Universe, " + nameInput.value.trim() + "!";
    form.reset();
    checkPasswordRules();          // reset the requirements list
  }
});
