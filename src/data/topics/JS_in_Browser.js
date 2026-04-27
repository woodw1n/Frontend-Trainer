export const browserApi = {
  id: "browser-api",
  title: "DOM, BOM и события",
  questions: [
    { q: "Что такое DOM?", a: "DOM — объектная модель документа. Представляет HTML как дерево узлов, к которым можно обращаться через JS." },

    { q: "Типы узлов DOM дерева?", a: "Element, Text, Comment, Document, DocumentFragment, Attr." },

    { q: "Методы поиска элементов в DOM?", a: "getElementById, getElementsByClassName, getElementsByTagName, querySelector, querySelectorAll." },

    { q: "Свойства для перемещения по DOM дереву?", a: "parentNode, children, firstChild, lastChild, nextSibling, previousSibling, nextElementSibling, previousElementSibling." },

    { q: "Разница между attribute и property у DOM элементов?", a: "Attribute — то, что в HTML. Property — то, что в JS-объекте элемента. Они могут отличаться." },

    { q: "Что такое BOM?", a: "BOM — Browser Object Model. Объекты браузера: window, navigator, location, history, screen." },

    { q: "Виды событий в JavaScript?", a: "Мышиные, клавиатурные, сенсорные, события форм, события загрузки, кастомные события." },

    { q: "Как добавить обработчик события на DOM элемент?", a: "element.addEventListener('click', handler)." },

    { q: "Как удалить обработчик события с DOM элемента?", a: "element.removeEventListener('click', handler). Функция должна быть той же." },

    { q: "Что такое распространение события (Event Propagation)?", a: "Фазы: capturing → target → bubbling." },

    { q: "Что такое делегирование событий (Event Delegation)?", a: "Назначение одного обработчика на родителя вместо множества обработчиков на дочерних элементах." },

    { q: "Как использовать media выражения в JavaScript?", a: "Через window.matchMedia('(max-width: 600px)').matches." },

    { q: "Расскажите про координаты в браузере?", a: "clientX/Y — относительно окна. pageX/Y — относительно документа. screenX/Y — относительно экрана." },

    { q: "Разница между HTMLCollection и NodeList?", a: "HTMLCollection — живой список. NodeList — статический (кроме childNodes)." },

    { q: "Как динамически добавить элемент на HTML страницу?", a: "document.createElement → append, prepend, before, after, replaceWith." },

    { q: "Разница между feature detection, feature inference и анализом строки user agent?", a: "Feature detection — проверка возможности. Inference — предположение. UA — ненадёжно." },

    { q: "Разница между e.preventDefault() и e.stopPropagation()?", a: "preventDefault — отменяет действие. stopPropagation — останавливает всплытие." },

    { q: "Разница между event.target и event.currentTarget?", a: "target — где произошло событие. currentTarget — где висит обработчик." },

    { q: "Разница между .stopPropagation() и .stopImmediatePropagation()?", a: "stopImmediatePropagation останавливает ВСЕ обработчики на элементе." },

    { q: "Разница между событиями load и DOMContentLoaded?", a: "DOMContentLoaded — DOM готов. load — загружены все ресурсы." },

    { q: "Сколько аргументов принимает addEventListener?", a: "Три: тип события, обработчик, опции (capture, once, passive)." },

    { q: "Разница между innerHTML и outerHTML?", a: "innerHTML — содержимое. outerHTML — элемент целиком." },

    { q: "Разница между JSON и XML?", a: "JSON проще, легче парсится, компактнее. XML — более формальный, поддерживает схемы." },

    { q: "Как узнать об использовании метода event.preventDefault()?", a: "event.defaultPrevented === true." },

    { q: "Для чего используется свойство window.navigator?", a: "Информация о браузере, платформе, языке, поддерживаемых API." },

    { q: "Для чего используется метод .focus()?", a: "Перемещает фокус на элемент." },

    { q: "Для чего используется свойство .forms?", a: "document.forms — коллекция всех форм на странице." },

    { q: "Для чего используется метод .scrollIntoView()?", a: "Прокручивает страницу так, чтобы элемент стал видимым." },

    { q: "Разница между методами .submit() и .requestSubmit()?", a: "submit() отправляет форму без валидации. requestSubmit() вызывает валидацию и события." },

    { q: "Расскажите о IntersectionObserver?", a: "API для отслеживания появления элемента в зоне видимости. Используется для lazy-loading, анимаций." },

    { q: "Расскажите о URLSearchParams?", a: "Удобный интерфейс для работы с query‑параметрами: get, set, delete, entries." },

    { q: "Какие есть ограничения у window.close()?", a: "Можно закрыть только окно, открытое скриптом. Иначе браузер блокирует." }
  ]
};