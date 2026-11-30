'use strict';

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

// Оброби клік на button.change-color, щоб одним випадковим hex-кольором оновити фон <body> і текст span.color.

// Знайди кнопку button.change-color та спан span.color.
// Додай до кнопки слухача події click.
// У колбеці один раз виклич getRandomHexColor() і збережи отриманий колір.
// Запиши цей колір в інлайн-стиль фону document.body.
// Запиши те саме значення в textContent елемента span.color.
// Оформи віджет, текст і кнопку зміни кольору за макетом, включно зі станами кнопки.

const btn = document.querySelector('.change-color');
const span = document.querySelector('.color');

btn.addEventListener('click', event => {
  const randomColor = getRandomHexColor();
  document.body.style.backgroundColor = randomColor;
  span.textContent = randomColor;
});
