// Первая картинка (рандомная собака)
const img = document.getElementById("dog");

// Загружаем сразу при открытии страницы
fetch("https://dog.ceo/api/breeds/image/random")
    .then(res => res.json())
    .then(data => {
        img.src = data.message;
    });

const div = document.querySelector(".dogs");
const button = document.querySelector("#btn");

// Функция для получения случайных элементов массива
function getRandomItems(arr, count) {
    const result = [];
    for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * arr.length);
        result.push(arr[randomIndex]);
    }
    return result;
}

button.onclick = () => {

    // 1) Меняем одну картинку
    fetch("https://dog.ceo/api/breeds/image/random")
        .then(res => res.json())
        .then(data => {
            img.src = data.message;
        });

    // 2) Меняем несколько картинок хаски
    div.innerHTML = "<h3>loading...</h3>";

    fetch("https://dog.ceo/api/breed/husky/images")
        .then(res => res.json())
        .then(data => {
            div.innerHTML = "";

            // Берём 10 случайных изображений
            const randomDogs = getRandomItems(data.message, 10);

            for (const dog of randomDogs) {
                div.innerHTML += `<img src="${dog}" width="300"><br>`;
            }
        });
};