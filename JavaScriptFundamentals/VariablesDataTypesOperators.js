// Varibles
let name = "tamanappa";
const age = 35;
let salary = 100000;
console.log(name)
console.log(age)
console.log(salary);

// Arthematic Operators - swap two numbers without third number
let a1 = 20;
let b1 = 25;
a1 = a1 + b1;
b1 = a1 - b1;
a1 = a1 - b1;
console.log(a1)
console.log(b1)

// Number - check even or odd number
let num = 15
if (num % 2 === 0) {
    console.log("Even")
} else {
    console.log("Odd")
}

// 
let a3 = 25
let b3 = 35
let c3 = 45
if (a3 >= b3 && a3 >= c3) {
    console.log(a3)
} else if (b3 >= c3 && b3 >= a3) {
    console.log(b3

    )
} else {
    console.log(c3)
}

// Identify the different data types
let name3 = "tamnappa";
let version = 1.5
let isactive = true
let result = null
let value;
console.log(typeof name3)
console.log(typeof version)
console.log(typeof isactive)
console.log(typeof result)
console.log(typeof value)

// convert string to number
let value2 = "200"

let number3 = Number(value2)
console.log(number3)
console.log(typeof number3)

// Ternary operator
let age2 = 16;

let result2 = age2 >= 18 ? "Eligible" : "Not Eligible";

console.log(result2)

// calculate area
let radius = 7

let result3 = (3.14 * radius * radius)

console.log(result3)

// calculate total salary
let basic = 30000
let hra = basic * 20 / 100
let da = basic * 10 / 100
let totalsalary = basic + hra + da
console.log(totalsalary)

