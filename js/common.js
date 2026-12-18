const API_URL = "http://127.0.0.1:8000";

// Страницы лежат в двух местах: index.html в корне, остальные в pages/.
// От этого зависят относительные пути в ссылках и редиректах.
const IN_PAGES = window.location.pathname.includes("/pages/");
const ROOT = IN_PAGES ? "../" : "";   // путь до корня проекта
const PAGES = IN_PAGES ? "" : "pages/"; // путь до папки pages

const loginLink = document.getElementById("login-link");
const registerLink = document.getElementById("register-link");
const logoutButton = document.getElementById("logout-button");

function getToken() {
  return localStorage.getItem("token");
}

function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: "Bearer " + getToken(),
  };
}

// Токен живёт 5 минут: если он устарел, отправляем на вход
function goToLogin() {
  localStorage.removeItem("token");
  window.location.href = PAGES + "login.html";
}

if (getToken()) {
  loginLink.hidden = true;
  registerLink.hidden = true;
  logoutButton.hidden = false;
}

logoutButton.addEventListener("click", function () {
  localStorage.removeItem("token");
  window.location.href = ROOT + "index.html";
});
