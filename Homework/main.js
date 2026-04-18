//1
let temperature = Math.random(-25,25);
if (temperature <= 0) {
    console.log(`Температура ${temperature}. Холодно.`);
} else if (temperature < 20) {
    console.log(`Температура ${temperature}. Прохладно.`)
} else {
    console.log(`Температура ${temperature}. Тепло`)
}
//2
let isLogged = false;
let isAdmin = false;
if (isLogged === false && isAdmin === false) {
    console.log("Доступ запрещён");
} else if (isAdmin === true && isLogged === true) {
    console.log("Полный доступ");
} else if (isLogged === true && isAdmin === false) {
    console.log("Ограниченный доступ");
}
//3
let a3 = 10;
let b3 = "10";
console.log(a3 === b3);
console.log(a3 == b3);
//
let month = 1;
switch (month) {
    case 1: console.log("Январь"); break;
    case 2: console.log("Февраль"); break;
    case 3: console.log("Март"); break;
    case 4: console.log("Апрель"); break;
    case 5: console.log("Май"); break;
    case 6: console.log("Июнь"); break;
    case 7: console.log("Июль"); break;
    case 8: console.log("Август"); break;
    case 9: console.log("Сентябрь"); break;
    case 10: console.log("Октябрь"); break;
    case 11: console.log("Ноябрь"); break;
    case 12: console.log("Декабрь"); break;
}