const form = document.getElementById("login-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  message.textContent = "";

  fetch(API_URL + "/token/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
    }),
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      if (data.access) {
        localStorage.setItem("token", data.access);
        window.location.href = ROOT + "index.html";
      } else {
        message.textContent = "Неверная почта или пароль";
      }
    })
    .catch(function () {
      message.textContent = "Не удалось войти";
    });
});
