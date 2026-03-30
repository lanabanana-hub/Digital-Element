
import "../scss/main.scss"; // подключаем стили
import setupForm from "./FormValidator.js"; // импортируем валидацию формы
import MobileNav from "./MobileNav.js"; // импортируем мобильное меню
import setupModal from "./Modal.js"; // импортируем модальное окно

document.addEventListener("DOMContentLoaded", () => { // ждем загрузки DOM
  new MobileNav(); // инициализируем мобильное меню
  const modal = setupModal(); // инициализируем модальное окно и получаем его методы
  setupForm(() => { // инициализируем форму с колбэком
    modal.close(); // после успешной отправки формы закрываем модалку
  });
});
