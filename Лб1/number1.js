"use strict";

//--- Зд1

let numberValue = 5;
let stringValue = "Name";
let integerValue = 0;
let doubleValue = 0.23;
let infinityValue = 1 / 0;
let booleanValue = true;
let nullValue = null;

console.log(typeof numberValue);
console.log(typeof stringValue);
console.log(typeof integerValue);
console.log(typeof doubleValue);
console.log(typeof infinityValue);
console.log(typeof booleanValue);
console.log(typeof nullValue);

//--- Зд2

let aWidth = 45;
let aHeight = 21;
let bSide = 5;

let squaresPerWidth = Math.floor(aWidth / bSide);
let squaresPerHeight = Math.floor(aHeight / bSide);
let totalSquares = squaresPerWidth * squaresPerHeight;

console.log(`Поместится ${totalSquares} квадратов`);

//--- Зд3

let i = 2;
let a = ++i;
let b = i++;

console.log(a);
console.log(b);
console.log(a === b);
console.log(i);

//--- Зд4

console.log("Котик" === "котик" ? "равны" : "не равны");
console.log("Котик" < "котик" ? "Котик < котик" : "Котик >= котик");
console.log("Котик" < "китик" ? "Котик < китик" : "Котик >= китик");
console.log("Кот" < "Котик" ? "Кот < Котик" : "Кот >= Котик");
console.log("Привет" > "Пока" ? "Привет > Пока" : "Привет <= Пока");
console.log(73 > "53" ? "73 > 53" : "73 <= 53");
console.log(false == 0 ? "равны" : "не равны");
console.log(54 > true ? "54 > true" : "54 <= true");
console.log(123 > false ? "123 > false" : "123 <= false");
console.log(true < "3" ? 'true < "3"' : 'true >= "3"');
console.log(3 == "5мм" ? "равны" : "не равны");
console.log(8 > "-2" ? '8 > "-2"' : '8 <= "-2"');
console.log(34 == "34" ? "равны (==)" : "не равны (==)");
console.log(34 === "34" ? "равны (===)" : "не равны (===)");
console.log(null == undefined ? "равны (==)" : "не равны (==)");

//--- Зд5

let teacherFullName = "Лысеня Владислав Дмитриевич";
let teacherParts = teacherFullName.toLowerCase().split(" ").filter(Boolean);

let userInput = prompt("Введите своё имя :", "");

if (userInput !== null) {
    let userParts = userInput.trim().toLowerCase().split(" ").filter(Boolean);
    let isCorrect = userParts.length > 0 && userParts.every((part) => teacherParts.includes(part));

    if (isCorrect) {
        alert("Введённые данные верны!");
    } else {
        alert("Введённые данные неверны.");
    }
} else {
    alert("Ввод отменён пользователем.");
}

//--- Зд6

let russianPassed = confirm("Сдан ли экзамен по русскому языку?");
let mathPassed = confirm("Сдан ли экзамен по математике?");
let englishPassed = confirm("Сдан ли экзамен по английскому языку?");

if (russianPassed && mathPassed && englishPassed) {
    alert("Вы переведены на следующий курс.");
} else if (!russianPassed && !mathPassed && !englishPassed) {
    alert(" вы отчислены.");
} else {
    alert("Вас ожидает пересдача.");
}

//--- Зд7

console.log(true + true);
console.log(0 + "5");
console.log(5 + "мм");
console.log(8 / Infinity);
console.log(9 * "\n9");
console.log(null - 1);
console.log("5" - 2);
console.log("5px" - 3);
console.log(true - 3);
console.log(7 || 0);

//--- Зд8

for (let x = 1; x <= 10; x++) {
    if (x % 2 === 0) {
        console.log(x + 2);
    } else {
        console.log(`${x}мм`);
    }
}

//--- Зд9

let dayNum = Number(prompt("Введите номер дня недели от 1 до 7:", ""));

let daysObj = {
    1: "понедельник",
    2: "вторник",
    3: "среда",
    4: "четверг",
    5: "пятница",
    6: "суббота",
    7: "воскресенье"
};

console.log(daysObj[dayNum] ?? "Некорректный номер дня");

let daysArr = ["понедельник", "вторник", "среда", "четверг", "пятница", "суббота", "воскресенье"];

console.log(daysArr[dayNum - 1] ?? "Некорректный номер дня");

//--- Зд10

function buildString(first = "гость", second, third) {
    return `${first} ${second} ${third}`;
}

let thirdValue = prompt("Введите значение третьего параметра:", "");

console.log(buildString(undefined, "второй параметр", thirdValue));

//--- Зд11

function params(a, b) {
    if (a === b) {
        return 2 * (a + b);
    }

    return a * b;
}

let paramsExpr = function (a, b) {
    if (a === b) {
        return 2 * (a + b);
    }

    return a * b;
};

let paramsArrow = (a, b) => {
    if (a === b) {
        return 2 * (a + b);
    }

    return a * b;
};

console.log(params(5, 5));
console.log(paramsExpr(4, 6));
console.log(paramsArrow(5, 5));