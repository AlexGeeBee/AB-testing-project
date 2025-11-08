// Проверяем, голосовал ли уже пользователь
if (localStorage.getItem("hasVoted")) {
    buttons_block();
}

// Обработчики кликов по кнопкам
document.getElementById("buttonA").addEventListener("click", function (e) {
    if (localStorage.getItem("hasVoted")) {
        return;
    }

    localStorage.setItem("hasVoted", "true");
    document.getElementById("thankYou").style.display = "block";

    // Блокируем кнопки после выбора
    setTimeout(buttons_block, 400);
});

document.getElementById("buttonB").addEventListener("click", function (e) {
    if (localStorage.getItem("hasVoted")) {
        return;
    }
    localStorage.setItem("hasVoted", "true");
    document.getElementById("thankYou").style.display = "block";

    // Блокируем кнопки после выбора
    setTimeout(buttons_block, 400);
});

function buttons_block() {
    document.getElementById("thankYou").style.display = "block";
    document.getElementById("buttonA").classList.add("button-disabled");
    document.getElementById("buttonB").classList.add("button-disabled");
    document.getElementById("buttonA").removeAttribute("href");
    document.getElementById("buttonB").removeAttribute("href");
}