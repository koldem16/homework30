// 1. Дан массив чисел. Найди сумму всех чисел.
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum);
// 2. Дан массив чисел. Найди максимальное число.
const nums = [3, 7, 2, 10, 5];
const max = nums.reduce((max, num) => Math.max(max, num), -Infinity);
console.log(max);
// 3. Дан массив строк. Объедини всё в одну строку через запятую.
const words = ['вСмыслеНа', 'и чё?', 'теперь'];
const joined = words.reduce((acc, word) => acc + ', ' + word, 'диСуда');
console.log(joined);
// 4. Дан массив продуктов { title, price }. Посчитай общую стоимость всех товаров.
const products = [
    { title: 'Мышка', price: 1500 },
    { title: 'Клавиатура', price: 5000 },
    { title: 'Монитор', price: 32000 }
];
const total = products.reduce((sum, product) => sum + product.price, 0);
console.log(total);
// 5. Дан массив пользователей { age }. Найди средний возраст.
const users = [{ age: 17 }, { age: 18 }, { age: 16 }];
const avgAge = users.reduce((sum, user) => sum + user.age, 0) / users.length;
console.log(avgAge);