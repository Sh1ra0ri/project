const form = document.getElementById("create-form");
const message = document.getElementById("form-message");

if (!getToken()) {
  window.location.href = PAGES + "login.html";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  message.textContent = "";

  fetch(API_URL + "/ads/", {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      title: document.getElementById("title").value,
      price: document.getElementById("price").value,
      description: document.getElementById("description").value,
    }),
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      if (data.id) {
        window.location.href = PAGES + "ad.html?id=" + data.id;
      } else if (data.detail) {
        goToLogin();
      } else {
        message.textContent = "Проверьте введённые данные";
      }
    })
    .catch(function () {
      message.textContent = "Не удалось создать объявление";
    });
});
