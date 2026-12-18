const form = document.getElementById("register-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  message.textContent = "";

  fetch(API_URL + "/users/register/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      first_name: document.getElementById("first-name").value,
      last_name: document.getElementById("last-name").value,
      email: document.getElementById("email").value,
      phone_number: document.getElementById("phone").value,
      password: document.getElementById("password").value,
    }),
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      if (data.id) {
        window.location.href = PAGES + "login.html";
      } else {
        message.textContent = "Проверьте введённые данные";
      }
    })
    .catch(function () {
      message.textContent = "Не удалось зарегистрироваться";
    });
});
