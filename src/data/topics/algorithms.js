export const algorithms = {
  id: "algorithms",
  title: "Алгоритмы и задачи на JavaScript",
  questions: [
    {
      q: "Функция проверки палиндрома",
      a: `Палиндром — строка, одинаковая в обе стороны. Пример:
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/\\s+/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}`
    },
    {
      q: "Функция поиска самого короткого слова",
      a: `Разбиваем строку на слова и ищем минимальную длину:
function shortestWord(str) {
  return str.split(' ').reduce((min, word) =>
    word.length < min.length ? word : min
  );
}`
    },
    {
      q: "Функция создания инициалов",
      a: `Берём первые буквы имени и фамилии:
function initials(name) {
  return name
    .split(' ')
    .map(word => word[0].toUpperCase())
    .join('.');
}`
    },
    {
      q: "Функция суммирования всех цифр числа",
      a: `Преобразуем число в строку и суммируем цифры:
function sumDigits(num) {
  return String(num)
    .split('')
    .reduce((sum, d) => sum + Number(d), 0);
}`
    },
    {
      q: "Функция поиска минимального и максимального значений в массиве",
      a: `Используем Math.min/Math.max:
function minMax(arr) {
  return { min: Math.min(...arr), max: Math.max(...arr) };
}`
    },
    {
      q: "Функция создания набора дубликатов символов строки",
      a: `"abc" → "aabbcc":
function duplicateChars(str) {
  return str.split('').map(ch => ch + ch).join('');
}`
    },
    {
      q: "Функция возврата индексов заглавных букв строки",
      a: `Ищем символы A–Z:
function capitalIndexes(str) {
  const result = [];
  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i].toUpperCase() && /[A-Z]/.test(str[i])) {
      result.push(i);
    }
  }
  return result;
}`
    },
    {
      q: "Функция вывода чисел от 1 до n",
      a: `Простой цикл:
function printNumbers(n) {
  for (let i = 1; i <= n; i++) console.log(i);
}`
    },
    {
      q: "Функция возврата уникальных значений из нескольких массивов",
      a: `Используем Set:
function uniqueValues(...arrays) {
  return [...new Set(arrays.flat())];
}`
    },
    {
      q: "Функция форматирования цифр в телефонный номер",
      a: `[1,2,3,4,5,6,7,8,9,0] → "(123) 456-7890":
function formatPhone(arr) {
  return \`(\${arr.slice(0,3).join('')}) \${arr.slice(3,6).join('')}-\${arr.slice(6).join('')}\`;
}`
    },
    {
      q: "Функция поиска гласных букв в строке",
      a: `Поддержка английских и русских гласных:
function countVowels(str) {
  return (str.match(/[aeiouаеёиоуыэюя]/gi) || []).length;
}`
    },
    {
      q: "Функция трансформации букв в заглавный регистр",
      a: `"hello world" → "Hello World":
function capitalizeWords(str) {
  return str
    .split(' ')
    .map(w => w[0].toUpperCase() + w.slice(1))
    .join(' ');
}`
    }
  ]
};