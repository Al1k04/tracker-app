const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const phoneError = document.getElementById("phone-error");
const submitError = document.getElementById("submit-error");

const validateName = () => {
  const name = document.getElementById("contact-me").value;

  if (name.length === 0) {
    nameError.innerHTML = "Name is required";
    return false;
  }
  if (!name.match(/^[A-Za-z]+\s[A-Za-z]+$/)) {
    nameError.innerHTML = "Write full name";
    return false;
  }

  nameError.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
  return true;
};

const validatePhone = () => {
  const phone = document.getElementById("contact-phone").value;

  if (phone.length === 0) {
    phoneError.innerHTML = "Phone no is required";
    return false;
  }

  if (phone.length !== 10) {
    phoneError.innerHTML = "Phone no should be 10 digits";
    return false;
  }

  if (!phone.match(/^[0-9]{10}$/)) {
    phoneError.innerHTML = "Only digits please";
    return false;
  }

  phoneError.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
  return true;
};

const validatePassword = () => {
  const password = document.getElementById("contact-password").value;

  if (password.length === 0) {
    passwordError.innerHTML = "Password is required";
    return false;
  }

  if (password.length < 8) {
    passwordError.innerHTML = "Password must be at least 8 characters";
    return false;
  }

  if (!password.match(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/)) {
    passwordError.innerHTML = "Password must contain letters and numbers";
    return false;
  }

  passwordError.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
  return true;
};

const validateEmail = () => {
  const email = document.getElementById("contact-email").value;

  if (email.length === 0) {
    emailError.innerHTML = "Email is required";
    return false;
  }

  if (!email.match(/^[A-Za-z]\._\-[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)) {
    emailError.innerHTML = "Email Invalid";
    return false;
  }

  emailError.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
  return true;
};

function validateForm() {
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isPhoneValid = validatePhone();

  if (!isNameValid || !isEmailValid || !isPasswordValid || !isPhoneValid) {
    submitError.style.display = "block";
    submitError.innerHTML = "Please fix errors to submit";
    setTimeout(() => {
      submitError.style.display = "none";
    }, 3000);
    return false;
  }

  return true;
}

function validateLoginForm() {
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (!isEmailValid || !isPasswordValid) {
    submitError.style.display = "block";
    submitError.innerHTML = "Please fix errors to submit";
    setTimeout(() => {
      submitError.style.display = "none";
    }, 3000);
    return false;
  }

  return true;
}
