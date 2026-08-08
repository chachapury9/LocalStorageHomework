const password = document.getElementById("password");
const username = document.getElementById("username");
const save = document.getElementById("saveBtn");

const savedUsername = localStorage.getItem("username");
username.placeholder = savedUsername;
const savedPassword = localStorage.getItem("password");
password.placeholder = savedPassword;

save.addEventListener("click", () => {
  localStorage.setItem("password", password.value);
  localStorage.setItem("username", username.value);
});
