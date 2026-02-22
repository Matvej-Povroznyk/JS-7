/*
 * =================
 *   START OF HW-7
 * =================
 *
 * ---------- TASKS ----------
 * 1. Створити масив з трьох чисел. Змінити значення другого елемента масиву на 10.
 * 2. Створити масив із трьох рядків. Додати до масиву ще одну рядків.
 * 3. Створити скрипт який поверне суму всіх чисел в масиві.
 * 4. Створити масив з 5-ти чисел. Вивести на екран всі елементи масиву за допомогою циклу for.
 * 5. Створити масив із 5-ти рядків. Вивести на екран кожен рядокз масиву, який містить більше 5-ти символів.
 * 6. Створити масив з 10-ти чисел. Знайти та вивести на екран максимальне значення з масиву.
 * 7. Створити масив з 10-ти чисел. Знайти всі парні числа в масиві та вивести їх на екран.
 */

const labelStyle =
  "margin-top: 20px; background: #334155; color: #f8fafc; padding: 4px 10px; border-radius: 5px 0 0 5px; font-weight: bold; font-family: 'Segoe UI', Tahoma, sans-serif;";
const iconStyle =
  "background: #0ea5e9; color: white; padding: 4px 12px; border-radius: 0 5px 5px 0; font-weight: 900; font-family: monospace;";

/*
 * ==========
 *   TASK 1
 * ==========
 * Створити масив з трьох чисел. Змінити значення другого елемента масиву на 10.
 */

console.log("%cTASK%c1", labelStyle, iconStyle); //label

const numbers1 = [3, 4, 5]; //за т. Піфагора - Єгипетський трикутник
console.log(numbers1);

numbers1[1] = 0;
console.log(numbers1);

/*
 * ==========
 *   TASK 2
 * ==========
 * Створити масив із трьох рядків. Додати до масиву ще один рядків.
 */

console.log("%cTASK%c2", labelStyle, iconStyle); //label

const strings1 = ["Hello", "new", "world!"];
console.log(strings1);

strings1.push("NEW STRING");
console.log(strings1);

/*
 * ==========
 *   TASK 3
 * ==========
 * Створити скрипт який поверне суму всіх чисел в масиві.
 */

console.log("%cTASK%c3", labelStyle, iconStyle); //label

const numbers2 = [6, 8, 10]; //за т. Піфагора - Єгипетський трикутник
let sum = 0;

for (let number of numbers2) {
  sum += number;
}

console.log(`The sum is ${sum}`);

/*
const a = Math.pow(numbers2[0], 2); //катет - 6² = 36
const b = Math.pow(numbers2[1], 2); //катет - 8² = 64
const c = Math.sqrt(a + b) //гіпотенуза - √(6² + 8²) = √(36 + 64) = √100 = 10
console.log(numbers2)
*/

/*
 * ==========
 *   TASK 4
 * ==========
 * Створити масив з 5-ти чисел. Вивести на екран всі елементи масиву за допомогою циклу for.
 */

console.log("%cTASK%c4", labelStyle, iconStyle); //label

const numbers3 = [12, 13, 10, 16, 0];
for (let i = 0; i < numbers3.length; i++) {
  console.log(numbers3[i]);
}

/*
 * ==========
 *   TASK 5
 * ==========
 * Створити масив із 5-ти рядків. Вивести на екран кожен рядок з масиву, який містить більше 5-ти символів.
 */

console.log("%cTASK%c5", labelStyle, iconStyle); //label

const strings2 = [
  "cat",
  "hello",
  "javascript",
  "world!",
  "hi",
  "frontend",
  "code",
  "array test",
  "123456",
  "JS",
  "long string example",
  "",
  "test123",
];
for (let str of strings2) {
  if (str.length > 5) {
    console.log(str);
  }
}

/*
 * ==========
 *   TASK 6
 * ==========
 * Створити масив з 10-ти чисел. Знайти та вивести на екран максимальне значення з масиву.
 */

console.log("%cTASK%c6", labelStyle, iconStyle); //label

const numbers4 = [12, 45, 7, 89, 23, 56, 91, 34, 18, 67];
let maxNumber = numbers4[0];

for (let num of numbers4) {
  maxNumber = Math.max(maxNumber, num);
}

console.log(`Max number is ${maxNumber}`);

/*
 * ==========
 *   TASK 7
 * ==========
 * Створити масив з 10-ти чисел. Знайти всі парні числа в масиві та вивести їх на екран.
 */

console.log("%cTASK%c7", labelStyle, iconStyle); //label

const numbers5 = [4, 7, 12, 19, 22, 5, 8, 31, 16, 9];

for (let num of numbers5) {
  if (num % 2 === 0) {
    console.log(num);
  }
}

/*
 * ===============
 *   END OF HW-7
 * ===============
 */
