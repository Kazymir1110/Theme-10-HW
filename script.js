// Завдання 1

// Завдання "Таймер інтервалу": Створіть програму, 
// яка виводить повідомлення кожну секунду за допомогою setInterval. 
// Після 5 повідомлень зупиніть виконання інтервалу за допомогою clearInterval.

// let num = 0;


//     let timer = setInterval(function() {
//       num++;
//       document.getElementById("output").innerHTML += "Alert number " + num + "<br>";


//       if (num === 5) {
//         clearInterval(timer);
//         document.getElementById("output").innerHTML += "Stopped!";
//       }
//     }, 1000);

// Завдання 2

// Завдання "Анімація елементів": Створіть кілька елементів на сторінці і реалізуйте просту анімацію, 
// змінюючи їх розмір, положення чи стилі через певний інтервал за допомогою setInterval.

// let position = 0;
// let size = 50;
// let growing = true;

// const boxes = document.querySelectorAll(".box");

// let anim = setInterval(() => {
//     position += 5;

//     if (growing) {
//         size += 2;
//         if (size >= 100) growing = false;
//     } else {
//         size -= 2;
//         if (size <= 50) growing = true;
//     }

//     boxes.forEach((box, i) => {
//         box.style.left = position + i * 10 + "px";
//         box.style.top = (i * 20) + "px";
//         box.style.width = size + "px";
//         box.style.height = size + "px";
//     });

//     if (position > 300) {
//         clearInterval(anim);
//     }
// }, 100);


// Завдання 3

// Завдання "Інтерактивна гра": Створіть просту інтерактивну гру, де гравець має натискати на елементи на сторінці 
// протягом певного інтервалу часу, використовуючи setInterval. Реалізуйте лічильник очок та відслідковуйте 
// кількість натисків гравця.

// let gameArea = document.getElementById("game-area");
// let scoreDisplay = document.getElementById("score");
// let timeDisplay = document.getElementById("time");
// let startBtn = document.getElementById("startBtn");

// let score = 0;
// let timeLeft = 10;
// let gameInterval;
// let timerInterval;
// let target;

// function createTarget() {
//     if (target) target.remove();

//     target = document.createElement("div");
//     target.classList.add("target");

//     const x = Math.random() * (gameArea.clientWidth - 60);
//     const y = Math.random() * (gameArea.clientHeight - 60);

//     target.style.left = x + "px";
//     target.style.top = y + "px";

//     target.addEventListener("click", () => {
//         score++;
//         scoreDisplay.textContent = "Очки: " + score;
//         createTarget();
//     });

//     gameArea.appendChild(target);
// }

// function startGame() {
//     score = 0;
//     timeLeft = 10;
//     scoreDisplay.textContent = "Очки: " + score;
//     timeDisplay.textContent = "Час: " + timeLeft;
//     gameArea.innerHTML = "";

//     createTarget();

//     timerInterval = setInterval(() => {
//         timeLeft--;
//         timeDisplay.textContent = "Час: " + timeLeft;
//         if (timeLeft <= 0) {
//             endGame();
//         }
//     }, 1000);
// }

// function endGame() {
//     clearInterval(timerInterval);
//     if (target) target.remove();
//     alert("Гру завершено! Ваш результат: " + score);
// }

// startBtn.addEventListener("click", startGame);










// Завдання 4

// Завдання "Контроль часу": Створіть програму, яка дозволяє користувачу встановити певний час
//  (у секундах) за допомогою введення з клавіатури. Потім використовуйте setTimeout або setInterval,
//  щоб після встановленого часу вивести повідомлення.


 function startTimer() {
      const seconds = parseInt(document.getElementById("timeInput").value);
      const status = document.getElementById("status");

      if (isNaN(seconds) || seconds <= 0) {
        status.textContent = "Будь ласка, введіть правильне число!";
        return;
      }

      status.textContent = "Таймер запущено на " + seconds + " секунд...";

      setTimeout(() => {
        status.textContent = "⏰ Час вийшов!";
        alert("Час вийшов!");
      }, seconds * 1000);
    }