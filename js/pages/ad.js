// из адреса ad.html?id=5 берём число после "="
const id = window.location.search.split("=")[1];

const message = document.getElementById("ad-message");
const loginButton = document.getElementById("ad-login");
const content = document.getElementById("ad-content");

function showAd(ad) {
  document.getElementById("ad-title").textContent = ad.title;
  document.getElementById("ad-price").textContent = ad.price + " ₽";
  document.getElementById("ad-date").textContent = "Опубликовано " + ad.created_at.slice(0, 10);
  document.getElementById("ad-description").textContent = ad.description;
  document.getElementById("ad-author").textContent = "Автор №" + ad.author;
  document.getElementById("ad-avatar").textContent = ad.author;
  content.hidden = false;
}

if (!getToken()) {
  message.textContent = "Войдите, чтобы посмотреть объявление.";
  loginButton.hidden = false;
} else {
  fetch(API_URL + "/ads/" + id + "/", { headers: authHeaders() })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      if (data.code === "token_not_valid") {
        goToLogin();
      } else if (data.detail) {
        message.textContent = "Объявление не найдено";
      } else {
        showAd(data);
      }
    })
    .catch(function () {
      message.textContent = "Не удалось загрузить объявление";
    });
}
