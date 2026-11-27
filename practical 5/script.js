const form = document.getElementById("registrationForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const dob = document.getElementById("dob");
const bloodGroup = document.getElementById("bloodGroup");
const department = document.getElementById("department");
const address = document.getElementById("address");
const emergencyName = document.getElementById("emergencyName");
const emergencyMobile = document.getElementById("emergencyMobile");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const showPassword = document.getElementById("showPassword");
const documentFile = document.getElementById("document");
const terms = document.getElementById("terms");

const nameRegex = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const mobileRegex = /^[6-9]\d{9}$/;
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,30}$/;

// Date of birth cannot be after today
dob.max = new Date().toISOString().split("T")[0];

// Show an error message under a field and mark the field red
function showError(errorId, field, message) {
  document.getElementById(errorId).textContent = message;
  if (field) field.classList.add("invalid");
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(function (error) {
    error.textContent = "";
  });
  document.querySelectorAll(".invalid").forEach(function (field) {
    field.classList.remove("invalid");
  });
  document.getElementById("successMessage").textContent = "";
}

// Only allow digits in mobile fields
[mobile, emergencyMobile].forEach(function (field) {
  field.addEventListener("input", function () {
    field.value = field.value.replace(/\D/g, "");
  });
});

// Address character counter
address.addEventListener("input", function () {
  document.getElementById("addressCount").textContent =
    address.value.length + " / 200";
});

// Show / hide passwords
showPassword.addEventListener("change", function () {
  const type = showPassword.checked ? "text" : "password";
  password.type = type;
  confirmPassword.type = type;
});

// Password strength
password.addEventListener("input", function () {
  const value = password.value;
  const strengthText = document.getElementById("passwordStrength");

  if (value.length === 0) {
    strengthText.textContent = "";
    return;
  }

  let strength = 0;
  if (value.length >= 8) strength++;
  if (/[a-z]/.test(value)) strength++;
  if (/[A-Z]/.test(value)) strength++;
  if (/\d/.test(value)) strength++;
  if (/[@$!%*?&]/.test(value)) strength++;

  if (strength <= 2) {
    strengthText.textContent = "Password Strength: Weak";
    strengthText.style.color = "red";
  } else if (strength <= 4) {
    strengthText.textContent = "Password Strength: Medium";
    strengthText.style.color = "orange";
  } else {
    strengthText.textContent = "Password Strength: Strong";
    strengthText.style.color = "green";
  }
});

// Clear button also resets messages and counters
form.addEventListener("reset", function () {
  clearErrors();
  document.getElementById("passwordStrength").textContent = "";
  document.getElementById("addressCount").textContent = "0 / 200";
  password.type = "password";
  confirmPassword.type = "password";
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors();

  let isValid = true;
  fullName.value = fullName.value.trim();
  email.value = email.value.trim();
  mobile.value = mobile.value.trim();
  address.value = address.value.trim();
  emergencyName.value = emergencyName.value.trim();

  if (fullName.value === "") {
    showError("nameError", fullName, "Full name is required.");
    isValid = false;
  } else if (!nameRegex.test(fullName.value)) {
    showError("nameError", fullName, "Name should contain only letters and single spaces.");
    isValid = false;
  }

  if (email.value === "") {
    showError("emailError", email, "Email address is required.");
    isValid = false;
  } else if (!emailRegex.test(email.value)) {
    showError("emailError", email, "Please enter a valid email address.");
    isValid = false;
  }

  if (mobile.value === "") {
    showError("mobileError", mobile, "Mobile number is required.");
    isValid = false;
  } else if (!mobileRegex.test(mobile.value)) {
    showError("mobileError", mobile, "Enter a valid 10-digit Indian mobile number.");
    isValid = false;
  }

  if (dob.value === "") {
    showError("dobError", dob, "Date of birth is required.");
    isValid = false;
  } else if (new Date(dob.value) > new Date()) {
    showError("dobError", dob, "Date of birth cannot be in the future.");
    isValid = false;
  }

  if (!document.querySelector('input[name="gender"]:checked')) {
    showError("genderError", null, "Please select your gender.");
    isValid = false;
  }

  if (bloodGroup.value === "") {
    showError("bloodError", bloodGroup, "Please select your blood group.");
    isValid = false;
  }

  if (department.value === "") {
    showError("departmentError", department, "Please select a department.");
    isValid = false;
  }

  if (address.value === "") {
    showError("addressError", address, "Address is required.");
    isValid = false;
  } else if (address.value.length < 10) {
    showError("addressError", address, "Address must contain at least 10 characters.");
    isValid = false;
  }

  if (emergencyName.value === "") {
    showError("emergencyNameError", emergencyName, "Emergency contact name is required.");
    isValid = false;
  } else if (!nameRegex.test(emergencyName.value)) {
    showError("emergencyNameError", emergencyName, "Name should contain only letters and single spaces.");
    isValid = false;
  }

  if (emergencyMobile.value === "") {
    showError("emergencyMobileError", emergencyMobile, "Emergency contact mobile is required.");
    isValid = false;
  } else if (!mobileRegex.test(emergencyMobile.value)) {
    showError("emergencyMobileError", emergencyMobile, "Enter a valid 10-digit mobile number.");
    isValid = false;
  } else if (emergencyMobile.value === mobile.value) {
    showError("emergencyMobileError", emergencyMobile, "Emergency number must be different from your number.");
    isValid = false;
  }

  if (password.value === "") {
    showError("passwordError", password, "Password is required.");
    isValid = false;
  } else if (!passwordRegex.test(password.value)) {
    showError(
      "passwordError",
      password,
      "Password must contain 8-30 characters, including uppercase, lowercase, number and special character."
    );
    isValid = false;
  }

  if (confirmPassword.value === "") {
    showError("confirmPasswordError", confirmPassword, "Please confirm your password.");
    isValid = false;
  } else if (password.value !== confirmPassword.value) {
    showError("confirmPasswordError", confirmPassword, "Passwords do not match.");
    isValid = false;
  }

  if (documentFile.files.length > 0) {
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    const selectedFile = documentFile.files[0];

    if (!allowedTypes.includes(selectedFile.type)) {
      showError("fileError", documentFile, "Only JPG, PNG, and PDF files are allowed.");
      isValid = false;
    } else if (selectedFile.size > 5 * 1024 * 1024) {
      showError("fileError", documentFile, "File size must not exceed 5 MB.");
      isValid = false;
    }
  }

  if (!terms.checked) {
    showError("termsError", null, "You must confirm the information before registration.");
    isValid = false;
  }

  if (isValid) {
    document.getElementById("successMessage").textContent =
      "Thank you " + fullName.value + "! Registration for " +
      department.value + " completed successfully.";
  } else {
    // jump to the first field with a problem
    const firstError = document.querySelector(".invalid");
    if (firstError) firstError.focus();
  }
});
