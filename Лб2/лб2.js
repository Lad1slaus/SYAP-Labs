// Функция для выполнения арифметических операций
const basicOperation = function(operation, value1, value2) {
    if (operation === '+') {
        return value1 + value2;
    } else if (operation === '-') {
        return value1 - value2;
    } else if (operation === '*') {
        return value1 * value2;
    } else if (operation === '/') {
        return value1 / value2;
    }
};

let result = basicOperation('+', 5, 10);
console.log(result);


// Сумма кубов всех чисел до n включительно
const sumCubes = (n) => {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i ** 3;
    }

    return sum;
};

console.log(sumCubes(3));


// Среднее арифметическое элементов массива
const average = (array) => {
    let sum = 0;

    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }

    return sum / array.length;
};

console.log(average([10, 20, 30, 40]));


// Переворот строки и удаление символов, не являющихся английскими буквами
const reverseString = function(str) {
    let result = "";

    for (let i = str.length - 1; i >= 0; i--) {
        if ((str[i] >= 'A' && str[i] <= 'Z') ||
            (str[i] >= 'a' && str[i] <= 'z')) {
            result += str[i];
        }
    }

    return result;
};

console.log(reverseString("JavaScript"));
console.log(reverseString("JavaScr53э? ipt"));


// Повторение строки n раз
const repeatString = (n, s) => {
    let result = "";

    for (let i = 0; i < n; i++) {
        result += s;
    }

    return result;
};

console.log(repeatString(3, "Hello"));


// Строки из arr1, которые не входят в arr2
const difference = (arr1, arr2) => {
    let arr3 = [];

    for (let i = 0; i < arr1.length; i++) {
        if (!arr2.includes(arr1[i])) {
            arr3.push(arr1[i]);
        }
    }

    return arr3;
};

console.log(difference(
    ["apple", "banana", "orange", "pear"],
    ["banana", "pear"]
));