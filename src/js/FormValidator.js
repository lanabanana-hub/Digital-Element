/**
 * Обработчик отправки формы с валидацией полей
 * @param {Function} callback - функция, вызываемая после успешной валидации
 */
export default function setupForm(callback) {
  const formElement = document.querySelector("#contact-form"); // получаем форму

  formElement.addEventListener("submit", (event) => { // вешаем обработчик на отправку
    event.preventDefault(); // отменяем стандартное поведение

    const nameInput = document.querySelector("#field-name"); // поле имени
    const emailInput = document.querySelector("#field-email"); // поле email
    const messageInput = document.querySelector("#field-message"); // поле сообщения

    let validationFailed = false; // флаг ошибок валидации

    // валидация имени
    if (nameInput.value.trim() === "") { // если имя пустое
      nameInput.classList.add("invalid"); // добавляем класс ошибки
      document.querySelector("#error-name").textContent = "Name is required"; // показываем сообщение
      validationFailed = true; // устанавливаем флаг
    } else { // если имя заполнено
      nameInput.classList.remove("invalid"); // убираем класс ошибки
      document.querySelector("#error-name").textContent = ""; // очищаем сообщение
    }

    // валидация email
    if (emailInput.value.trim() === "") { // если email пустой
      emailInput.classList.add("invalid"); // добавляем класс ошибки
      document.querySelector("#error-email").textContent = "Email is required"; // показываем сообщение
      validationFailed = true; // устанавливаем флаг
    } else { // если email заполнен
      emailInput.classList.remove("invalid"); // убираем класс ошибки
      document.querySelector("#error-email").textContent = ""; // очищаем сообщение
    }

    // валидация сообщения
    if (messageInput.value.trim() === "") { // если сообщение пустое
      messageInput.classList.add("invalid"); // добавляем класс ошибки
      document.querySelector("#error-message").textContent = "Message is required"; // показываем сообщение
      validationFailed = true; // устанавливаем флаг
    } else { // если сообщение заполнено
      messageInput.classList.remove("invalid"); // убираем класс ошибки
      document.querySelector("#error-message").textContent = ""; // очищаем сообщение
    }

    if (validationFailed) { // если есть ошибки
      return; // прерываем выполнение
    }

    formElement.reset(); // очищаем форму
    callback(); // вызываем переданную функцию
  });
}