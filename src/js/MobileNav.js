
/**
 * Мобильное меню
 */
export default class MobileNav {

  /** @constructor */
  constructor() {
    this.menu = document.querySelector(".mobile-menu"); // находим контейнер меню
    this.overlay = document.querySelector(".mobile-menu-overlay"); // находим оверлей
    this.closeBtn = document.querySelector(".mobile-close-btn"); // находим кнопку закрытия
    this.burger = document.querySelector(".burger"); // находим кнопку бургер
    this.links = document.querySelectorAll(".mobile-link"); // находим все ссылки в меню
    this.setupEvents(); // вызываем настройку событий
  }

  /**добавляем события*/
  setupEvents() {
    this.burger.addEventListener("click", () => { // при клике на бургер
      this.open(); // открываем меню
    });

    this.closeBtn.addEventListener("click", () => { // при клике на крестик
      this.close(); // закрываем меню
    });

    this.overlay.addEventListener("click", () => { // при клике на оверлей
      this.close(); // закрываем меню
    });

    this.links.forEach((link) => { // для каждой ссылки в меню
      link.addEventListener("click", () => { // при клике на ссылку
        this.close(); // закрываем меню
      });
    });
  }

  /** Открыть меню */
  open() {
    this.menu.classList.add("active"); // добавляем активный класс меню
    document.body.classList.add("is-locked"); // блокируем прокрутку страницы
  }

  /** Закрыть меню*/
  close() {
    this.menu.classList.remove("active"); // убираем активный класс меню
    document.body.classList.remove("is-locked"); // разблокируем прокрутку страницы
  }

}
