// Функция, запускаемая при загрузке страницы (onload)
function initializeGallery() {
    console.log("Страница загружена. Запуск инициализации галереи...");
    addTabindex();
}

// Функция для автоматического добавления tabindex каждому изображению
function addTabindex() {
    console.log("Добавление атрибутов tabindex для элементов галереи.");

    // Находим все элементы с классом preview
    let images = document.querySelectorAll(".preview");

    // Цикл for для перебора каждого изображения
    for (let i = 0; i < images.length; i++) {
        // Устанавливаем tabindex="0", чтобы сделать картинку доступной для клавиатуры
        images[i].setAttribute("tabindex", "0");
        console.log("Tabindex добавлен для: " + images[i].alt);
    }
}

// Универсальная функция для обновления главного экрана (мышь и клавиатура)
function upDate(previewPic) {
    console.log("Событие фокуса или наведения сработало для: " + previewPic.alt);

    let displayDiv = document.getElementById('image');

    // Обновляем текст и фоновое изображение
    displayDiv.innerHTML = previewPic.alt;
    displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Функция возврата в исходное состояние
function unDo() {
    console.log("Фокус/курсор убран. Сброс галереи.");

    let displayDiv = document.getElementById('image');

    // Возвращаем исходный вид
    displayDiv.style.backgroundImage = "url('')";
    displayDiv.innerHTML = "Наведите курсор или используйте Tab для выбора фото";
}