const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const list = document.getElementById("ads-list");
const message = document.getElementById("ads-message");

const colors = ["#4a8a55", "#5f9fa8", "#bd9d42", "#8a9a6a", "#7f8fa8"];

function showAds(ads) {
  list.innerHTML = "";

  ads.forEach(function (ad) {
    const item = document.createElement("li");

    const link = document.createElement("a");
    link.className = "ad";
    link.href = PAGES + "ad.html?id=" + ad.id;

    const cover = document.createElement("div");
    cover.className = "ad__cover";
    cover.style.backgroundColor = colors[ad.id % colors.length];
    cover.textContent = ad.title.charAt(0).toUpperCase();

    const info = document.createElement("div");
    info.className = "ad__info";

    const title = document.createElement("h3");
    title.className = "ad__title";
    title.textContent = ad.title;

    const date = document.createElement("p");
    date.className = "ad__date";
    date.textContent = "Автор №" + ad.author + " · " + ad.created_at.slice(0, 10);

    const price = document.createElement("p");
    price.className = "ad__price";
    price.textContent = ad.price + " ₽";

    info.appendChild(title);
    info.appendChild(date);
    info.appendChild(price);
    link.appendChild(cover);
    link.appendChild(info);
    item.appendChild(link);
    list.appendChild(item);
  });

  if (ads.length === 0) {
    message.textContent = "Ничего не найдено";
  }
}

function loadAds() {
  message.textContent = "";

  fetch(API_URL + "/ads/?title=" + input.value.trim())
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      showAds(data.results);
    })
    .catch(function () {
      message.textContent = "Не удалось загрузить объявления";
    });
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  loadAds();
});

loadAds();
