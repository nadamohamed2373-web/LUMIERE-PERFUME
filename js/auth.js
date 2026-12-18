// Sign up + Sign in (front-end demo only: data is saved in the browser with localStorage)

function getUsers() {
  return JSON.parse(localStorage.getItem("lumiereUsers") || "[]");
}

function signUp() {
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;
  const msg = document.getElementById("message");
  msg.className = "message";

  // Form validation
  if (name.length < 3) {
    msg.textContent = "Please enter your full name (at least 3 letters).";
    return;
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    msg.textContent = "Please enter a valid email, e.g. name@example.com.";
    return;
  }
  if (phone.length !== 11 || isNaN(phone)) {
    msg.textContent = "Phone number must be 11 digits.";
    return;
  }
  if (password.length < 8) {
    msg.textContent = "Password must be at least 8 characters.";
    return;
  }
  if (password !== confirm) {
    msg.textContent = "Passwords do not match.";
    return;
  }
  if (!terms) {
    msg.textContent = "Please accept the terms to continue.";
    return;
  }

  // Is the email already registered?
  const users = getUsers();
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      msg.textContent = "This email already has an account.";
      return;
    }
  }

  // Register the new user
  users.push({ name: name, email: email, phone: phone, password: password });
  localStorage.setItem("lumiereUsers", JSON.stringify(users));

  msg.className = "message success";
  msg.textContent = "Account created! Taking you to Sign In...";
  setTimeout(function () {
    window.location.href = "signin.html";
  }, 1200);
}

function signIn() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const msg = document.getElementById("message");
  msg.className = "message";

  if (email === "" || password === "") {
    msg.textContent = "Please enter your email and password.";
    return;
  }

  const users = getUsers();
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      localStorage.setItem("lumiereCurrentUser", users[i].name.split(" ")[0]);
      window.location.href = "index.html";
      return;
    }
  }

  msg.textContent = "Wrong email or password.";
}
