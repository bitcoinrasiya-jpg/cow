var loginForm = document.getElementById("login");
var registerForm = document.getElementById("register");

function register() {
    loginForm.style.display = "none";
    registerForm.style.display = "block";
}

function login() {
    registerForm.style.display = "none";
    loginForm.style.display = "block";
}