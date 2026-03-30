
/**
 * Модалка - открытие и закрытие
 * @returns {object} методы open и close
 */
export default function setupModal() {
  const modal = document.querySelector("#modal"); // находим контейнер модалки
  const overlay = document.querySelector(".modal-overlay"); // находим оверлей
  const closeBtn = document.querySelector(".modal-close"); // находим кнопку закрытия
  const openButtons = document.querySelectorAll("[data-open-modal]"); // находим все кнопки открытия

  // открытие
  function open() {
    modal.classList.add("active"); // добавляем активный класс модалке
    document.body.classList.add("is-locked"); // блокируем прокрутку страницы
  }

  // закрытие
  function close() {
    modal.classList.remove("active"); // убираем активный класс модалки
    document.body.classList.remove("is-locked"); // разблокируем прокрутку страницы
  }

  // кнопки открытия
  openButtons.forEach((btn) => { // для каждой кнопки
    btn.addEventListener("click", open); // при клике открываем модалку
  });

  // закрытие при нажатии на крестик
  closeBtn.addEventListener("click", close); // при клике на крестик закрываем

  // закрытие при нажатии на оверлей
  overlay.addEventListener("click", close); // при клике на оверлей закрываем

  // закрытие при нажатии на Escape
  document.addEventListener("keydown", (event) => { // слушаем нажатия клавиш
    if (event.key === "Escape") { // если нажали Escape
      close(); // закрываем модалку
    }
  });
  
  return { open, close }; // возвращаем методы для внешнего использования
}