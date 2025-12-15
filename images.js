const loader = document.querySelector(".loader");
const gallery = document.querySelector(".gallery");
const toast = document.getElementById("toast");

function fetchData() {
  loader.style.display = "block";

  fetch("http://95.163.242.125/images")
    // Отправляем GET-запрос на указанный URL
    .then((response) => {
      // Обрабатываем ответ от сервера
      if (!response.ok) {
        throw new Error("Ошибка запроса");
      }
      return response.json();
    })
    .then((images) => {
      // Обрабатываем данные (массив изображений), полученные из ответа
      if (images.length === 0) {
        gallery.innerHTML = "Изображения не найдены";
      } else {
        gallery.innerHTML = images
          .map(
            (image) =>
              `<div class="gallery-item"><img src="${image.url}" alt="${image.alt}"><p>${image.description}</p></div>`
          )
          .join("");
      }
      // Скрываем элемент loader
      loader.style.display = "none";
    })
    .catch((error) => {
      // Обрабатываем ошибки, возникшие при запросе или обработке данных
      showToast("Не удалось загрузить изображения");
      loader.style.display = "none";
      console.error(error);
    });
}

function refreshGallery() {
  fetchData();
}

document.getElementById("refresh").addEventListener("click", refreshGallery);

const showToast = (message) => {
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(() => (toast.style.display = "none"), 3000);
};

document.addEventListener("DOMContentLoaded", fetchData);
