'use strict';

// Оброби подію input на input#name-input, щоб під час введення оновлювати текст у span#name-output.

// Знайди інпут і спан за їхніми ідентифікаторами.
// Додай до інпута слухача події input.
// У колбеці отримай поточне значення поля і очисти його по краях методом trim().
// Якщо після очищення рядок не порожній, запиши його в textContent спана.
// Якщо рядок порожній, підстав "Anonymous".
// Оформи поле введення та текст привітання у файлі стилів за макетом, включно зі станами поля, якщо вони показані.

const input = document.querySelector('#name-input');
const span = document.querySelector('#name-output');

input.addEventListener('input', event => {
  const trimmedName = event.target.value.trim();
  if (trimmedName.length >= 1) {
    span.textContent = trimmedName;
  } else {
    span.textContent = 'Anonymous';
  }
});
